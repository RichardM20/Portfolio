import assert from "node:assert/strict";
import test from "node:test";
import {
  sanitizeCvPatch,
  sanitizeExternalUrl,
  sanitizeProjectInput,
} from "../netlify/functions/_lib/project-schema.mjs";
import adminApi from "../netlify/functions/admin-api.mjs";
import adminRoute from "../netlify/edge-functions/admin-route.js";

test("sanitizeExternalUrl rejects unsafe schemes and preserves http/https", () => {
  assert.equal(sanitizeExternalUrl("javascript:alert(1)"), null);
  assert.equal(sanitizeExternalUrl("data:text/html,hi"), null);
  assert.equal(
    sanitizeExternalUrl("https://example.com/demo"),
    "https://example.com/demo",
  );
  assert.equal(sanitizeExternalUrl(""), "");
});

test("sanitizeProjectInput allows unlimited image data URLs and preserves keepImage when undefined", () => {
  const large = "data:image/webp;base64," + "A".repeat(2_000_000);
  const withImage = sanitizeProjectInput({
    title: "App",
    to: "Personal",
    date: "2026-01-01",
    image: large,
  });
  assert.equal(withImage.error, undefined);
  assert.equal(withImage.keepImage, false);
  assert.equal(withImage.data.image, large);

  const withoutImage = sanitizeProjectInput({
    title: "App",
    to: "Personal",
    date: "2026-01-01",
  });
  assert.equal(withoutImage.keepImage, true);
  assert.equal("image" in withoutImage.data, false);

  const svg = sanitizeProjectInput({
    title: "App",
    to: "Personal",
    date: "2026-01-01",
    image: "data:image/svg+xml;base64,PHN2Zz48L3N2Zz4=",
  });
  assert.ok(svg.error);
});

test("adminApi fails closed when required env vars are absent", async () => {
  const res = await adminApi(
    new Request("https://portfolio.example/.netlify/functions/admin-api"),
  );
  assert.equal(res.status, 500);
});

test("sanitizeCvPatch patches only provided keys and validates PDF/URL", () => {
  const okPdf = sanitizeCvPatch({
    cv_es: "data:application/pdf;base64,JVBERi0xLjQK",
  });
  assert.deepEqual(okPdf.patch, {
    cv_es: "data:application/pdf;base64,JVBERi0xLjQK",
  });
  assert.equal("cv" in okPdf.patch, false);

  const okUrl = sanitizeCvPatch({ cv: "https://example.com/cv-en.pdf" });
  assert.deepEqual(okUrl.patch, { cv: "https://example.com/cv-en.pdf" });

  assert.ok(
    sanitizeCvPatch({ cv_es: "data:application/pdf;base64,NOTAPDF" }).error,
  );
  assert.ok(sanitizeCvPatch({ cv: "javascript:alert(1)" }).error);
  assert.ok(sanitizeCvPatch({}).error);
});

test("adminRoute edge function injects x-admin meta only on matching ADMIN_PATH", async (t) => {
  const prev = globalThis.Netlify;
  globalThis.Netlify = {
    env: { get: (key) => (key === "ADMIN_PATH" ? "/secreto-test" : undefined) },
  };
  try {
    const baseHtml = "<html><head></head><body></body></html>";
    const next = () =>
      new Response(baseHtml, { headers: { "content-type": "text/html" } });
    t.mock.method(globalThis, "fetch", async (url) => {
      assert.equal(new URL(url).pathname, "/index.html");
      return new Response(baseHtml, {
        headers: { "content-type": "text/html" },
      });
    });

    const pubRes = await adminRoute(new Request("https://portfolio.example/"), {
      next,
    });
    assert.equal((await pubRes.text()).includes('name="x-admin"'), false);

    const adminRes = await adminRoute(
      new Request("https://portfolio.example/secreto-test"),
      { next },
    );
    const adminHtml = await adminRes.text();
    assert.equal(
      adminHtml.includes('<meta name="x-admin" content="1" />'),
      true,
    );
    assert.equal(adminRes.headers.get("x-robots-tag"), "noindex, nofollow");
    assert.equal(adminRes.headers.get("cache-control"), "no-store");
  } finally {
    globalThis.Netlify = prev;
  }
});
