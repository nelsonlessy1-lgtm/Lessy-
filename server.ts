import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { requireAuth, type AuthRequest } from './src/middleware/auth.ts';
import {
  getOrCreateUser,
  getUserProgressByUid,
  saveUserProgressForUserId,
} from './src/db/users.ts';
import { sanitizeUserProgress } from './src/utils/progressSync.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env['PORT'] ?? 3000);
const HOST = '0.0.0.0';
const isProduction = process.env['NODE_ENV'] === 'production';

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '256kb' }));

  app.get('/api/progress', requireAuth, async (req: AuthRequest, res) => {
    try {
      const uid = req.user!.uid;
      const email = req.user!.email ?? '';
      const displayName = typeof req.user!.name === 'string' ? req.user!.name : null;
      await getOrCreateUser(uid, email, displayName);
      const progress = await getUserProgressByUid(uid);
      res.json({ progress });
    } catch (error: unknown) {
      console.error('Failed to fetch user progress:', error);
      const message =
        error instanceof Error ? error.message : 'Failed to fetch user progress.';
      res.status(500).json({ error: message });
    }
  });

  app.put('/api/progress', requireAuth, async (req: AuthRequest, res) => {
    try {
      if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
        res.status(400).json({ error: 'Invalid progress payload.' });
        return;
      }

      const uid = req.user!.uid;
      const email = req.user!.email ?? '';
      const displayName = typeof req.user!.name === 'string' ? req.user!.name : null;
      const user = await getOrCreateUser(uid, email, displayName);
      if (!user) {
        res.status(500).json({ error: 'Database query failed. Please try again later.' });
        return;
      }

      const sanitized = sanitizeUserProgress(
        (req.body as { progress?: unknown }).progress ?? req.body,
      );
      const saved = await saveUserProgressForUserId(user.id, sanitized);
      res.json({ progress: saved });
    } catch (error: unknown) {
      console.error('Failed to save user progress:', error);
      const message =
        error instanceof Error ? error.message : 'Failed to save user progress.';
      res.status(500).json({ error: message });
    }
  });

  app.all('/api/*', (_req, res) => {
    res.status(404).json({ error: 'Not found' });
  });

  if (isProduction) {
    const distDir = path.join(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, HOST, () => {
    console.log(`Lessy server listening on http://${HOST}:${PORT}`);
  });
}

startServer().catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});
