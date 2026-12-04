export const MAX_MESSAGE_LENGTH = 4000;
export const MAX_HISTORY_ITEMS = 12;

export function isPlainObject(value) {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

/**
 * Sanitizes recent conversation turns passed to the AI agent.
 */
export function sanitizeHistory(history) {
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

/**
 * Validates and normalizes POST /api/ai/chat payloads.
 */
export function validateChatPayload(body) {
  const { message, history, studentContext } = body || {};
  if (!message || typeof message !== 'string' || !message.trim()) {
    return { ok: false, error: 'A non-empty "message" string is required.' };
  }

  const trimmed = message.trim();
  if (trimmed.length > MAX_MESSAGE_LENGTH) {
    return {
      ok: false,
      error: `"message" must be ${MAX_MESSAGE_LENGTH} characters or fewer.`,
    };
  }

  if (studentContext !== undefined && !isPlainObject(studentContext)) {
    return {
      ok: false,
      error: '"studentContext" must be a plain object when provided.',
    };
  }

  return {
    ok: true,
    data: {
      message: trimmed,
      history: sanitizeHistory(history),
      studentContext: studentContext || {},
    },
  };
}

/**
 * Validates POST /api/ai/identity-suggestions payloads.
 */
export function validateIdentityPayload(body) {
  const { studentContext } = body || {};
  if (!isPlainObject(studentContext)) {
    return { ok: false, error: '"studentContext" object is required.' };
  }
  return { ok: true, data: { studentContext } };
}
