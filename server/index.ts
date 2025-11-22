import express from "express";
import { createServer as createHttpServer } from "http";
import { setupRoutes } from "./routes.js";
import { setupVite, serveStatic } from "./vite.js";

const app = express();
const server = createHttpServer(app);
const PORT = parseInt(process.env.PORT || "5000", 10);

app.use(express.json());

// Setup routes
setupRoutes(app);

// Setup frontend
(async () => {
  if (process.env.NODE_ENV === "development") {
    if (process.env.EMBEDDED_VITE !== "true") {
      await setupVite(app, server);
    }
  } else {
    serveStatic(app);
  }

  server.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 [Nup Identify ] Server running on port ${PORT}`);
  });
})();

process.on("SIGTERM", () => {
  server.close(() => {
    console.log("[Nup Identify ] Server closed");
    process.exit(0);
  });
});
