import React from 'react';
import { ArrowRight, Target } from 'lucide-react';
import { CAREER_PATHS } from '../../data/careers';
import { CareerMatchResult, StudentProfile } from '../../types/career';
import { Badge } from '../ui/Badge';
import { Card } from '../ui/Card';

interface CareerMatchGridProps {
  profile: StudentProfile;
  liveMatches: CareerMatchResult[];
  explorerFilter: 'recommended' | 'all';
  onFilterChange: (filter: 'recommended' | 'all') => void;
  onRetakeAssessment: () => void;
  onSelectCareer: (careerId: string) => void;
}

/**
 * Displays ranked Career Discovery match results, possessed vs. missing skills, and soft-skill fit.
 */
export const CareerMatchGrid: React.FC<CareerMatchGridProps> = ({
  profile,
  liveMatches,
  explorerFilter,
  onFilterChange,
  onRetakeAssessment,
  onSelectCareer,
}) => {
  const displayedMatches =
    explorerFilter === 'recommended' ? liveMatches.slice(0, 4) : liveMatches;

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <Badge variant="blue">Module 01 • Discover</Badge>
            <Badge variant="emerald">Assessment Complete</Badge>
          </div>
          <h2 className="mt-2 text-2xl font-bold text-white">
            Career Discovery &amp; Path Explorer
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Matched for <span className="text-slate-200">{profile.name || 'you'}</span> (
            {profile.degree} in {profile.branch}) • Work style:{' '}
            <span className="text-slate-200">{profile.preferredWorkStyle}</span>
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={onRetakeAssessment}
            className="rounded-xl border border-slate-700 bg-slate-900/80 px-4 py-2 text-xs font-semibold text-slate-200 transition hover:bg-slate-800"
          >
            Retake / Edit Assessment
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div role="tablist" aria-label="Career results view" className="inline-flex rounded-xl border border-slate-800 bg-slate-900/70 p-1">
          <button
            type="button"
            role="tab"
            aria-selected={explorerFilter === 'recommended'}
            onClick={() => onFilterChange('recommended')}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
              explorerFilter === 'recommended'
                ? 'bg-blue-600 text-white'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Top Recommended Matches (4)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={explorerFilter === 'all'}
            onClick={() => onFilterChange('all')}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
              explorerFilter === 'all'
                ? 'bg-blue-600 text-white'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Explore All {CAREER_PATHS.length} Career Paths
          </button>
        </div>
        <span className="text-xs text-slate-400">
          Click &ldquo;Select &amp; Build Roadmap&rdquo; on any path to align all CareerOS modules.
        </span>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {displayedMatches.map((match, index) => {
          const isSelected = profile.selectedCareerId === match.career.id;
          return (
            <Card
              key={match.career.id}
              hover
              className={`flex flex-col justify-between ${
                isSelected ? 'border-blue-500/50 ring-1 ring-blue-500/25' : ''
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      {index === 0 && explorerFilter === 'recommended' && (
                        <Badge variant="violet">Top Match</Badge>
                      )}
                      {isSelected && (
                        <Badge variant="blue">
                          <Target className="h-3 w-3" aria-hidden="true" /> Active Goal
                        </Badge>
                      )}
                      <span className="text-xs text-slate-400">{match.career.category}</span>
                    </div>
                    <h3 className="mt-2 text-lg font-bold text-white">{match.career.title}</h3>
                  </div>
                  <div className="shrink-0 rounded-xl border border-blue-500/30 bg-blue-500/10 px-3 py-1.5 text-center">
                    <div className="font-mono text-base font-bold text-blue-300">
                      {match.matchScore}%
                    </div>
                    <div className="text-[10px] uppercase tracking-wider text-slate-400">
                      Match
                    </div>
                  </div>
                </div>

                <p className="mt-2 text-sm text-slate-300">{match.career.description}</p>

                <div className="mt-3 rounded-xl border border-slate-800/90 bg-slate-900/60 p-3">
                  <div className="text-xs font-semibold text-blue-300">Why it matches you</div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">{match.whyMatches}</p>
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div>
                    <div className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
                      You Already Have ({match.possessedSkills.length})
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {match.possessedSkills.length > 0 ? (
                        match.possessedSkills.map((s) => (
                          <Badge key={s} variant="emerald">
                            {s}
                          </Badge>
                        ))
                      ) : (
                        <span className="text-xs text-slate-500">Starting fresh here</span>
                      )}
                    </div>
                  </div>
                  <div>
                    <div className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-400">
                      Needs Improvement ({match.missingSkills.length})
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {match.missingSkills.length > 0 ? (
                        match.missingSkills.map((s) => (
                          <Badge key={s} variant="amber">
                            {s}
                          </Badge>
                        ))
                      ) : (
                        <span className="text-xs text-emerald-400">Core skills met!</span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="mt-4 space-y-2 border-t border-slate-800/80 pt-3">
                  <div>
                    <span className="text-xs font-semibold text-slate-300">Required Soft Skills: </span>
                    <span className="text-xs text-slate-400">
                      {match.career.requiredSoftSkills.join(' • ')}
                    </span>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-300">
                      Expected Responsibilities:
                    </div>
                    <ul className="mt-1 space-y-1 text-xs text-slate-400">
                      {match.career.responsibilities.slice(0, 3).map((r) => (
                        <li key={r} className="flex items-start gap-1.5">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-blue-400" />
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => onSelectCareer(match.career.id)}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-500"
                >
                  {isSelected ? 'Open Personalized Roadmap' : 'Select & Build Roadmap'}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};
