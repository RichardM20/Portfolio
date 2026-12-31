import {
  defineConfig,
  loadEnv,
  type ViteDevServer,
  type PreviewServer,
} from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import fs from "node:fs";
import projectCatalog from "./netlify/functions/project-catalog.mjs";
import adminApi from "./netlify/functions/admin-api.mjs";

function mountFunction(
  server: ViteDevServer | PreviewServer,
  route: string,
  handler: (request: Request) => Promise<Response>,
) {
  server.middlewares.use(route, async (req, res, next) => {
    try {
      const url = new URL(
        req.url || "/",
        `http://${req.headers.host || "localhost"}`,
      );
      const headers = new Headers();
      for (const [key, value] of Object.entries(req.headers)) {
        if (Array.isArray(value)) headers.set(key, value.join(", "));
        else if (typeof value === "string") headers.set(key, value);
      }
      const chunks: Buffer[] = [];
      if (req.method !== "GET" && req.method !== "HEAD") {
        for await (const chunk of req) {
          chunks.push(typeof chunk === "string" ? Buffer.from(chunk) : chunk);
        }
      }
      const response = await handler(
        new Request(url, {
          method: req.method,
          headers,
          body: chunks.length ? Buffer.concat(chunks) : undefined,
        }),
      );
      const headersObj = Object.fromEntries(response.headers);
      const setCookies = response.headers.getSetCookie?.() || [];
      res.writeHead(
        response.status,
        setCookies.length
          ? { ...headersObj, "set-cookie": setCookies }
          : headersObj,
      );
      res.end(Buffer.from(await response.arrayBuffer()));
    } catch (error) {
      next(error);
    }
  });
}

function serveFunctions(adminPath: string) {
  const normalized = adminPath.trim().replace(/\/+$/, "");
  const target = normalized
    ? normalized.startsWith("/")
      ? normalized
      : `/${normalized}`
    : "";

  const mount = (server: ViteDevServer | PreviewServer) => {
    mountFunction(
      server,
      "/.netlify/functions/project-catalog",
      projectCatalog,
    );
    mountFunction(server, "/.netlify/functions/admin-api", adminApi);
  };

  return {
    name: "netlify-functions",
    configureServer(server: ViteDevServer) {
      mount(server);
      if (!target) return;
      server.middlewares.use(async (req, res, next) => {
        const pathname =
          new URL(req.url || "/", "http://localhost").pathname.replace(
            /\/+$/,
            "",
          ) || "/";
        if (pathname !== target) return next();
        const template = fs.readFileSync(
          path.resolve(__dirname, "index.html"),
          "utf8",
        );
        const html = (
          await server.transformIndexHtml(req.url || "/", template)
        ).replace(
          "</head>",
          '  <meta name="x-admin" content="1" />\n  </head>',
        );
        res.writeHead(200, {
          "Content-Type": "text/html; charset=utf-8",
          "Cache-Control": "no-store",
        });
        res.end(html);
      });
    },
    configurePreviewServer: mount,
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  return {
    plugins: [react(), serveFunctions(env.ADMIN_PATH || "")],
    resolve: { alias: { "@": path.resolve(__dirname, "./src") } },
  };
});
