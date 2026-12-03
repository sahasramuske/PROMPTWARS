import { ChatMessage, IdentitySuggestions } from '../types/career';

export interface BackendHealth {
  status: string;
  geminiConfigured: boolean;
  model: string;
}

export interface ChatResponse {
  reply: string;
  mode: 'gemini' | 'fallback';
  model: string;
  suggestedFollowUps?: string[];
  fallbackReason?: string;
}

export interface IdentityResponse {
  suggestions: IdentitySuggestions;
  mode: 'gemini' | 'fallback';
  model: string;
  fallbackReason?: string;
}

const API_BASE = '/api';

export async function fetchBackendHealth(): Promise<BackendHealth | null> {
  try {
    const res = await fetch(`${API_BASE}/health`);
    if (!res.ok) return null;
    return (await res.json()) as BackendHealth;
  } catch {
    return null;
  }
}

export async function sendAgentChat(payload: {
  message: string;
  history: Pick<ChatMessage, 'role' | 'content'>[];
  studentContext: Record<string, unknown>;
  signal?: AbortSignal;
}): Promise<ChatResponse> {
  const { signal, ...bodyPayload } = payload;
  const res = await fetch(`${API_BASE}/ai/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(bodyPayload),
    signal,
  });

  if (!res.ok) {
    const errBody = await res.json().catch(() => ({}));
    throw new Error(errBody.message || `API request failed with status ${res.status}`);
  }

  return (await res.json()) as ChatResponse;
}

export async function requestIdentitySuggestions(
  studentContext: Record<string, unknown>
): Promise<IdentityResponse> {
  const res = await fetch(`${API_BASE}/ai/identity-suggestions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ studentContext }),
  });

  if (!res.ok) {
    const errBody = await res.json().catch(() => ({}));
    throw new Error(errBody.message || `API request failed with status ${res.status}`);
  }

  return (await res.json()) as IdentityResponse;
}
