import { defineConfig, type ViteDevServer, type PreviewServer } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import projectCatalog from "./netlify/functions/project-catalog.mjs";

function serveCatalog(server: ViteDevServer | PreviewServer) {
  server.middlewares.use("/.netlify/functions/project-catalog", async (req, res, next) => {
    try {
      const url = new URL(req.url || "/", "http://localhost");
      const response = await projectCatalog(new Request(url, { method: req.method }));
      res.writeHead(response.status, Object.fromEntries(response.headers));
      res.end(Buffer.from(await response.arrayBuffer()));
    } catch (error) {
      next(error);
    }
  });
}

export default defineConfig({
  plugins: [react(), { name: "project-catalog", configureServer: serveCatalog, configurePreviewServer: serveCatalog }],
  resolve: { alias: { "@": path.resolve(__dirname, "./src") } },
});
