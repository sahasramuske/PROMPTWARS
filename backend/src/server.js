import { env, isGeminiConfigured } from './config/env.js';
import { createApp } from './app.js';

const app = createApp();

const server = app.listen(env.port, '0.0.0.0', () => {
  console.log(`[CareerOS Backend] Listening on http://0.0.0.0:${env.port}`);
  console.log(
    `[CareerOS Backend] AI Mode: ${
      isGeminiConfigured()
        ? `Google Gemini (${env.geminiModel})`
        : 'Rule-Based Contextual Fallback (set GEMINI_API_KEY in backend/.env to enable Gemini)'
    }`
  );
});

function shutdown(signal) {
  console.log(`[CareerOS Backend] Received ${signal}, shutting down gracefully...`);
  server.close(() => {
    process.exit(0);
  });
  setTimeout(() => process.exit(1), 5000).unref();
}

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
