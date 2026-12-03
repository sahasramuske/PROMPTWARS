import test, { after, before } from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../src/app.js';

let server;
let baseUrl;

before(async () => {
  const app = createApp({ rateLimitMax: 12, serveStatic: false });
  await new Promise((resolve) => {
    server = app.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      baseUrl = `http://127.0.0.1:${addr.port}`;
      resolve();
    });
  });
});

after(async () => {
  if (server) {
    await new Promise((resolve) => server.close(resolve));
  }
});

test('GET /api/health returns status ok and hardens response headers', async () => {
  const res = await fetch(`${baseUrl}/api/health`);
  assert.equal(res.status, 200);
  assert.equal(res.headers.get('x-powered-by'), null);
  assert.equal(res.headers.get('x-content-type-options'), 'nosniff');
  assert.equal(res.headers.get('x-frame-options'), 'DENY');
  assert.ok(res.headers.get('content-security-policy')?.includes("default-src 'self'"));

  const body = await res.json();
  assert.equal(body.status, 'ok');
  assert.equal(body.service, 'CareerOS Backend API');
});

test('POST /api/ai/chat rejects invalid payloads cleanly', async () => {
  const missingMsg = await fetch(`${baseUrl}/api/ai/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message: '   ' }),
  });
  assert.equal(missingMsg.status, 400);

  const oversizedMsg = await fetch(`${baseUrl}/api/ai/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message: 'x'.repeat(4001) }),
  });
  assert.equal(oversizedMsg.status, 400);

  const badContext = await fetch(`${baseUrl}/api/ai/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message: 'Hello', studentContext: ['not-an-object'] }),
  });
  assert.equal(badContext.status, 400);

  const malformedJson = await fetch(`${baseUrl}/api/ai/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: '{bad json',
  });
  assert.equal(malformedJson.status, 400);
});

test('POST /api/ai/chat works in deterministic contextual-coach mode', async () => {
  const res = await fetch(`${baseUrl}/api/ai/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message: 'What should I learn next?',
      history: [{ role: 'user', content: 'Hi' }],
      studentContext: {
        name: 'Riya',
        selectedCareerTitle: 'Artificial Intelligence Engineer',
        possessedSkills: ['Python'],
        missingSkills: ['PyTorch', 'FastAPI'],
        requestedModel: 'contextual-coach',
      },
    }),
  });
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.mode, 'fallback');
  assert.ok(body.reply.length > 30);
});

test('POST /api/ai/identity-suggestions validates studentContext', async () => {
  const badRes = await fetch(`${baseUrl}/api/ai/identity-suggestions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ studentContext: [] }),
  });
  assert.equal(badRes.status, 400);
});

test('Unknown /api routes return structured 404 JSON', async () => {
  const res = await fetch(`${baseUrl}/api/non-existent-endpoint`);
  assert.equal(res.status, 404);
  const body = await res.json();
  assert.equal(body.error, 'NotFound');
});

test('API rate limiter enforces 429 with Retry-After header when exceeded', async () => {
  let got429 = false;
  let retryAfter = null;
  for (let i = 0; i < 15; i += 1) {
    const res = await fetch(`${baseUrl}/api/ai/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: '' }),
    });
    if (res.status === 429) {
      got429 = true;
      retryAfter = res.headers.get('retry-after');
      break;
    }
  }
  assert.equal(got429, true);
  assert.ok(Number(retryAfter) >= 1);
});

test('CORS allows configured origin and blocks disallowed cross-origin headers', async () => {
  const allowed = await fetch(`${baseUrl}/api/health`, {
    headers: { Origin: 'http://localhost:5173' },
  });
  assert.equal(allowed.headers.get('access-control-allow-origin'), 'http://localhost:5173');

  const blocked = await fetch(`${baseUrl}/api/health`, {
    headers: { Origin: 'https://malicious.example.com' },
  });
  assert.equal(blocked.headers.get('access-control-allow-origin'), null);
});
