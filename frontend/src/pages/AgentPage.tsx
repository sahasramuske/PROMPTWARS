import React, { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Bot,
  Sparkles,
  Trash2,
  User,
} from 'lucide-react';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  File02Icon,
  Folder01Icon,
  MapPinIcon,
  SparklesIcon,
  UserCircleIcon,
} from '@hugeicons/core-free-icons';
import AnimatedList, { AnimatedListItemObject } from '../components/reactbits/AnimatedList';
import PromptBar, { PromptBarCommand, PromptBarModel, PromptBarSource } from '../components/reactbits/PromptBar';
import ThoughtLine from '../components/reactbits/ThoughtLine';
import { useStudent } from '../context/StudentContext';
import {
  BackendHealth,
  fetchBackendHealth,
  sendAgentChat,
} from '../services/apiService';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { FormattedText } from '../components/ui/FormattedText';

const SUGGESTED_PROMPTS = [
  'What should I learn next?',
  'Am I ready for an AI internship?',
  'Which skills am I missing?',
  'Suggest a project based on my current knowledge',
  'What should I focus on this week?',
  'How can I improve my resume?',
  'Which opportunities match my career goal?',
  'Run a 3-question mock technical interview for my target career',
];

const AGENT_SOURCES: PromptBarSource[] = [
  { key: 'profile', name: 'Profile', description: 'Skills, degree & target career', icon: UserCircleIcon },
  { key: 'roadmap', name: 'Roadmap', description: 'Monthly phases & task progress', icon: MapPinIcon },
  { key: 'projects', name: 'Projects', description: 'Portfolio builds & milestones', icon: Folder01Icon },
  { key: 'resume', name: 'Resume', description: 'Identity score & ATS alignment', icon: File02Icon },
];

const AGENT_COMMANDS: PromptBarCommand[] = [
  { key: 'next-skill', name: '/next-skill', description: 'Recommend highest-impact missing skill' },
  { key: 'internship-check', name: '/internship-check', description: 'Audit readiness for target internships' },
  { key: 'mock-interview', name: '/mock-interview', description: 'Run a 3-question technical mock interview' },
  { key: 'resume-audit', name: '/resume-audit', description: 'Review headline, bullets & portfolio gaps' },
];

const AGENT_MODELS: PromptBarModel[] = [
  { key: 'gemini-auto', name: 'Gemini AI', tag: 'AI Agent' },
  { key: 'contextual-coach', name: 'Contextual Coach', tag: 'Instant' },
];

const COMMAND_EXPANSIONS: Record<string, string> = {
  '/next-skill': 'What is the highest-impact missing skill I should learn next based on my current roadmap?',
  '/internship-check': 'Am I ready for internships in my target career, and what are my top 3 blockers?',
  '/mock-interview': 'Run a 3-question mock technical interview tailored to my target career and current skills.',
  '/resume-audit': 'Audit my Professional Identity headline, projects, and skill keywords for recruiter readiness.',
};

