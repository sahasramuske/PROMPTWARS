import { env, isGeminiConfigured } from '../config/env.js';
import {
  chatWithCareerAgent,
  generateIdentitySuggestions,
} from '../services/geminiService.js';
import {
  validateChatPayload,
  validateIdentityPayload,
} from '../validators/aiSchemas.js';

/**
 * GET /api/health — reports API liveness and active AI engine status.
 */
export function getHealth(_req, res) {
  res.json({
    status: 'ok',
    service: 'CareerOS Backend API',
    geminiConfigured: isGeminiConfigured(),
    model: isGeminiConfigured() ? env.geminiModel : 'careeros-rule-engine',
    timestamp: new Date().toISOString(),
  });
}

/**
 * POST /api/ai/chat — validates student context & streams/falls back cleanly.
 */
export async function postAiChat(req, res, next) {
  try {
    const validation = validateChatPayload(req.body);
    if (!validation.ok) {
      return res.status(400).json({
        error: 'ValidationError',
        message: validation.error,
      });
    }

    const result = await chatWithCareerAgent(validation.data);
    return res.json(result);
  } catch (err) {
    return next(err);
  }
}

/**
 * POST /api/ai/identity-suggestions — validates context and crafts grounded profile suggestions.
 */
export async function postIdentitySuggestions(req, res, next) {
  try {
    const validation = validateIdentityPayload(req.body);
    if (!validation.ok) {
      return res.status(400).json({
        error: 'ValidationError',
        message: validation.error,
      });
    }

    const result = await generateIdentitySuggestions(validation.data);
    return res.json(result);
  } catch (err) {
    return next(err);
  }
}
