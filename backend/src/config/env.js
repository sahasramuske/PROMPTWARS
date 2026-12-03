import dotenv from 'dotenv';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load backend/.env first, then fall back to root .env if present
dotenv.config({ path: path.resolve(__dirname, '../../.env') });
dotenv.config({ path: path.resolve(__dirname, '../../../.env') });

export const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT) || 5000,
  frontendOrigin: process.env.FRONTEND_ORIGIN || 'http://localhost:5173',
  geminiApiKey: (process.env.GEMINI_API_KEY || '').trim(),
  geminiModel: (process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite').trim(),
  rateLimitMax: Number(process.env.RATE_LIMIT_MAX) || 60,
  aiTimeoutMs: Number(process.env.AI_TIMEOUT_MS) || 15000,
};

export function isGeminiConfigured() {
  return (
    Boolean(env.geminiApiKey) &&
    env.geminiApiKey !== 'your_google_gemini_api_key_here' &&
    env.geminiApiKey.length > 10
  );
}
