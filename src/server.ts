import express from 'express';
import { exportRouter } from './routes/export.js';

export function createApp() {
  const app = express();
  app.use(express.json());
  app.get('/health', (_req, res) => res.json({ ok: true }));
  app.use('/api/export', exportRouter);
  return app;
}

// Start the server only when run directly.
const isMain = import.meta.url === `file://${process.argv[1]}` ||
  process.argv[1]?.endsWith('server.ts');
if (isMain) {
  const port = Number(process.env.PORT ?? 3000);
  createApp().listen(port, () => {
    // eslint-disable-next-line no-console
    console.log(`records-export-service listening on http://localhost:${port}`);
  });
}
