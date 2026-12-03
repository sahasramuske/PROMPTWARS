import { env, isGeminiConfigured } from '../config/env.js';
import {
  chatWithCareerAgent,
  generateIdentitySuggestions,
} from '../services/geminiService.js';

const MAX_MESSAGE_LENGTH = 4000;
const MAX_HISTORY_ITEMS = 12;

function isPlainObject(value) {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function sanitizeHistory(history) {
  if (!Array.isArray(history)) return [];
  return history
    .slice(-MAX_HISTORY_ITEMS)
    .filter(
      (item) =>
        isPlainObject(item) &&
        (item.role === 'user' || item.role === 'assistant') &&
        typeof item.content === 'string' &&
        item.content.trim().length > 0
    )
    .map((item) => ({
      role: item.role,
      content: item.content.trim().slice(0, MAX_MESSAGE_LENGTH),
    }));
}

export function getHealth(_req, res) {
  res.json({
    status: 'ok',
    service: 'CareerOS Backend API',
    geminiConfigured: isGeminiConfigured(),
    model: isGeminiConfigured() ? env.geminiModel : 'careeros-rule-engine',
    timestamp: new Date().toISOString(),
  });
}

export async function postAiChat(req, res, next) {
  try {
    const { message, history, studentContext } = req.body || {};
    if (!message || typeof message !== 'string' || !message.trim()) {
      return res.status(400).json({
        error: 'ValidationError',
        message: 'A non-empty "message" string is required.',
      });
    }

    const trimmed = message.trim();
    if (trimmed.length > MAX_MESSAGE_LENGTH) {
      return res.status(400).json({
        error: 'ValidationError',
        message: `"message" must be ${MAX_MESSAGE_LENGTH} characters or fewer.`,
      });
    }

    if (studentContext !== undefined && !isPlainObject(studentContext)) {
      return res.status(400).json({
        error: 'ValidationError',
        message: '"studentContext" must be a plain object when provided.',
      });
    }

    const result = await chatWithCareerAgent({
      message: trimmed,
      history: sanitizeHistory(history),
      studentContext: studentContext || {},
    });

    return res.json(result);
  } catch (err) {
    return next(err);
  }
}

export async function postIdentitySuggestions(req, res, next) {
  try {
    const { studentContext } = req.body || {};
    if (!isPlainObject(studentContext)) {
      return res.status(400).json({
        error: 'ValidationError',
        message: '"studentContext" object is required.',
      });
    }

    const result = await generateIdentitySuggestions({ studentContext });
    return res.json(result);
  } catch (err) {
    return next(err);
  }
}
