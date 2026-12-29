export function isValidId(id) {
  return typeof id === "string" && id.length > 0 && id.length <= 64 && !/[.#$[\]/\p{Cc}]/u.test(id);
}

export function localized(value) {
  return {
    es: typeof value?.es === "string" ? value.es.trim() : "",
    en: typeof value?.en === "string" ? value.en.trim() : "",
  };
}

export function sanitizeExternalUrl(value) {
  if (typeof value !== "string") return "";
  const trimmed = value.trim();
  if (!trimmed) return "";
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "http:" || parsed.protocol === "https:" ? parsed.href : null;
  } catch {
    return null;
  }
}

export function normalizeProjectRow(id, row, resolveImage = (_id, img) => (typeof img === "string" ? img : "")) {
  if (!row || typeof row !== "object" || typeof row.title !== "string" || !row.title.trim()) return null;
  return {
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
    image: resolveImage(id, row.image),
  };
}

export function normalizeCatalog(data, resolveImage) {
  if (data === null) return [];
  if (typeof data !== "object") throw new Error("Invalid projects collection");
  return Object.entries(data).flatMap(([id, row]) => {
    const item = normalizeProjectRow(id, row, resolveImage);
    return item ? [item] : [];
  });
}

export function sanitizeProjectInput(raw) {
  if (!raw || typeof raw !== "object") return { error: "Datos inválidos." };
  const title = typeof raw.title === "string" ? raw.title.trim() : "";
  const to = typeof raw.to === "string" ? raw.to.trim() : "";
  const date = typeof raw.date === "string" ? raw.date.trim() : "";
  if (!title || !to || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return { error: "Completa título, empresa/Personal y fecha (YYYY-MM-DD)." };
  }

  const github = sanitizeExternalUrl(raw.github);
  if (github === null) return { error: "URL de GitHub inválida (usa http:// o https://)." };

  const demo = sanitizeExternalUrl(raw.demo);
  if (demo === null) return { error: "URL de Demo inválida (usa http:// o https://)." };

  const tech = Array.isArray(raw.tech)
    ? [...new Set(raw.tech.map(item => (typeof item === "string" ? item.trim() : "")).filter(Boolean))]
    : [];

  const details = Array.isArray(raw.details)
    ? raw.details.map(localized).filter(item => item.es || item.en)
    : [];

  const base = {
    title,
    to,
    date,
    featured: raw.featured === true,
    description: localized(raw.description),
    details,
    tech,
    github,
    demo,
  };

  if (raw.image === undefined) {
    return { data: base, keepImage: true };
  }

  const image = typeof raw.image === "string" ? raw.image.trim() : "";
  if (image && !/^(https?:\/\/|\/assets\/|\/projects\/|data:image\/(?:webp|png|jpe?g|gif);base64,)/i.test(image)) {
    return { error: "Formato de imagen inválido." };
  }

  return { data: { ...base, image }, keepImage: false };
}