export const AgentPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const {
    state,
    selectedCareer,
    readiness,
    agentContext,
    appendChatMessages,
    clearChatHistory,
  } = useStudent();

  const [loading, setLoading] = useState(false);
  const [thoughtSteps, setThoughtSteps] = useState<string[]>([]);
  const [lastThoughtSecs, setLastThoughtSecs] = useState<number | null>(null);
  const [lastThoughtSteps, setLastThoughtSteps] = useState<string[]>([]);
  const [health, setHealth] = useState<BackendHealth | null>(null);
  const [statusNotice, setStatusNotice] = useState('');
  const endRef = useRef<HTMLDivElement>(null);
  const autoSentPromptRef = useRef<string | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    fetchBackendHealth().then((h) => setHealth(h));
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [state.chatMessages, loading]);

  const sendMessage = async (
    textToSend: string,
    options?: { effort?: string; modelKey?: string }
  ) => {
    const rawTrimmed = textToSend.trim();
    const expanded = COMMAND_EXPANSIONS[rawTrimmed] ?? rawTrimmed;
    if (!expanded || loading) return;

    setStatusNotice('');
    const userMsg = {
      id: `msg-user-${Date.now()}`,
      role: 'user' as const,
      content: expanded,
      timestamp: new Date().toISOString(),
    };

    const skillCount = readiness.possessedSkills.length;
    const projectCount = state.userProjects.length;
    const initialSteps = [
      `Reading ${selectedCareer.title} target & ${skillCount} verified ${skillCount === 1 ? 'skill' : 'skills'}`,
      'Checking roadmap phase progress & skill gaps',
    ];
    const startedAt = performance.now();
    setThoughtSteps(initialSteps);
    setLastThoughtSteps(initialSteps);
    setLastThoughtSecs(null);
    appendChatMessages([userMsg]);
    setLoading(true);

    const stepTimer1 = window.setTimeout(() => {
      const next = [
        ...initialSteps,
        `Evaluating ${projectCount} portfolio ${projectCount === 1 ? 'build' : 'builds'} & formulating ${options?.effort || 'Balanced'} guidance`,
      ];
      setThoughtSteps(next);
      setLastThoughtSteps(next);
    }, 550);

    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    try {
      const historyPayload = [...state.chatMessages, userMsg].slice(-8).map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const res = await sendAgentChat({
        message: expanded,
        history: historyPayload,
        studentContext: {
          ...agentContext,
          responseDepth: options?.effort || 'Balanced',
          requestedModel: options?.modelKey || 'gemini-auto',
        },
        signal: controller.signal,
      });

      if (res.fallbackReason) {
        setStatusNotice(res.fallbackReason);
      }

      appendChatMessages([
        {
          id: `msg-ai-${Date.now()}`,
          role: 'assistant',
          content: res.reply,
          timestamp: new Date().toISOString(),
          mode: res.mode,
          model: res.model,
          suggestedFollowUps: res.suggestedFollowUps,
        },
      ]);
    } catch (err) {
      if (controller.signal.aborted) {
        setStatusNotice('Generation stopped.');
        return;
      }
      const offlineMsg = [
        `The backend API server is currently unreachable (${err instanceof Error ? err.message : 'connection error'}), so here is an offline contextual summary from your local CareerOS profile:`,
        '',
        `- **Target Career:** ${selectedCareer.title} (${readiness.overallScore}% readiness)`,
        `- **Your Skills:** ${readiness.possessedSkills.join(', ') || 'None listed yet'}`,
        `- **Missing Skills:** ${readiness.missingSkills.slice(0, 4).join(', ') || 'None — core skills met!'}`,
        `- **Recommended Next Step:** Start the backend server (\`npm run dev:backend\`) for Gemini / backend responses, or check **Your Next Best Move** on the Dashboard.`,
      ].join('\n');

      setStatusNotice('Backend server offline — displaying local client-side fallback.');
      appendChatMessages([
        {
          id: `msg-ai-${Date.now()}`,
          role: 'assistant',
          content: offlineMsg,
          timestamp: new Date().toISOString(),
          mode: 'fallback',
          model: 'client-offline-fallback',
        },
      ]);
    } finally {
      window.clearTimeout(stepTimer1);
      if (!controller.signal.aborted) {
        setLastThoughtSecs(Math.max(0.1, Number(((performance.now() - startedAt) / 1000).toFixed(1))));
      }
      if (abortControllerRef.current === controller) {
        abortControllerRef.current = null;
      }
      setLoading(false);
    }
  };

  const sendMessageRef = useRef(sendMessage);
  useEffect(() => {
    sendMessageRef.current = sendMessage;
  });

  useEffect(() => {
    const promptParam = searchParams.get('prompt');
    if (promptParam && autoSentPromptRef.current !== promptParam) {
      autoSentPromptRef.current = promptParam;
      setSearchParams({}, { replace: true });
      void sendMessageRef.current(promptParam);
    }
  }, [searchParams, setSearchParams]);

  return (
    <div className="grid gap-6 lg:grid-cols-4">
      {/* Left Context Panel */}
      <div className="space-y-4 lg:col-span-1">
        <Card>
          <div className="flex items-center gap-2">
            <Bot className="h-5 w-5 text-blue-400" />
            <div>
              <h2 className="text-sm font-bold text-white">Live Student Context</h2>
              <p className="text-[11px] text-slate-400">Synced across all 8 modules</p>
            </div>
          </div>

          <div className="mt-4 space-y-2.5 text-xs">
            <div className="flex justify-between">
              <span className="text-slate-400">Student</span>
              <span className="font-medium text-white">{state.profile.name || 'Guest'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Target</span>
              <span className="font-medium text-blue-300">
                {state.profile.selectedCareerId ? selectedCareer.title : 'Unselected'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Readiness</span>
              <span className="font-mono font-semibold text-emerald-400">
                {readiness.overallScore}%
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Projects</span>
              <span className="text-slate-200">{state.userProjects.length} in portfolio</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Completed Courses</span>
              <span className="text-slate-200">{state.completedResourceIds.length}</span>
            </div>
          </div>

          <div className="mt-4 border-t border-slate-800 pt-3">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              AI Engine Status
            </div>
            <div className="mt-1.5">
              {health ? (
                <Badge variant={health.geminiConfigured ? 'emerald' : 'violet'}>
                  {health.geminiConfigured
                    ? `Gemini Active (${health.model})`
                    : 'Rule-Based Fallback Ready'}
                </Badge>
              ) : (
                <Badge variant="amber">Checking / Offline</Badge>
              )}
            </div>
          </div>
        </Card>

        <Card>
          <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Suggested Prompts
          </div>
          <AnimatedList
            items={SUGGESTED_PROMPTS.map(
              (prompt): AnimatedListItemObject => ({
                id: prompt,
                icon: <HugeiconsIcon icon={SparklesIcon} size={15} strokeWidth={1.8} />,
                title: prompt,
              })
            )}
            width="100%"
            maxHeight={330}
            frame={false}
            animation="slide"
            accentColor="#3b82f6"
            gap={6}
            onItemSelect={(item) => {
              if (loading) return;
              const promptText = typeof item === 'string' ? item : item.title;
              void sendMessage(promptText);
            }}
          />
        </Card>
      </div>

      {/* Main Chat Panel */}
      <Card className="flex h-[72vh] min-h-[520px] flex-col justify-between p-0 overflow-hidden lg:col-span-3">
        {/* Chat Header */}
        <div className="flex items-center justify-between border-b border-slate-800/80 px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-violet-600 text-white">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">CareerOS AI Career Agent</h3>
              <p className="text-[11px] text-slate-400">
                Contextual guidance using your saved profile, roadmap, skills & projects
              </p>
            </div>
          </div>
          {state.chatMessages.length > 0 && (
            <button
              type="button"
              onClick={clearChatHistory}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-700 px-2.5 py-1 text-xs text-slate-400 hover:bg-slate-800 hover:text-white"
            >
              <Trash2 className="h-3.5 w-3.5" /> Clear
            </button>
          )}
        </div>

        {statusNotice && (
          <div className="border-b border-blue-500/20 bg-blue-500/10 px-5 py-2 text-[11px] text-blue-200">
            {statusNotice}
          </div>
        )}

        {/* Messages */}
        <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
          {state.chatMessages.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/15 text-blue-400 ring-1 ring-blue-500/30">
                <Bot className="h-6 w-6" />
              </div>
              <h4 className="mt-4 text-base font-semibold text-white">
                Ask Your Personal CareerOS Mentor
              </h4>
              <p className="mt-1.5 max-w-md text-xs leading-relaxed text-slate-400">
                Unlike a generic chatbot, I already see your{' '}
                <strong className="text-slate-200">{selectedCareer.title}</strong> goal,{' '}
                <strong className="text-slate-200">{readiness.possessedSkills.length}</strong>{' '}
                verified skills, and{' '}
                <strong className="text-slate-200">{state.userProjects.length}</strong> portfolio
                project(s). Pick a prompt or ask anything below.
              </p>
              <div className="mt-5 flex max-w-lg flex-wrap justify-center gap-2">
                {SUGGESTED_PROMPTS.slice(0, 4).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => void sendMessage(p)}
                    className="rounded-xl border border-blue-500/30 bg-blue-500/10 px-3 py-1.5 text-xs font-medium text-blue-200 hover:bg-blue-500/20"
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            state.chatMessages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.role === 'assistant' && (
                  <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-600/20 text-blue-400 ring-1 ring-blue-500/30">
                    <Bot className="h-4 w-4" />
                  </div>
                )}

                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                    msg.role === 'user'
                      ? 'bg-blue-600 text-sm text-white'
                      : 'border border-slate-800 bg-slate-900/80'
                  }`}
                >
                  {msg.role === 'user' ? (
                    <p>{msg.content}</p>
                  ) : (
                    <>
                      <div className="mb-2 flex items-center gap-2">
                        <Badge variant={msg.mode === 'gemini' ? 'emerald' : 'violet'}>
                          {msg.mode === 'gemini'
                            ? `Gemini (${msg.model || 'AI'})`
                            : 'Contextual Fallback'}
                        </Badge>
                      </div>
                      <FormattedText content={msg.content} />
                      {msg.suggestedFollowUps && msg.suggestedFollowUps.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-1.5 border-t border-slate-800/80 pt-2.5">
                          {msg.suggestedFollowUps.map((f) => (
                            <button
                              key={f}
                              type="button"
                              disabled={loading}
                              onClick={() => void sendMessage(f)}
                              className="rounded-lg border border-slate-700 bg-slate-800/70 px-2.5 py-1 text-[11px] text-slate-300 hover:border-blue-500/40 hover:text-white"
                            >
                              {f}
                            </button>
                          ))}
                        </div>
                      )}
                    </>
                  )}
                </div>

                {msg.role === 'user' && (
                  <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-800 text-slate-300">
                    <User className="h-4 w-4" />
                  </div>
                )}
              </div>
            ))
          )}

          {loading && (
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-600/20 text-blue-400 ring-1 ring-blue-500/30">
                <Bot className="h-4 w-4" />
              </div>
              <div className="max-w-[85%] overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/80 px-4 py-3">
                <ThoughtLine
                  working={loading}
                  steps={thoughtSteps}
                  label="Analyzing your CareerOS profile…"
                  doneLabel="Analyzed context in"
                  glyph="sparkle"
                  fontSize={13}
                  color="#e2e8f0"
                  glyphColor="#60a5fa"
                  collapseOnSettle
                  showTimer
                />
              </div>
            </div>
          )}
          {!loading && lastThoughtSecs !== null && state.chatMessages.length > 0 && (
            <div className="pl-10">
              <ThoughtLine
                working={false}
                elapsed={lastThoughtSecs}
                steps={lastThoughtSteps}
                doneLabel="Analyzed CareerOS context in"
                glyph="sparkle"
                fontSize={12}
                color="#94a3b8"
                glyphColor="#60a5fa"
                collapsible
                collapseOnSettle
                showTimer
              />
            </div>
          )}
          <div ref={endRef} />
        </div>

        {/* Contextual PromptBar */}
        <div className="border-t border-slate-800/80 bg-[#080d1a] p-3">
          <PromptBar
            placeholder="Ask about your roadmap, type @ to tag Profile/Projects, or / for career commands..."
            sources={AGENT_SOURCES}
            commands={AGENT_COMMANDS}
            models={AGENT_MODELS}
            defaultModel="gemini-auto"
            efforts={['Concise', 'Balanced', 'Deep Dive']}
            defaultEffort="Balanced"
            busy={loading}
            onSend={(text, meta) =>
              void sendMessage(text, { effort: meta.effort, modelKey: meta.model?.key })
            }
            onStop={() => abortControllerRef.current?.abort()}
            background="#0f172a"
            color="#f8fafc"
            menuBackground="#1e293b"
            sparkColor="#60a5fa"
            width="100%"
            radius={14}
            maxRows={4}
          />
        </div>
      </Card>
    </div>
  );
};
