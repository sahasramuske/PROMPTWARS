import React from 'react';
import { Award, CheckCircle2, FileCheck2, Sparkles } from 'lucide-react';
import { CareerPath, IdentitySuggestions } from '../../types/career';
import { Badge } from '../ui/Badge';
import { Card } from '../ui/Card';
import { ProgressBar } from '../ui/ProgressBar';

interface AiIdentityPanelProps {
  selectedCareer: CareerPath;
  atsReport: {
    covered: string[];
    missing: string[];
    score: number;
  };
  aiLoading: boolean;
  aiError: string;
  aiMode: 'gemini' | 'fallback' | null;
  suggestions: IdentitySuggestions | null;
  onGenerate: () => void;
  onApplyHeadline: (headline: string) => void;
  onApplySummary: (summary: string) => void;
}

/**
 * Right-hand panel for ATS keyword coverage checks and grounded AI Identity optimization.
 */
export const AiIdentityPanel: React.FC<AiIdentityPanelProps> = ({
  selectedCareer,
  atsReport,
  aiLoading,
  aiError,
  aiMode,
  suggestions,
  onGenerate,
  onApplyHeadline,
  onApplySummary,
}) => {
  return (
    <div className="space-y-5">
      <Card className="border-emerald-500/20">
        <div className="flex items-center gap-2">
          <FileCheck2 className="h-5 w-5 text-emerald-400" aria-hidden="true" />
          <div>
            <h3 className="text-sm font-bold text-white">Target-Role ATS Check</h3>
            <p className="text-[11px] text-slate-400">
              Against {selectedCareer.title} keywords
            </p>
          </div>
        </div>

        <div className="mt-3">
          <ProgressBar
            value={atsReport.score}
            label={`${atsReport.covered.length} of ${selectedCareer.requiredTechnicalSkills.length} keywords present`}
            colorClass="from-emerald-500 to-blue-500"
          />
        </div>

        <div className="mt-3 flex flex-wrap gap-1">
          {atsReport.covered.map((k) => (
            <Badge key={k} variant="emerald">
              <CheckCircle2 className="h-3 w-3" aria-hidden="true" /> {k}
            </Badge>
          ))}
          {atsReport.missing.slice(0, 4).map((k) => (
            <Badge key={k} variant="amber">
              Missing: {k}
            </Badge>
          ))}
        </div>
      </Card>

      <Card className="h-fit border-violet-500/25">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-violet-400" aria-hidden="true" />
          <div>
            <h3 className="text-base font-bold text-white">AI Identity Optimizer</h3>
            <p className="text-xs text-slate-400">
              Drafts headlines &amp; summaries from your real CareerOS data
            </p>
          </div>
        </div>

        <button
          type="button"
          disabled={aiLoading}
          onClick={onGenerate}
          className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:from-blue-500 hover:to-violet-500 disabled:opacity-50"
        >
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          {aiLoading ? 'Generating Suggestions...' : 'Generate AI Suggestions'}
        </button>

        {aiMode && (
          <div className="mt-3">
            <Badge variant={aiMode === 'gemini' ? 'emerald' : 'violet'}>
              {aiMode === 'gemini' ? 'Gemini AI Mode' : 'Rule-Based Fallback Mode'}
            </Badge>
          </div>
        )}

        {aiError && (
          <p role="alert" className="mt-2 rounded-lg border border-amber-500/30 bg-amber-500/10 p-2 text-[11px] text-amber-200">
            {aiError}
          </p>
        )}

        {suggestions ? (
          <div className="mt-4 space-y-4 text-xs">
            <div>
              <div className="font-semibold text-blue-300">LinkedIn Headline Ideas</div>
              <div className="mt-1.5 space-y-1.5">
                {suggestions.headlines.map((hl) => (
                  <div
                    key={hl}
                    className="rounded-xl border border-slate-800 bg-slate-900/70 p-2.5"
                  >
                    <p className="text-slate-200">{hl}</p>
                    <button
                      type="button"
                      onClick={() => onApplyHeadline(hl)}
                      className="mt-1.5 text-[11px] font-semibold text-blue-400 hover:text-blue-300"
                    >
                      Apply Headline
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="font-semibold text-blue-300">Professional Summary</div>
              <div className="mt-1.5 rounded-xl border border-slate-800 bg-slate-900/70 p-2.5">
                <p className="leading-relaxed text-slate-200">
                  {suggestions.professionalSummary}
                </p>
                <button
                  type="button"
                  onClick={() => onApplySummary(suggestions.professionalSummary)}
                  className="mt-1.5 text-[11px] font-semibold text-blue-400 hover:text-blue-300"
                >
                  Apply to About / Resume
                </button>
              </div>
            </div>

            <div>
              <div className="font-semibold text-blue-300">Skills Presentation</div>
              <p className="mt-1 text-slate-300">{suggestions.skillsPresentation}</p>
            </div>

            <div>
              <div className="font-semibold text-blue-300">Resume Content Tips</div>
              <ul className="mt-1 space-y-1 text-slate-400">
                {suggestions.resumeTips.map((tip) => (
                  <li key={tip} className="flex items-start gap-1.5">
                    <Award className="mt-0.5 h-3 w-3 shrink-0 text-violet-400" aria-hidden="true" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : (
          <p className="mt-4 text-xs leading-relaxed text-slate-400">
            Click &ldquo;Generate AI Suggestions&rdquo; to craft tailored LinkedIn headlines,
            an About summary, and resume tips grounded strictly in your saved skills and projects.
          </p>
        )}
      </Card>
    </div>
  );
};
