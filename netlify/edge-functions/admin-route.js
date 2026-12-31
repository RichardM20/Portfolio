/* global Netlify */

function safeEqual(a, b) {
  const bytesA = new TextEncoder().encode(a);
  const bytesB = new TextEncoder().encode(b);
  if (bytesA.length !== bytesB.length) return false;
  let diff = 0;
  for (let i = 0; i < bytesA.length; i++) diff |= bytesA[i] ^ bytesB[i];
  return diff === 0;
}

export default async function adminRoute(request, context) {
  if (request.method !== "GET" && request.method !== "HEAD")
    return context.next();
  const raw = (
    Netlify.env.get("ADMIN_PATH") ||
    Netlify.env.get("VITE_ADMIN_PATH") ||
    ""
  )
    .trim()
    .replace(/\/+$/, "");
  if (!raw) return context.next();

  const target = raw.startsWith("/") ? raw : `/${raw}`;
  const current = new URL(request.url).pathname.replace(/\/+$/, "") || "/";
  if (!safeEqual(current, target)) return context.next();

  const response = await fetch(new URL("/index.html", request.url), {
    headers: { accept: "text/html" },
  });
  const contentType = response.headers.get("content-type") || "";
  if (!contentType.includes("text/html")) return response;

  const html = (await response.text()).replace(
    "</head>",
    '  <meta name="x-admin" content="1" />\n  </head>',
  );
  const headers = new Headers(response.headers);
  headers.delete("content-length");
  headers.delete("content-encoding");
  headers.set("Cache-Control", "no-store");
  headers.set("X-Robots-Tag", "noindex, nofollow");
  return new Response(html, { status: response.status, headers });
}

export const config = {
  path: "/*",
  excludedPath: [
    "/index.html",
    "/assets/*",
    "/projects/*",
    "/fonts/*",
    "/.netlify/*",
  ],
};
