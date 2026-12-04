import test from 'node:test';
import assert from 'node:assert/strict';
import {
  MAX_MESSAGE_LENGTH,
  MAX_HISTORY_ITEMS,
  isPlainObject,
  sanitizeHistory,
  validateChatPayload,
  validateIdentityPayload,
} from '../src/validators/aiSchemas.js';

test('isPlainObject distinguishes plain objects from arrays and primitives', () => {
  assert.equal(isPlainObject({ a: 1 }), true);
  assert.equal(isPlainObject(Object.create(null)), true);
  assert.equal(isPlainObject(null), false);
  assert.equal(isPlainObject(['a']), false);
  assert.equal(isPlainObject('text'), false);
  assert.equal(isPlainObject(42), false);
});

test('sanitizeHistory filters invalid entries, trims content, and caps length', () => {
  const longHistory = Array.from({ length: MAX_HISTORY_ITEMS + 5 }, (_, idx) => ({
    role: idx % 2 === 0 ? 'user' : 'assistant',
    content: `  turn-${idx}  `,
  }));

  const cleaned = sanitizeHistory([
    { role: 'system', content: 'ignored' },
    { role: 'user', content: '   ' },
    null,
    ...longHistory,
  ]);

  assert.equal(cleaned.length, MAX_HISTORY_ITEMS);
  assert.equal(cleaned[0].content, 'turn-5');
  assert.equal(cleaned[cleaned.length - 1].content, `turn-${MAX_HISTORY_ITEMS + 4}`);
});

test('validateChatPayload enforces message presence, length, and defaults', () => {
  assert.deepEqual(validateChatPayload(null), {
    ok: false,
    error: 'A non-empty "message" string is required.',
  });

  assert.deepEqual(validateChatPayload({ message: '   ' }), {
    ok: false,
    error: 'A non-empty "message" string is required.',
  });

  const oversized = 'x'.repeat(MAX_MESSAGE_LENGTH + 1);
  assert.deepEqual(validateChatPayload({ message: oversized }), {
    ok: false,
    error: `"message" must be ${MAX_MESSAGE_LENGTH} characters or fewer.`,
  });

  assert.deepEqual(validateChatPayload({ message: 'Hi', studentContext: [] }), {
    ok: false,
    error: '"studentContext" must be a plain object when provided.',
  });

  const valid = validateChatPayload({
    message: '  What should I learn next?  ',
    history: [{ role: 'user', content: 'Hi' }],
    studentContext: { name: 'Aarav' },
  });

  assert.equal(valid.ok, true);
  if (valid.ok) {
    assert.equal(valid.data.message, 'What should I learn next?');
    assert.equal(valid.data.history.length, 1);
    assert.deepEqual(valid.data.studentContext, { name: 'Aarav' });
  }
});

test('validateIdentityPayload requires a plain studentContext object', () => {
  assert.equal(validateIdentityPayload(null).ok, false);
  assert.equal(validateIdentityPayload({ studentContext: [] }).ok, false);

  const valid = validateIdentityPayload({
    studentContext: { name: 'Aarav', trackId: 'ai-ml' },
  });
  assert.equal(valid.ok, true);
  if (valid.ok) {
    assert.deepEqual(valid.data.studentContext, { name: 'Aarav', trackId: 'ai-ml' });
  }
});
