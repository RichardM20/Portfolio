import { defineConfig, type ViteDevServer, type PreviewServer } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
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

function serveFunctions(server: ViteDevServer | PreviewServer) {
  mountFunction(server, "/.netlify/functions/project-catalog", projectCatalog);
  mountFunction(server, "/.netlify/functions/admin-api", adminApi);
}

export default defineConfig({
  plugins: [
    react(),
    {
      name: "netlify-functions",
      configureServer: serveFunctions,
      configurePreviewServer: serveFunctions,
    },
  ],
  resolve: { alias: { "@": path.resolve(__dirname, "./src") } },
});
