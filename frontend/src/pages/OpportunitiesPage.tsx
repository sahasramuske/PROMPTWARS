import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  Calendar,
  ExternalLink,
  Info,
  Search,
  Trophy,
} from 'lucide-react';
import { DEMO_OPPORTUNITIES } from '../data/opportunitiesAndJobs';
import { useStudent } from '../context/StudentContext';
import { OpportunityCategory } from '../types/career';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { EmptyState } from '../components/ui/EmptyState';

const CATEGORIES: ('All' | OpportunityCategory)[] = [
  'All',
  'Hackathons',
  'Coding Competitions',
  'Technical Workshops',
  'Conferences',
  'Student Developer Programs',
  'Scholarships',
  'Innovation Challenges',
  'Open-Source Programs',
];

export const OpportunitiesPage: React.FC = () => {
  const { state, selectedCareer, toggleBookmarkOpportunity } = useStudent();

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<'All' | OpportunityCategory>('All');
  const [modeFilter, setModeFilter] = useState<'All' | 'Online' | 'Hybrid' | 'In-Person'>('All');
  const [savedOnly, setSavedOnly] = useState(false);

  const filtered = useMemo(() => {
    return DEMO_OPPORTUNITIES.filter((opp) => {
      if (savedOnly && !state.bookmarkedOpportunityIds.includes(opp.id)) return false;
      if (category !== 'All' && opp.category !== category) return false;
      if (modeFilter !== 'All' && opp.mode !== modeFilter) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        const hay = `${opp.title} ${opp.organizer} ${opp.description} ${opp.tags.join(' ')} ${opp.eligibility}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    }).sort((a, b) => {
      const aMatch = a.careerIds.includes(selectedCareer.id) ? 1 : 0;
      const bMatch = b.careerIds.includes(selectedCareer.id) ? 1 : 0;
      return bMatch - aMatch;
    });
  }, [savedOnly, state.bookmarkedOpportunityIds, category, modeFilter, search, selectedCareer.id]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <Badge variant="amber">Module 05 • Opportunities</Badge>
          <h2 className="mt-2 text-2xl font-bold text-white">
            Hackathons, Competitions & Developer Programs
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Discover events aligned with <span className="text-slate-200">{selectedCareer.title}</span>{' '}
            and bookmark targets for your calendar.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setSavedOnly((s) => !s)}
          className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold transition ${
            savedOnly
              ? 'border-blue-500 bg-blue-600/20 text-blue-200'
              : 'border-slate-700 bg-slate-900/70 text-slate-300 hover:text-white'
          }`}
        >
          <Bookmark className="h-3.5 w-3.5" />
          Bookmarked ({state.bookmarkedOpportunityIds.length})
        </button>
      </div>

      {/* Explicit Demo Data Disclosure */}
      <div className="flex items-start gap-3 rounded-2xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs text-amber-200">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
        <div>
          <strong>Sample / Demo Opportunity Directory:</strong> Entries marked &ldquo;Sample&rdquo;
          use demonstration timelines so no fake deadlines are invented. External directory links
          (Devpost, MLH, GSoC, GitHub Education, OWASP) open official portals where you can verify
          live schedules.
        </div>
      </div>

      {/* Filters */}
      <Card>
        <div className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="relative sm:col-span-2">
              <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search hackathons, tags, eligibility, or organizer..."
                className="w-full rounded-xl border border-slate-700 bg-slate-900/80 py-2 pl-9 pr-3 text-xs text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
              />
            </div>

            <select
              value={modeFilter}
              onChange={(e) => setModeFilter(e.target.value as typeof modeFilter)}
              className="rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-xs text-white focus:border-blue-500 focus:outline-none"
            >
              <option value="All">All Event Modes</option>
              <option value="Online">Online</option>
              <option value="Hybrid">Hybrid</option>
              <option value="In-Person">In-Person</option>
            </select>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-xl border px-3 py-1.5 text-xs font-medium transition ${
                  category === cat
                    ? 'border-blue-500 bg-blue-600/20 text-blue-200'
                    : 'border-slate-800 bg-slate-900/60 text-slate-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </Card>

      {/* Opportunity Grid */}
      {filtered.length === 0 ? (
        <EmptyState
          icon={Trophy}
          title="No Matching Opportunities"
          description="Adjust your category, mode, or bookmark filter to explore more opportunities."
          actionLabel="Reset Filters"
          onAction={() => {
            setSearch('');
            setCategory('All');
            setModeFilter('All');
            setSavedOnly(false);
          }}
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((opp) => {
            const bookmarked = state.bookmarkedOpportunityIds.includes(opp.id);
            const matchesCareer = opp.careerIds.includes(selectedCareer.id);

            return (
              <Card key={opp.id} hover className="flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge variant="amber">{opp.category}</Badge>
                    <div className="flex items-center gap-1.5">
                      <Badge variant="slate">{opp.mode}</Badge>
                      {opp.isDemo && <Badge variant="violet">Sample</Badge>}
                    </div>
                  </div>

                  <h3 className="mt-3 text-base font-bold text-white">{opp.title}</h3>
                  <div className="mt-1 text-xs font-medium text-blue-300">{opp.organizer}</div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">{opp.description}</p>

                  <div className="mt-3 space-y-1.5 rounded-xl border border-slate-800/90 bg-slate-900/60 p-3 text-xs">
                    <div>
                      <span className="text-slate-400">Eligibility: </span>
                      <span className="text-slate-200">{opp.eligibility}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-300">
                      <Calendar className="h-3.5 w-3.5 shrink-0 text-amber-400" />
                      <span>{opp.deadlineLabel}</span>
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1">
                    {matchesCareer && (
                      <Badge variant="blue">Relevant to {selectedCareer.title}</Badge>
                    )}
                    {opp.tags.map((tag) => (
                      <Badge key={tag} variant="slate">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-800/80 pt-3">
                  <button
                    type="button"
                    onClick={() => toggleBookmarkOpportunity(opp.id)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                      bookmarked
                        ? 'border-blue-500/40 bg-blue-500/15 text-blue-200'
                        : 'border-slate-700 bg-slate-900/70 text-slate-300 hover:text-white'
                    }`}
                  >
                    <Bookmark className="h-3.5 w-3.5" />
                    {bookmarked ? 'Bookmarked' : 'Bookmark'}
                  </button>

                  <a
                    href={opp.referenceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-blue-400 hover:text-blue-300"
                  >
                    Explore Portal <ExternalLink className="h-3 w-3" />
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
