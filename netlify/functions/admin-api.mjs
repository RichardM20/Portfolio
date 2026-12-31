import { createSign } from "node:crypto";
import {
  isValidId,
  normalizeCatalog,
  sanitizeCvPatch,
  sanitizeProjectInput,
} from "./_lib/project-schema.mjs";

const DB_URL = (
  process.env.FIREBASE_DB_URL ||
  process.env.VITE_FIREBASE_DATABASE_URL ||
  "https://react-portfolioweb-default-rtdb.firebaseio.com"
).replace(/\/+$/, "");
const API_KEY =
  process.env.FIREBASE_API_KEY || process.env.VITE_FIREBASE_API_KEY || "";
const ADMIN_EMAIL = (process.env.ADMIN_EMAIL || "").trim().toLowerCase();

const TOKEN_COOKIE = "portfolio_admin_token";
const REFRESH_COOKIE = "portfolio_admin_refresh";
const OAUTH_SCOPES =
  "https://www.googleapis.com/auth/firebase.database https://www.googleapis.com/auth/userinfo.email";

let cachedAccessToken = { token: "", expiresAt: 0 };

function loadServiceAccount() {
  const raw = process.env.FIREBASE_SERVICE_ACCOUNT || "";
  if (raw) {
    try {
      const jsonText = raw.trim().startsWith("{")
        ? raw
        : Buffer.from(raw, "base64").toString("utf8");
      const parsed = JSON.parse(jsonText);
      if (parsed?.client_email && parsed?.private_key) {
        return {
          clientEmail: parsed.client_email,
          privateKey: parsed.private_key.replace(/\\n/g, "\n"),
        };
      }
    } catch {
      return null;
    }
  }
  const clientEmail = (process.env.FIREBASE_CLIENT_EMAIL || "").trim();
  const privateKey = (process.env.FIREBASE_PRIVATE_KEY || "")
    .replace(/\\n/g, "\n")
    .trim();
  return clientEmail && privateKey ? { clientEmail, privateKey } : null;
}

async function getAdminAccessToken() {
  if (
    cachedAccessToken.token &&
    cachedAccessToken.expiresAt > Date.now() + 60_000
  ) {
    return cachedAccessToken.token;
  }
  const creds = loadServiceAccount();
  if (!creds) return "";

  const now = Math.floor(Date.now() / 1000);
  const header = Buffer.from(
    JSON.stringify({ alg: "RS256", typ: "JWT" }),
  ).toString("base64url");
  const payload = Buffer.from(
    JSON.stringify({
      iss: creds.clientEmail,
      scope: OAUTH_SCOPES,
      aud: "https://oauth2.googleapis.com/token",
      iat: now,
      exp: now + 3600,
    }),
  ).toString("base64url");

  const signingInput = `${header}.${payload}`;
  const signature = createSign("RSA-SHA256")
    .update(signingInput)
    .sign(creds.privateKey, "base64url");

  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: `${signingInput}.${signature}`,
    }),
    signal: AbortSignal.timeout(10000),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.access_token)
    throw new Error("Failed to obtain Firebase Admin access token");

  cachedAccessToken = {
    token: data.access_token,
    expiresAt: Date.now() + (Number(data.expires_in) || 3600) * 1000,
  };
  return cachedAccessToken.token;
}

function json(data, status = 200, cookies = []) {
  const headers = new Headers({
    "Content-Type": "application/json",
    "Cache-Control": "no-store",
    "X-Robots-Tag": "noindex, nofollow",
  });
  for (const cookie of cookies) headers.append("Set-Cookie", cookie);
  return new Response(JSON.stringify(data), { status, headers });
}

function parseCookies(request) {
  const raw = request.headers.get("cookie") || "";
  const map = new Map();
  for (const part of raw.split(";")) {
    const idx = part.indexOf("=");
    if (idx === -1) continue;
    map.set(
      part.slice(0, idx).trim(),
      decodeURIComponent(part.slice(idx + 1).trim()),
    );
  }
  return map;
}

function buildCookie(name, value, maxAge, request) {
  const url = new URL(request.url);
  const secure = url.protocol === "https:" ? "; Secure" : "";
  return `${name}=${encodeURIComponent(value)}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${maxAge}${secure}`;
}

function sessionCookies(idToken, refreshToken, request) {
  const cookies = [buildCookie(TOKEN_COOKIE, idToken, 3600, request)];
  if (refreshToken)
    cookies.push(
      buildCookie(REFRESH_COOKIE, refreshToken, 60 * 60 * 24 * 30, request),
    );
  return cookies;
}

