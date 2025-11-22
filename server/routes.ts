import type { Express } from "express";

export function setupRoutes(app: Express): void {
  // Health check
  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'nup-study' });
  });

  // Placeholder routes
  app.get('/api/subjects', (_req, res) => {
    res.json([]);
  });

  app.post('/api/subjects', (_req, res) => {
    res.json({ id: '1', name: 'Sample Subject' });
  });
}
