import assert from "node:assert/strict";
import test from "node:test";
import {
  sanitizeExternalUrl,
  sanitizeProjectInput,
} from "../netlify/functions/_lib/project-schema.mjs";
import adminApi from "../netlify/functions/admin-api.mjs";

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
