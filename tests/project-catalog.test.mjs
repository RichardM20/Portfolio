import assert from "node:assert/strict";
import test from "node:test";
import { Buffer } from "node:buffer";
import handle from "../netlify/functions/project-catalog.mjs";

const endpoint = "https://portfolio.example/.netlify/functions/project-catalog";
const png =
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+nm+AAAAAASUVORK5CYII=";

test("an empty Firebase collection is a successful, empty catalog", async (t) => {
  t.mock.method(globalThis, "fetch", async () => Response.json(null));
  const response = await handle(new Request(endpoint));
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), []);
});

test("projects retain their Firebase keys and embedded images leave the catalog", async (t) => {
  const input = [
    null,
    { title: "One", image: png },
    null,
    { title: "Two", image: "https://example.com/cover.webp" },
  ];
  t.mock.method(globalThis, "fetch", async () => Response.json(input));
  const response = await handle(new Request(endpoint));
  const rows = await response.json();
  assert.deepEqual(
    rows.map((row) => row.id),
    ["1", "3"],
  );
  assert.deepEqual(
    rows.map((row) => row.image),
    ["/.netlify/functions/project-catalog?image=1", input[3].image],
  );
  assert.ok(!JSON.stringify(rows).includes(png));
});

test("object keys and partial optional fields survive normalization", async (t) => {
  t.mock.method(globalThis, "fetch", async () =>
    Response.json({
      broken: null,
      untitled: {},
      sample: {
        title: "Project",
        details: [null, { es: "Descripción" }],
        tech: [null, "React"],
      },
    }),
  );
  const [row] = await (await handle(new Request(endpoint))).json();
  assert.equal(row.id, "sample");
  assert.equal(row.date, "");
  assert.deepEqual(row.tech, ["React"]);
  assert.deepEqual(row.details, [{ es: "Descripción", en: "" }]);
});

test("an image request reads just the image field and returns binary data", async (t) => {
  t.mock.method(globalThis, "fetch", async (url) => {
    assert.equal(new URL(url).pathname, "/projects/demo/image.json");
    return Response.json("data:image/png;base64," + png);
  });
  const response = await handle(new Request(endpoint + "?image=demo"));
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("content-type"), "image/png");
  assert.deepEqual(
    Buffer.from(await response.arrayBuffer()),
    Buffer.from(png, "base64"),
  );
});

test("a failed upstream read is retryable, distinct from an empty collection", async (t) => {
  t.mock.method(
    globalThis,
    "fetch",
    async () => new Response(null, { status: 503 }),
  );
  assert.equal((await handle(new Request(endpoint))).status, 502);
});
