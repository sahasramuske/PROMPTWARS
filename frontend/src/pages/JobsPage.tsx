import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Bookmark,
  Bot,
  Briefcase,
  CheckCircle2,
  Info,
  MapPin,
  Search,
  Sparkles,
} from 'lucide-react';
import { DEMO_JOBS } from '../data/opportunitiesAndJobs';
import { useStudent } from '../context/StudentContext';
import { computeJobCompatibility } from '../services/intelligenceEngine';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { EmptyState } from '../components/ui/EmptyState';
import { ProgressBar } from '../components/ui/ProgressBar';

export const JobsPage: React.FC = () => {
  const { state, toggleBookmarkJob } = useStudent();

  const [search, setSearch] = useState('');
  const [roleType, setRoleType] = useState<'All' | 'Internship' | 'Entry-Level' | 'Graduate Opportunity'>('All');
  const [workMode, setWorkMode] = useState<'All' | 'Remote' | 'Hybrid' | 'On-site'>('All');
  const [savedOnly, setSavedOnly] = useState(false);

  const rankedJobs = useMemo(() => {
    return DEMO_JOBS.map((job) => ({
      job,
      compatibility: computeJobCompatibility(state, job),
    }))
      .filter(({ job }) => {
        if (savedOnly && !state.bookmarkedJobIds.includes(job.id)) return false;
        if (roleType !== 'All' && job.type !== roleType) return false;
        if (workMode !== 'All' && job.workMode !== workMode) return false;
        if (search.trim()) {
          const q = search.toLowerCase();
          const hay = `${job.title} ${job.company} ${job.description} ${job.requiredSkills.join(' ')} ${job.location}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => b.compatibility.score - a.compatibility.score);
  }, [state, savedOnly, roleType, workMode, search]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <Badge variant="violet">Module 07 • Internships & Jobs</Badge>
          <h2 className="mt-2 text-2xl font-bold text-white">
            Explainable Role Matching & Compatibility
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Every compatibility score is calculated transparently from your actual CareerOS
            skills, completed courses, and portfolio projects.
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
          Saved Roles ({state.bookmarkedJobIds.length})
        </button>
      </div>

      {/* Demo Data Notice */}
      <div className="flex items-start gap-3 rounded-2xl border border-blue-500/30 bg-blue-500/10 px-4 py-3 text-xs text-blue-200">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-300" />
        <div>
          <strong>Sample Demonstration Listings:</strong> All roles below are clearly labeled
          sample listings created to demonstrate CareerOS’s explainable compatibility scoring. No
          real company openings or guaranteed selection are claimed.
        </div>
      </div>

      {/* Filters */}
      <Card>
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search role, skill, or location..."
              className="w-full rounded-xl border border-slate-700 bg-slate-900/80 py-2 pl-9 pr-3 text-xs text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
            />
          </div>

          <select
            value={roleType}
            onChange={(e) => setRoleType(e.target.value as typeof roleType)}
            className="rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-xs text-white focus:border-blue-500 focus:outline-none"
          >
            <option value="All">All Opportunity Types</option>
            <option value="Internship">Internship</option>
            <option value="Entry-Level">Entry-Level</option>
            <option value="Graduate Opportunity">Graduate Opportunity</option>
          </select>

          <select
            value={workMode}
            onChange={(e) => setWorkMode(e.target.value as typeof workMode)}
            className="rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-xs text-white focus:border-blue-500 focus:outline-none"
          >
            <option value="All">All Work Modes</option>
            <option value="Remote">Remote</option>
            <option value="Hybrid">Hybrid</option>
            <option value="On-site">On-site</option>
          </select>
        </div>
      </Card>

      {rankedJobs.length === 0 ? (
        <EmptyState
          icon={Briefcase}
          title="No Roles Match Your Current Filters"
          description="Clear filters to inspect all sample internships and graduate roles."
          actionLabel="Show All Roles"
          onAction={() => {
            setSearch('');
            setRoleType('All');
            setWorkMode('All');
            setSavedOnly(false);
          }}
        />
      ) : (
        <div className="space-y-4">
          {rankedJobs.map(({ job, compatibility }) => {
            const bookmarked = state.bookmarkedJobIds.includes(job.id);
            const scoreColor =
              compatibility.score >= 70
                ? 'from-emerald-500 to-blue-500'
                : compatibility.score >= 45
                  ? 'from-blue-500 to-violet-500'
                  : 'from-amber-500 to-rose-500';

            return (
              <Card key={job.id} hover>
                <div className="grid gap-5 lg:grid-cols-3">
                  {/* Left: Role overview */}
                  <div className="lg:col-span-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="blue">{job.type}</Badge>
                      <Badge variant="slate">{job.workMode}</Badge>
                      {job.isDemo && <Badge variant="violet">Demo Listing</Badge>}
                    </div>

                    <h3 className="mt-2.5 text-lg font-bold text-white">{job.title}</h3>
                    <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-slate-400">
                      <span className="font-medium text-slate-200">{job.company}</span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" /> {job.location}
                      </span>
                    </div>

                    <p className="mt-3 text-sm text-slate-300">{job.description}</p>
                    <div className="mt-2 text-xs text-slate-400">
                      <strong className="text-slate-300">Eligibility:</strong> {job.eligibility}
                    </div>

                    {/* Explainable Skill Breakdown */}
                    <div className="mt-4 grid gap-3 rounded-xl border border-slate-800/90 bg-slate-900/60 p-3.5 sm:grid-cols-2">
                      <div>
                        <div className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
                          Matching Skills ({compatibility.matchingSkills.length})
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {compatibility.matchingSkills.length > 0 ? (
                            compatibility.matchingSkills.map((s) => (
                              <Badge key={s} variant="emerald">
                                {s}
                              </Badge>
                            ))
                          ) : (
                            <span className="text-xs text-slate-500">None matched yet</span>
                          )}
                        </div>
                      </div>
                      <div>
                        <div className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-400">
                          Missing Skills ({compatibility.missingSkills.length})
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {compatibility.missingSkills.length > 0 ? (
                            compatibility.missingSkills.map((s) => (
                              <Badge key={s} variant="amber">
                                {s}
                              </Badge>
                            ))
                          ) : (
                            <span className="inline-flex items-center gap-1 text-xs text-emerald-400">
                              <CheckCircle2 className="h-3.5 w-3.5" /> All required skills covered!
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right: Score & Improvements */}
                  <div className="flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-900/70 p-4">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                          Compatibility Score
                        </span>
                        <span className="font-mono text-xl font-bold text-white">
                          {compatibility.score}%
                        </span>
                      </div>
                      <div className="mt-2">
                        <ProgressBar
                          value={compatibility.score}
                          showPercent={false}
                          colorClass={scoreColor}
                        />
                      </div>

                      <div className="mt-4">
                        <div className="flex items-center gap-1.5 text-xs font-semibold text-blue-300">
                          <Sparkles className="h-3.5 w-3.5" />
                          Suggested Improvements
                        </div>
                        <ul className="mt-2 space-y-1.5 text-xs text-slate-300">
                          {compatibility.suggestions.map((tip) => (
                            <li key={tip} className="leading-relaxed">
                              • {tip}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-800 pt-3">
                      <button
                        type="button"
                        onClick={() => toggleBookmarkJob(job.id)}
                        className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                          bookmarked
                            ? 'border-blue-500/40 bg-blue-500/15 text-blue-200'
                            : 'border-slate-700 bg-slate-900 text-slate-200 hover:border-slate-600'
                        }`}
                      >
                        <Bookmark className="h-3.5 w-3.5" />
                        {bookmarked ? 'Saved' : 'Save'}
                      </button>

                      <Link
                        to={`/agent?prompt=${encodeURIComponent(
                          `Run a quick 3-question mock interview for "${job.title}" focusing on my matching skills (${compatibility.matchingSkills.join(', ')}) and missing skills (${compatibility.missingSkills.join(', ')}).`
                        )}`}
                        className="inline-flex flex-1 items-center justify-center gap-1 rounded-xl border border-violet-500/35 bg-violet-500/15 px-3 py-2 text-xs font-semibold text-violet-200 hover:bg-violet-500/25"
                      >
                        <Bot className="h-3.5 w-3.5" />
                        Prep Interview
                      </Link>

                      {compatibility.missingSkills.length > 0 ? (
                        <Link
                          to="/learn"
                          className="inline-flex flex-1 items-center justify-center gap-1 rounded-xl bg-blue-600 px-3 py-2 text-xs font-semibold text-white hover:bg-blue-500"
                        >
                          Close Gaps
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      ) : (
                        <a
                          href={job.referenceUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex flex-1 items-center justify-center gap-1 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-500"
                        >
                          Explore Roles
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
};
