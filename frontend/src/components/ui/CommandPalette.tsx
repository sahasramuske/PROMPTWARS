import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Bot,
  Briefcase,
  Compass,
  FolderGit2,
  LayoutDashboard,
  Map as MapIcon,
  RotateCcw,
  Search,
  Sparkles,
  Trophy,
  UserCheck,
  X,
} from 'lucide-react';
import { useStudent } from '../../context/StudentContext';
import { useToast } from '../../context/ToastContext';

interface CommandItem {
  id: string;
  label: string;
  group: 'Navigation' | 'AI Agent' | 'Workspace';
  keywords: string;
  icon: React.ComponentType<{ className?: string }>;
  run: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ open, onClose }) => {
  if (!open) return null;
  return <CommandPaletteDialog onClose={onClose} />;
};

const CommandPaletteDialog: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const navigate = useNavigate();
  const { loadDemoProfile, resetAllData, logStudySession } = useStudent();
  const { showToast } = useToast();
  const [query, setQuery] = useState('');

  const commands = useMemo<CommandItem[]>(
    () => [
      {
        id: 'nav-dashboard',
        label: 'Go to Dashboard Overview',
        group: 'Navigation',
        keywords: 'home overview readiness next best move',
        icon: LayoutDashboard,
        run: () => navigate('/dashboard'),
      },
      {
        id: 'nav-discover',
        label: 'Module 01: Career Discovery Assessment',
        group: 'Navigation',
        keywords: 'discover quiz career match skills',
        icon: Compass,
        run: () => navigate('/discover'),
      },
      {
        id: 'nav-roadmap',
        label: 'Module 02: Personalized Career Roadmap',
        group: 'Navigation',
        keywords: 'roadmap weekly monthly schedule goals',
        icon: MapIcon,
        run: () => navigate('/roadmap'),
      },
      {
        id: 'nav-learn',
        label: 'Module 03: Learn & Upskill Resources',
        group: 'Navigation',
        keywords: 'courses docs free tutorials learn',
        icon: BookOpen,
        run: () => navigate('/learn'),
      },
      {
        id: 'nav-projects',
        label: 'Module 04: Build & Showcase Portfolio',
        group: 'Navigation',
        keywords: 'projects github kanban portfolio build',
        icon: FolderGit2,
        run: () => navigate('/projects'),
      },
      {
        id: 'nav-opportunities',
        label: 'Module 05: Hackathons & Opportunities',
        group: 'Navigation',
        keywords: 'hackathons competitions scholarships open source',
        icon: Trophy,
        run: () => navigate('/opportunities'),
      },
      {
        id: 'nav-identity',
        label: 'Module 06: Professional Identity & Resume',
        group: 'Navigation',
        keywords: 'resume cv linkedin profile ats',
        icon: UserCheck,
        run: () => navigate('/identity'),
      },
      {
        id: 'nav-jobs',
        label: 'Module 07: Internships & Jobs Matching',
        group: 'Navigation',
        keywords: 'jobs internships compatibility score',
        icon: Briefcase,
        run: () => navigate('/jobs'),
      },
      {
        id: 'ai-next',
        label: 'Ask AI Agent: What should I learn next?',
        group: 'AI Agent',
        keywords: 'agent ai mentor learn next',
        icon: Bot,
        run: () => navigate('/agent?prompt=' + encodeURIComponent('What should I learn next?')),
      },
      {
        id: 'ai-interview',
        label: 'Ask AI Agent: Run a 3-question mock interview',
        group: 'AI Agent',
        keywords: 'interview practice mock questions',
        icon: Bot,
        run: () =>
          navigate(
            '/agent?prompt=' +
              encodeURIComponent(
                'Run a quick 3-question mock technical interview tailored to my target career and current skills.'
              )
          ),
      },
      {
        id: 'ws-study',
        label: 'Log Today’s Study Session (+1 hr streak)',
        group: 'Workspace',
        keywords: 'streak log study session momentum',
        icon: Sparkles,
        run: () => {
          logStudySession(1);
          showToast('Study session logged! +1 hr added to your momentum.');
        },
      },
      {
        id: 'ws-demo',
        label: 'Load Demo Student Profile (Aarav Sharma)',
        group: 'Workspace',
        keywords: 'demo sample student load aarav',
        icon: Sparkles,
        run: () => {
          loadDemoProfile();
          navigate('/dashboard');
          showToast('Loaded Demo Student (Aarav Sharma)', 'info');
        },
      },
      {
        id: 'ws-reset',
        label: 'Reset Workspace Data',
        group: 'Workspace',
        keywords: 'clear reset data empty',
        icon: RotateCcw,
        run: () => {
          resetAllData();
          showToast('Workspace reset to a clean slate.', 'info');
        },
      },
    ],
    [navigate, loadDemoProfile, resetAllData, logStudySession, showToast]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) => c.label.toLowerCase().includes(q) || c.keywords.toLowerCase().includes(q)
    );
  }, [commands, query]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="CareerOS Command Palette"
      className="no-print fixed inset-0 z-50 flex items-start justify-center bg-black/75 p-4 pt-20 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="animate-scale-in w-full max-w-xl overflow-hidden rounded-2xl border border-slate-700/90 bg-[#0b1222] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-slate-800 px-4 py-3">
          <Search className="h-4 w-4 text-slate-400" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a module, ask AI Agent, or run a workspace action..."
            className="flex-1 bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="px-4 py-8 text-center text-xs text-slate-500">
              No matching commands found.
            </div>
          ) : (
            filtered.map((cmd) => {
              const Icon = cmd.icon;
              return (
                <button
                  key={cmd.id}
                  type="button"
                  onClick={() => {
                    cmd.run();
                    onClose();
                  }}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition hover:bg-blue-600/15"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-blue-400">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-slate-100">{cmd.label}</div>
                      <div className="text-[10px] uppercase tracking-wider text-slate-500">
                        {cmd.group}
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 text-slate-500" />
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-slate-800 bg-slate-950/60 px-4 py-2 text-[11px] text-slate-500">
          <span>CareerOS Command Palette</span>
          <span className="font-mono">ESC to close</span>
        </div>
      </div>
    </div>
  );
};