function clearCookies(request) {
  return [
    buildCookie(TOKEN_COOKIE, "", 0, request),
    buildCookie(REFRESH_COOKIE, "", 0, request),
  ];
}

function isAllowedEmail(email) {
  return (
    Boolean(ADMIN_EMAIL) &&
    typeof email === "string" &&
    email.trim().toLowerCase() === ADMIN_EMAIL
  );
}

async function verifyIdToken(idToken) {
  if (!idToken || !API_KEY) return null;
  const res = await fetch(
    `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(API_KEY)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ idToken }),
      signal: AbortSignal.timeout(10000),
    },
  );
  if (!res.ok) return null;
  const data = await res.json().catch(() => null);
  const user = data?.users?.[0];
  return user?.email && isAllowedEmail(user.email) ? user : null;
}

async function refreshSession(refreshToken) {
  if (!refreshToken || !API_KEY) return null;
  const res = await fetch(
    `https://securetoken.googleapis.com/v1/token?key=${encodeURIComponent(API_KEY)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        grant_type: "refresh_token",
        refresh_token: refreshToken,
      }),
      signal: AbortSignal.timeout(10000),
    },
  );
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.id_token) return null;
  const user = await verifyIdToken(data.id_token);
  if (!user) return null;
  return {
    idToken: data.id_token,
    refreshToken: data.refresh_token || refreshToken,
    email: user.email,
  };
}

async function authenticate(request) {
  const cookies = parseCookies(request);
  const idToken = cookies.get(TOKEN_COOKIE) || "";
  const user = await verifyIdToken(idToken);
  if (user) return { email: user.email, cookies: [] };

  const refreshed = await refreshSession(cookies.get(REFRESH_COOKIE) || "");
  if (!refreshed) return null;
  return {
    email: refreshed.email,
    cookies: sessionCookies(refreshed.idToken, refreshed.refreshToken, request),
  };
}

function isSameOriginPost(request) {
  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchSite && fetchSite !== "same-origin" && fetchSite !== "none")
    return false;
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    const reqHost =
      request.headers.get("x-forwarded-host") ||
      request.headers.get("host") ||
      new URL(request.url).host;
    return new URL(origin).host === reqHost;
  } catch {
    return false;
  }
}

function dbFetch(path, accessToken, { extra = "", headers, ...init } = {}) {
  const query = extra ? `?${extra}` : "";
  const url = `${DB_URL}/${path.replace(/^\/+/, "")}.json${query}`;
  return fetch(url, {
    ...init,
    headers: {
      Authorization: `Bearer ${accessToken}`,
      ...headers,
    },
    signal: AbortSignal.timeout(
      init.method === "PUT" || init.method === "PATCH" ? 15000 : 10000,
    ),
  });
}

function catalogImageLink(id, image) {
  if (typeof image !== "string" || !image) return "";
  if (/^(https?:\/\/|\/assets\/|\/projects\/|\/src\/)/i.test(image))
    return image;
  return `/.netlify/functions/project-catalog?image=${encodeURIComponent(id)}`;
}

function summarizeCv(value) {
  if (typeof value !== "string" || !value.trim()) return "";
  const trimmed = value.trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return trimmed.includes("JVBER") ? "pdf" : "";
}

async function fetchCvSummary(accessToken) {
  const [esRes, enRes] = await Promise.all([
    dbFetch("profile/cv_es", accessToken),
    dbFetch("profile/cv", accessToken),
  ]);
  const [esVal, enVal] = await Promise.all([
    esRes.ok ? esRes.json().catch(() => "") : "",
    enRes.ok ? enRes.json().catch(() => "") : "",
  ]);
  return { es: summarizeCv(esVal), en: summarizeCv(enVal) };
}

async function nextProjectId(accessToken) {
  const res = await dbFetch("projects", accessToken, { extra: "shallow=true" });
  const existing = res.ok ? await res.json() : null;
  const numericIds =
    existing && typeof existing === "object"
      ? Object.keys(existing)
          .filter((k) => /^\d+$/.test(k))
          .map(Number)
      : [];
  return String(numericIds.length ? Math.max(...numericIds) + 1 : 0);
}

