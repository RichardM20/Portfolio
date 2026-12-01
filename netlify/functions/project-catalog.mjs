import { createHash } from "node:crypto";
import { Buffer } from "node:buffer";
import selected from "../../src/lib/config/selected-projects.json" with { type: "json" };

const projectsUrl = "https://react-portfolioweb-default-rtdb.firebaseio.com/projects";
const optimized = new Map(selected.map(project => [project.id, project]));

function imageLink(id, image) {
  if (typeof image !== "string" || !image) return "";
  if (/^(https?:\/\/|\/assets\/|\/projects\/|\/src\/)/i.test(image)) return image;
  const snapshot = optimized.get(id);
  if (snapshot && createHash("sha256").update(image).digest("hex") === snapshot.sourceImageHash) {
    return snapshot.image;
  }
  return `/.netlify/functions/project-catalog?image=${encodeURIComponent(id)}`;
}

function localized(value) {
  return {
    es: typeof value?.es === "string" ? value.es : "",
    en: typeof value?.en === "string" ? value.en : "",
  };
}

function catalog(data) {
  if (data === null) return [];
  if (typeof data !== "object") throw new Error("Invalid projects collection");
  return Object.entries(data).flatMap(([id, row]) => {
    if (typeof row?.title !== "string" || !row.title.trim()) return [];
    return [{
      id,
      title: row.title,
      to: typeof row.to === "string" ? row.to : "",
      date: typeof row.date === "string" ? row.date : "",
      featured: row.featured === true,
      description: localized(row.description),
      details: Array.isArray(row.details) ? row.details.filter(Boolean).map(localized) : [],
      tech: Array.isArray(row.tech) ? row.tech.filter(item => typeof item === "string") : [],
      github: typeof row.github === "string" ? row.github : "",
      demo: typeof row.demo === "string" ? row.demo : "",
      image: imageLink(id, row.image),
    }];
  });
}

const cacheHeaders = {
  "Cache-Control": "public, max-age=60",
  "Netlify-CDN-Cache-Control": "public, durable, s-maxage=300",
  "Netlify-Vary": "query=image",
};

function imageResponse(value) {
  if (typeof value !== "string" || !value) return new Response(null, { status: 404 });
  if (/^https?:\/\//i.test(value)) return Response.redirect(value, 302);
  const dataUrl = /^data:(image\/[a-z0-9.+-]+)((?:;[^,]*)?),/i.exec(value);
  const encoded = dataUrl ? value.slice(dataUrl[0].length) : value;
  const signatures = [
    ["iVBOR", "image/png"], ["/9j/", "image/jpeg"], ["UklGR", "image/webp"], ["R0lGOD", "image/gif"],
  ];
  const mime = dataUrl?.[1] || signatures.find(([prefix]) => encoded.startsWith(prefix))?.[1];
  if (!mime) return new Response(null, { status: 415 });
  const bytes = dataUrl && !/;base64(?:;|$)/i.test(dataUrl[2])
    ? Buffer.from(decodeURIComponent(encoded))
    : Buffer.from(encoded, "base64");
  return new Response(bytes, {
    headers: { ...cacheHeaders, "Content-Type": mime, "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": "sandbox; default-src 'none'; style-src 'unsafe-inline'" },
  });
}

export default async function projectCatalog(request) {
  if (request.method !== "GET") return new Response(null, { status: 405, headers: { Allow: "GET" } });
  const id = new URL(request.url).searchParams.get("image");
  if (id !== null && (!id || /[.#$[\]/\p{Cc}]/u.test(id))) return new Response(null, { status: 400 });
  try {
    const url = id === null ? `${projectsUrl}.json` : `${projectsUrl}/${encodeURIComponent(id)}/image.json`;
    const upstream = await fetch(url, { signal: AbortSignal.timeout(10000) });
    if (!upstream.ok) return new Response(null, { status: 502 });
    const data = await upstream.json();
    return id === null ? Response.json(catalog(data), { headers: cacheHeaders }) : imageResponse(data);
  } catch {
    return new Response(null, { status: 502 });
  }
}
