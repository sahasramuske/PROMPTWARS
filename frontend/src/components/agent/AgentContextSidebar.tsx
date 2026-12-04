import React from 'react';
import { Bot } from 'lucide-react';
import { HugeiconsIcon } from '@hugeicons/react';
import { SparklesIcon } from '@hugeicons/core-free-icons';
import AnimatedList, { AnimatedListItemObject } from '../reactbits/AnimatedList';
import { BackendHealth } from '../../services/apiService';
import { Badge } from '../ui/Badge';
import { Card } from '../ui/Card';

interface AgentContextSidebarProps {
  studentName: string;
  selectedCareerTitle: string;
  hasSelectedCareer: boolean;
  readinessScore: number;
  projectCount: number;
  completedCoursesCount: number;
  health: BackendHealth | null;
  suggestedPrompts: string[];
  loading: boolean;
  onSelectPrompt: (prompt: string) => void;
}

/**
 * Left context sidebar for Module 08 displaying synced student metrics and quick prompt suggestions.
 */
export const AgentContextSidebar: React.FC<AgentContextSidebarProps> = ({
  studentName,
  selectedCareerTitle,
  hasSelectedCareer,
  readinessScore,
  projectCount,
  completedCoursesCount,
  health,
  suggestedPrompts,
  loading,
  onSelectPrompt,
}) => {
  return (
    <div className="space-y-4 lg:col-span-1">
      <Card>
        <div className="flex items-center gap-2">
          <Bot className="h-5 w-5 text-blue-400" aria-hidden="true" />
          <div>
            <h2 className="text-sm font-bold text-white">Live Student Context</h2>
            <p className="text-[11px] text-slate-400">Synced across all 8 modules</p>
          </div>
        </div>

        <div className="mt-4 space-y-2.5 text-xs">
          <div className="flex justify-between">
            <span className="text-slate-400">Student</span>
            <span className="font-medium text-white">{studentName || 'Guest'}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Target</span>
            <span className="font-medium text-blue-300">
              {hasSelectedCareer ? selectedCareerTitle : 'Unselected'}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Readiness</span>
            <span className="font-mono font-semibold text-emerald-400">{readinessScore}%</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Projects</span>
            <span className="text-slate-200">{projectCount} in portfolio</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Completed Courses</span>
            <span className="text-slate-200">{completedCoursesCount}</span>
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
          items={suggestedPrompts.map(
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
            onSelectPrompt(promptText);
          }}
        />
      </Card>
    </div>
  );
};