export default async function adminApi(request) {
  if (!API_KEY || !ADMIN_EMAIL || !loadServiceAccount()) {
    return json(
      {
        error:
          "Faltan variables de entorno (FIREBASE_API_KEY, ADMIN_EMAIL y FIREBASE_SERVICE_ACCOUNT).",
      },
      500,
    );
  }

  try {
    if (request.method === "GET") {
      const auth = await authenticate(request);
      if (!auth)
        return json({ error: "No autorizado" }, 401, clearCookies(request));

      const accessToken = await getAdminAccessToken();
      const [res, cv] = await Promise.all([
        dbFetch("projects", accessToken),
        fetchCvSummary(accessToken),
      ]);
      if (!res.ok)
        return json(
          { error: "Error leyendo proyectos de Firebase" },
          502,
          auth.cookies,
        );

      const data = await res.json();
      const projects = normalizeCatalog(data, catalogImageLink).sort((a, b) =>
        b.date.localeCompare(a.date),
      );
      return json({ projects, cv, email: auth.email }, 200, auth.cookies);
    }

    if (request.method !== "POST")
      return json({ error: "Método no permitido" }, 405);
    if (!isSameOriginPost(request))
      return json({ error: "Origen no permitido" }, 403);

    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object")
      return json({ error: "JSON inválido" }, 400);

    if (body.action === "logout") {
      return json({ ok: true }, 200, clearCookies(request));
    }

    if (body.action === "login") {
      const email = typeof body.email === "string" ? body.email.trim() : "";
      const password = typeof body.password === "string" ? body.password : "";
      if (!email || !password)
        return json({ error: "Ingresa correo y contraseña." }, 400);
      if (!isAllowedEmail(email))
        return json({ error: "Credenciales inválidas." }, 401);

      const authRes = await fetch(
        `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${encodeURIComponent(API_KEY)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password, returnSecureToken: true }),
          signal: AbortSignal.timeout(10000),
        },
      );
      const authData = await authRes.json().catch(() => ({}));
      if (!authRes.ok || !authData.idToken || !isAllowedEmail(authData.email)) {
        return json({ error: "Credenciales inválidas." }, 401);
      }

      return json(
        { email: authData.email },
        200,
        sessionCookies(authData.idToken, authData.refreshToken, request),
      );
    }

    const auth = await authenticate(request);
    if (!auth)
      return json({ error: "Sesión expirada" }, 401, clearCookies(request));

    const accessToken = await getAdminAccessToken();

    if (body.action === "save") {
      const raw = body.project;
      const incomingId = typeof raw?.id === "string" ? raw.id.trim() : "";
      const unchangedImage =
        incomingId &&
        typeof raw?.image === "string" &&
        raw.image.startsWith("/.netlify/functions/project-catalog?image=");

      const parsed = sanitizeProjectInput(
        unchangedImage ? { ...raw, image: undefined } : raw,
      );
      if (parsed.error) return json({ error: parsed.error }, 400, auth.cookies);

      const id = incomingId || (await nextProjectId(accessToken));
      if (!isValidId(id))
        return json({ error: "ID inválido" }, 400, auth.cookies);

      const method = incomingId ? "PATCH" : "PUT";
      const writeRes = await dbFetch(
        `projects/${encodeURIComponent(id)}`,
        accessToken,
        {
          method,
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(parsed.data),
        },
      );
      if (!writeRes.ok) {
        return json(
          {
            error:
              "Firebase rechazó la escritura (verifica credenciales de Service Account).",
          },
          502,
          auth.cookies,
        );
      }

      const image = parsed.keepImage
        ? raw.image
        : catalogImageLink(id, parsed.data.image);
      return json(
        { project: { id, ...parsed.data, image } },
        200,
        auth.cookies,
      );
    }

    if (body.action === "save_cv") {
      const parsed = sanitizeCvPatch(body.cv);
      if (parsed.error) return json({ error: parsed.error }, 400, auth.cookies);

      const writeRes = await dbFetch("profile", accessToken, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.patch),
      });
      if (!writeRes.ok) {
        return json(
          { error: "Firebase rechazó la actualización del CV." },
          502,
          auth.cookies,
        );
      }

      const cv = await fetchCvSummary(accessToken);
      return json({ cv }, 200, auth.cookies);
    }

    if (body.action === "delete") {
      const id = typeof body.id === "string" ? body.id.trim() : "";
      if (!isValidId(id))
        return json({ error: "ID inválido" }, 400, auth.cookies);
      const delRes = await dbFetch(
        `projects/${encodeURIComponent(id)}`,
        accessToken,
        {
          method: "DELETE",
        },
      );
      if (!delRes.ok)
        return json(
          { error: "Firebase rechazó la eliminación." },
          502,
          auth.cookies,
        );
      return json({ ok: true, id }, 200, auth.cookies);
    }

    return json({ error: "Acción desconocida" }, 400, auth.cookies);
  } catch {
    return json({ error: "Error interno del servidor" }, 502);
  }
}
