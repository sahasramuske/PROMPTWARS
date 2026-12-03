import express from 'express';
import cors from 'cors';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { env } from './config/env.js';
import aiRoutes from './routes/aiRoutes.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import { createRateLimiter, securityHeaders } from './middleware/security.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const FRONTEND_DIST = path.resolve(__dirname, '../../frontend/dist');
const FRONTEND_INDEX = path.join(FRONTEND_DIST, 'index.html');

export function createApp({
  rateLimitMax = env.rateLimitMax,
  serveStatic = fs.existsSync(FRONTEND_INDEX),
} = {}) {
  const app = express();
  const allowedOrigins = env.frontendOrigin
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean);

  app.disable('x-powered-by');
  app.set('trust proxy', 1);
  app.use(securityHeaders);
  app.use(
    cors({
      origin(origin, callback) {
        if (!origin || allowedOrigins.includes('*') || allowedOrigins.includes(origin)) {
          return callback(null, true);
        }
        return callback(null, false);
      },
      methods: ['GET', 'POST', 'OPTIONS'],
    })
  );
  app.use(express.json({ limit: '256kb' }));

  app.use('/api', createRateLimiter({ max: rateLimitMax }), aiRoutes);

  if (serveStatic) {
    app.use(
      '/assets',
      express.static(path.join(FRONTEND_DIST, 'assets'), {
        maxAge: '1y',
        immutable: true,
      })
    );
    app.use(express.static(FRONTEND_DIST, { index: false }));
    app.get('*', (req, res, next) => {
      if (req.path.startsWith('/api')) return next();
      res.setHeader('Cache-Control', 'no-cache');
      return res.sendFile(FRONTEND_INDEX);
    });
  } else {
    app.get('/', (_req, res) => {
      res.json({
        name: 'CareerOS API',
        tagline: 'From Career Confusion to Career Clarity',
        health: '/api/health',
      });
    });
  }

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
