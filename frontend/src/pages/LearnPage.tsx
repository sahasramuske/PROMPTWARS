import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  Search,
  Sparkles,
} from 'lucide-react';
import { CAREER_PATHS } from '../data/careers';
import { LEARNING_RESOURCES } from '../data/learningResources';
import { useStudent } from '../context/StudentContext';
import { hasMatchingSkill } from '../utils/skillMatching';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { EmptyState } from '../components/ui/EmptyState';
import { ProgressBar } from '../components/ui/ProgressBar';

export const LearnPage: React.FC = () => {
  const {
    state,
    selectedCareer,
    readiness,
    toggleSavedResource,
    toggleCompletedResource,
  } = useStudent();

  const [tab, setTab] = useState<'recommended' | 'all' | 'saved' | 'completed'>('recommended');
  const [search, setSearch] = useState('');
  const [careerFilter, setCareerFilter] = useState<string>('all');
  const [levelFilter, setLevelFilter] = useState<string>('all');
  const [costFilter, setCostFilter] = useState<string>('all');

  const filteredResources = useMemo(() => {
    return LEARNING_RESOURCES.filter((res) => {
      if (tab === 'saved' && !state.savedResourceIds.includes(res.id)) return false;
      if (tab === 'completed' && !state.completedResourceIds.includes(res.id)) return false;
      if (tab === 'recommended') {
        const matchesCareer =
          !state.profile.selectedCareerId ||
          res.careerIds.includes(state.profile.selectedCareerId);
        const matchesMissing = res.skills.some((s) =>
          readiness.missingSkills.some((ms) => hasMatchingSkill([s], ms))
        );
        if (!matchesCareer && !matchesMissing) return false;
      }

      if (careerFilter !== 'all' && !res.careerIds.includes(careerFilter)) return false;
      if (levelFilter !== 'all' && res.level !== levelFilter) return false;
      if (costFilter !== 'all' && res.cost !== costFilter) return false;

      if (search.trim()) {
        const q = search.toLowerCase();
        const hay = `${res.title} ${res.provider} ${res.description} ${res.skills.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [
    tab,
    state.savedResourceIds,
    state.completedResourceIds,
    state.profile.selectedCareerId,
    readiness.missingSkills,
    careerFilter,
    levelFilter,
    costFilter,
    search,
  ]);

  const completionPercent = Math.round(
    (state.completedResourceIds.length / LEARNING_RESOURCES.length) * 100
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <Badge variant="blue">Module 03 • Learn & Upskill</Badge>
          <h2 className="mt-2 text-2xl font-bold text-white">
            Curated Learning Paths & Verified Resources
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Official documentation, freeCodeCamp, Google Developers, Microsoft Learn, NVIDIA,
            Coursera, edX & Khan Academy — with Free vs Paid clearly marked.
          </p>
        </div>

        <div className="w-full sm:w-56">
          <ProgressBar
            value={completionPercent}
            label={`${state.completedResourceIds.length}/${LEARNING_RESOURCES.length} Completed`}
          />
        </div>
      </div>

      {/* Priority missing skills banner */}
      {readiness.missingSkills.length > 0 && (
        <Card className="border-blue-500/25">
          <div className="flex flex-wrap items-center gap-2">
            <Sparkles className="h-4 w-4 text-blue-400" />
            <span className="text-xs font-semibold text-white">
              Priority Skills Needed for {selectedCareer.title}:
            </span>
            {readiness.missingSkills.slice(0, 6).map((skill) => (
              <button
                key={skill}
                type="button"
                onClick={() => {
                  setTab('all');
                  setSearch(skill);
                }}
                className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-xs font-medium text-amber-300 transition hover:bg-amber-500/20"
              >
                {skill}
              </button>
            ))}
          </div>
        </Card>
      )}

      {/* Tabs & Filters */}
      <Card>
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex flex-wrap rounded-xl border border-slate-800 bg-slate-900/70 p-1">
              {[
                { id: 'recommended', label: 'Recommended For Me' },
                { id: 'all', label: `All (${LEARNING_RESOURCES.length})` },
                { id: 'saved', label: `Saved (${state.savedResourceIds.length})` },
                { id: 'completed', label: `Completed (${state.completedResourceIds.length})` },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id as typeof tab)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    tab === item.id ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search skill, course, or provider..."
                className="w-full rounded-xl border border-slate-700 bg-slate-900/80 py-2 pl-9 pr-3 text-xs text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
              />
            </div>

            <select
              value={careerFilter}
              onChange={(e) => setCareerFilter(e.target.value)}
              className="rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-xs text-white focus:border-blue-500 focus:outline-none"
            >
              <option value="all">All Career Paths</option>
              {CAREER_PATHS.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title}
                </option>
              ))}
            </select>

            <select
              value={levelFilter}
              onChange={(e) => setLevelFilter(e.target.value)}
              className="rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-xs text-white focus:border-blue-500 focus:outline-none"
            >
              <option value="all">All Difficulty Levels</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>

            <select
              value={costFilter}
              onChange={(e) => setCostFilter(e.target.value)}
              className="rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-xs text-white focus:border-blue-500 focus:outline-none"
            >
              <option value="all">Free & Paid</option>
              <option value="Free">Free Only</option>
              <option value="Paid / Free Audit">Paid / Free Audit</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Resource Cards */}
      {filteredResources.length === 0 ? (
        <EmptyState
          icon={BookOpen}
          title="No Matching Resources Found"
          description="Try clearing your search or switching to All Resources."
          actionLabel="Show All Resources"
          onAction={() => {
            setTab('all');
            setSearch('');
            setCareerFilter('all');
            setLevelFilter('all');
            setCostFilter('all');
          }}
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredResources.map((res) => {
            const isSaved = state.savedResourceIds.includes(res.id);
            const isCompleted = state.completedResourceIds.includes(res.id);
            const addressesGap = res.skills.some((s) =>
              readiness.missingSkills.some((ms) => hasMatchingSkill([s], ms))
            );

            return (
              <Card
                key={res.id}
                hover
                className={`flex flex-col justify-between ${
                  isCompleted ? 'border-emerald-500/35' : ''
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge variant={res.cost === 'Free' ? 'emerald' : 'amber'}>{res.cost}</Badge>
                    <div className="flex items-center gap-1.5">
                      <Badge variant="slate">{res.level}</Badge>
                      <Badge variant="default">{res.type}</Badge>
                    </div>
                  </div>

                  <h3 className="mt-3 text-base font-bold text-white">{res.title}</h3>
                  <div className="mt-1 text-xs font-medium text-blue-300">
                    {res.provider} • {res.duration}
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">{res.description}</p>

                  <div className="mt-3 flex flex-wrap gap-1">
                    {addressesGap && <Badge variant="violet">Closes Skill Gap</Badge>}
                    {res.skills.map((s) => (
                      <Badge key={s} variant="slate">
                        {s}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 pt-3">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleSavedResource(res.id)}
                      className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition ${
                        isSaved
                          ? 'border-blue-500/40 bg-blue-500/15 text-blue-300'
                          : 'border-slate-700 bg-slate-900/70 text-slate-300 hover:text-white'
                      }`}
                    >
                      <Bookmark className="h-3.5 w-3.5" />
                      {isSaved ? 'Saved' : 'Save'}
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleCompletedResource(res.id)}
                      className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition ${
                        isCompleted
                          ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
                          : 'border-slate-700 bg-slate-900/70 text-slate-300 hover:text-white'
                      }`}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {isCompleted ? 'Completed' : 'Mark Done'}
                    </button>
                  </div>

                  <a
                    href={res.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-blue-400 hover:text-blue-300"
                  >
                    Open <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
};
