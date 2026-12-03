import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  BookOpen01Icon,
  CodeIcon,
  Flag01Icon,
  Rocket01Icon,
} from '@hugeicons/core-free-icons';
import {
  ArrowRight,
  BookOpen,
  Bot,
  CheckCircle2,
  Compass,
  Download,
  Flame,
  FolderGit2,
  Map as MapIcon,
  Plus,
  Sparkles,
  Target,
  Trophy,
  Zap,
} from 'lucide-react';
import {
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import { useStudent } from '../context/StudentContext';
import { useToast } from '../context/ToastContext';
import { DEMO_OPPORTUNITIES } from '../data/opportunitiesAndJobs';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { ProgressBar } from '../components/ui/ProgressBar';
import { ReadinessRing } from '../components/ui/ReadinessRing';
import { CountUp } from '../components/reactbits/CountUp';
import { SpotlightCard } from '../components/reactbits/SpotlightCard';
import StarBorder from '../components/reactbits/StarBorder';
import { buildCareerClarityMarkdown, downloadTextFile } from '../utils/exportCareerReport';
import AnimatedList, { AnimatedListItemObject } from '../components/reactbits/AnimatedList';

export const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    state,
    selectedCareer,
    readiness,
    roadmapProgress,
    nextBestMove,
    loadDemoProfile,
    logStudySession,
  } = useStudent();
  const { showToast } = useToast();

  const completedProjects = state.userProjects.filter((p) => p.status === 'Completed').length;
  const inProgressProjects = state.userProjects.filter((p) => p.status === 'In Progress').length;

  const radarData = [
    { pillar: 'Skills', value: readiness.skillCoverage, benchmark: 80 },
    { pillar: 'Roadmap', value: readiness.roadmapProgress, benchmark: 75 },
    { pillar: 'Projects', value: readiness.projectScore, benchmark: 80 },
    { pillar: 'Learning', value: readiness.learningScore, benchmark: 70 },
    { pillar: 'Identity', value: readiness.identityScore, benchmark: 85 },
  ];

  const journeyStages = [
    { label: 'Discover', path: '/discover', done: state.assessmentCompleted },
    { label: 'Plan', path: '/roadmap', done: Boolean(state.roadmap) },
    { label: 'Learn', path: '/learn', done: state.completedResourceIds.length > 0 },
    { label: 'Build', path: '/projects', done: state.userProjects.length > 0 },
    { label: 'Participate', path: '/opportunities', done: state.bookmarkedOpportunityIds.length > 0 },
    { label: 'Present', path: '/identity', done: readiness.identityScore >= 60 },
    { label: 'Apply', path: '/jobs', done: state.bookmarkedJobIds.length > 0 },
    { label: 'Grow', path: '/agent', done: state.chatMessages.length > 0 },
  ];

  const upcomingTasks = roadmapProgress.nextTasks.slice(0, 5);
  const milestoneListItems: AnimatedListItemObject[] = upcomingTasks.map((task) => {
    const icon =
      task.type === 'project'
        ? Rocket01Icon
        : task.type === 'milestone'
          ? Flag01Icon
          : task.type === 'exercise'
            ? CodeIcon
            : BookOpen01Icon;
    return {
      id: task.id,
      icon: <HugeiconsIcon icon={icon} size={16} strokeWidth={1.8} />,
      title: task.title,
      description: `${task.skillTag} • ${task.phaseTitle}`,
      meta: `Wk ${task.weekNumber} • ${task.estimatedHours}h`,
    };
  });
  const recommendedOpps = DEMO_OPPORTUNITIES.filter((opp) =>
    state.profile.selectedCareerId ? opp.careerIds.includes(state.profile.selectedCareerId) : true
  ).slice(0, 3);

  const greetingName = state.profile.name ? state.profile.name.split(' ')[0] : 'Explorer';

  const handleLogStudy = () => {
    logStudySession(1);
    showToast('Study session logged (+1 hr). Keep your streak alive!');
  };

  return (
    <div className="space-y-6">
      {/* Onboarding Prompt Banner if user has not completed Discover yet */}
      {!state.assessmentCompleted && (
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-blue-500/30 bg-gradient-to-r from-blue-950/60 via-slate-900 to-violet-950/50 p-5 sm:flex-row sm:items-center">
          <div>
            <Badge variant="blue">Quick Setup Required</Badge>
            <h2 className="mt-2 text-lg font-bold text-white">
              Personalize CareerOS in 2 Minutes
            </h2>
            <p className="mt-1 text-sm text-slate-300">
              Complete Career Discovery to unlock tailored career matches, roadmaps, and AI
              recommendations — or load our demo student profile to inspect everything immediately.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2.5">
            <Link
              to="/discover"
              className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500"
            >
              Start Discover
              <ArrowRight className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={() => {
                loadDemoProfile();
                showToast('Loaded Demo Student (Aarav Sharma)', 'info');
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-violet-500/40 bg-violet-500/15 px-4 py-2.5 text-sm font-semibold text-violet-200 transition hover:bg-violet-500/25"
            >
              <Sparkles className="h-4 w-4" />
              Load Demo Profile
            </button>
          </div>
        </div>
      )}

      {/* 8-Stage Connected Journey Stepper */}
      <Card className="p-4">
        <div className="mb-2.5 flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Connected Career Journey
          </span>
          <span className="font-mono text-xs text-blue-400">
            {journeyStages.filter((s) => s.done).length} / 8 stages activated
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-8">
          {journeyStages.map((stage, idx) => (
            <Link
              key={stage.label}
              to={stage.path}
              className={`flex items-center justify-between rounded-xl border px-2.5 py-2 text-xs font-medium transition ${
                stage.done
                  ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-200 hover:border-emerald-400/50'
                  : 'border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700 hover:text-white'
              }`}
            >
              <span className="truncate">
                <span className="mr-1 font-mono text-[10px] opacity-60">{idx + 1}.</span>
                {stage.label}
              </span>
              {stage.done && <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />}
            </Link>
          ))}
        </div>
      </Card>

      {/* Top Welcome & Readiness Row */}
      <div className="grid gap-5 lg:grid-cols-3">
        <Card className="flex flex-col justify-between lg:col-span-2">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Badge variant="blue">
                  <Target className="h-3 w-3" />
                  {state.profile.selectedCareerId ? selectedCareer.title : 'Goal Not Selected'}
                </Badge>
                {state.isDemoProfileLoaded && <Badge variant="violet">Demo Student Profile</Badge>}
              </div>
              <span className="text-xs text-slate-400">
                {state.profile.degree} • {state.profile.semesterYear}
              </span>
            </div>

            <div className="mt-3 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <h2 className="text-2xl font-bold text-white">Welcome back, {greetingName}</h2>
                <p className="mt-1 text-sm text-slate-400">
                  {state.profile.selectedCareerId
                    ? selectedCareer.tagline
                    : 'Select a target career in Discover to align your roadmap, skills, and opportunities.'}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const md = buildCareerClarityMarkdown({
                      state,
                      career: selectedCareer,
                      readiness,
                      nextBestMove,
                    });
                    const slug = (state.profile.name || 'student')
                      .toLowerCase()
                      .replace(/[^a-z0-9]+/g, '-');
                    downloadTextFile(`careeros-clarity-report-${slug}.md`, md);
                    showToast('Downloaded Career Clarity Report (.md)!');
                  }}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-blue-500/35 bg-blue-500/10 px-3.5 py-2 text-xs font-semibold text-blue-200 transition hover:bg-blue-500/20 active:scale-[0.98]"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  Export Report
                </button>
                <button
                  type="button"
                  onClick={handleLogStudy}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-amber-500/35 bg-amber-500/10 px-3.5 py-2 text-xs font-semibold text-amber-200 transition hover:bg-amber-500/20 active:scale-[0.98]"
                >
                  <Flame className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                  Log Study (+1h) • {state.studyStreakDays}d streak
                </button>
              </div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-5">
            <div className="rounded-xl border border-slate-800/90 bg-slate-900/60 p-3">
              <div className="text-xs text-slate-400">Roadmap</div>
              <div className="mt-1 text-xl font-bold text-white">
                <CountUp to={readiness.roadmapProgress} suffix="%" />
              </div>
              <div className="text-[11px] text-slate-500">
                {roadmapProgress.completedTasks}/{roadmapProgress.totalTasks} tasks
              </div>
            </div>
            <div className="rounded-xl border border-slate-800/90 bg-slate-900/60 p-3">
              <div className="text-xs text-slate-400">Skill Match</div>
              <div className="mt-1 text-xl font-bold text-blue-400">
                <CountUp to={readiness.skillCoverage} suffix="%" />
              </div>
              <div className="text-[11px] text-slate-500">
                {readiness.possessedSkills.length}/
                {readiness.possessedSkills.length + readiness.missingSkills.length} core
              </div>
            </div>
            <div className="rounded-xl border border-slate-800/90 bg-slate-900/60 p-3">
              <div className="text-xs text-slate-400">Projects</div>
              <div className="mt-1 text-xl font-bold text-emerald-400">
                <CountUp to={state.userProjects.length} />
              </div>
              <div className="text-[11px] text-slate-500">
                {completedProjects} done • {inProgressProjects} active
              </div>
            </div>
            <div className="rounded-xl border border-slate-800/90 bg-slate-900/60 p-3">
              <div className="text-xs text-slate-400">Learning</div>
              <div className="mt-1 text-xl font-bold text-violet-400">
                <CountUp to={state.completedResourceIds.length} />
              </div>
              <div className="text-[11px] text-slate-500">
                {state.savedResourceIds.length} saved
              </div>
            </div>
            <div className="col-span-2 rounded-xl border border-slate-800/90 bg-slate-900/60 p-3 sm:col-span-1">
              <div className="text-xs text-slate-400">Momentum</div>
              <div className="mt-1 text-xl font-bold text-amber-300">
                <CountUp to={state.studyHoursLogged} suffix="h" />
              </div>
              <div className="text-[11px] text-slate-500">{state.studyStreakDays}d streak</div>
            </div>
          </div>
        </Card>

        {/* Overall Readiness Ring + Radar Chart */}
        <Card className="flex flex-col justify-between">
          <div className="flex items-center justify-between gap-2">
            <div>
              <span className="text-sm font-semibold text-white">Career Readiness Radar</span>
              <p className="mt-0.5 text-[11px] text-slate-400">You vs. internship benchmark</p>
            </div>
          </div>

          <div className="mt-3 flex flex-col items-center gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <ReadinessRing score={readiness.overallScore} size={108} />
            <div className="h-44 w-full min-w-[160px] flex-1">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData} outerRadius="70%">
                  <PolarGrid stroke="#1e293b" />
                  <PolarAngleAxis dataKey="pillar" tick={{ fill: '#94a3b8', fontSize: 10 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0f172a',
                      borderColor: '#1e293b',
                      borderRadius: '12px',
                      fontSize: '12px',
                      color: '#f8fafc',
                    }}
                  />
                  <Radar
                    name="Benchmark"
                    dataKey="benchmark"
                    stroke="#64748b"
                    strokeDasharray="3 3"
                    fill="#64748b"
                    fillOpacity={0.08}
                  />
                  <Radar
                    name="Your Profile"
                    dataKey="value"
                    stroke="#3b82f6"
                    fill="#3b82f6"
                    fillOpacity={0.32}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </Card>
      </div>

      {/* YOUR NEXT BEST MOVE */}
      <SpotlightCard
        spotlightColor="rgba(99, 102, 241, 0.18)"
        className="border-blue-500/35 bg-gradient-to-r from-blue-950/65 via-[#0d1529] to-violet-950/55 p-6 shadow-lg"
      >
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/20 px-3 py-1 text-xs font-semibold text-blue-300 ring-1 ring-blue-400/30">
                <Zap className="h-3.5 w-3.5" />
                Your Next Best Move
              </span>
              <Badge variant="violet">{nextBestMove.badge}</Badge>
            </div>
            <h3 className="mt-3 text-xl font-bold text-white">{nextBestMove.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
              {nextBestMove.description}
            </p>
            <p className="mt-2 text-xs text-slate-400">
              <strong className="text-slate-300">Why this matters now:</strong>{' '}
              {nextBestMove.reason}
            </p>
          </div>
          <StarBorder
            as={Link}
            to={nextBestMove.ctaPath}
            color="#60a5fa"
            trailColor="#a855f7"
            backgroundColor="#1d4ed8"
            textColor="#ffffff"
            borderColor="rgba(147, 197, 253, 0.35)"
            radius={12}
            glow={0.75}
            sparkle
            className="inline-flex shrink-0 items-center justify-center gap-2 px-5 py-3 text-sm font-semibold shadow-lg transition hover:brightness-110"
          >
            {nextBestMove.ctaLabel}
            <ArrowRight className="h-4 w-4" />
          </StarBorder>
        </div>
      </SpotlightCard>

      {/* Skills Progress + Upcoming Milestones */}
      <div className="grid gap-5 lg:grid-cols-2">
        <Card>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Compass className="h-4 w-4 text-blue-400" />
              <h3 className="text-base font-semibold text-white">Skills & Gap Snapshot</h3>
            </div>
            <Link to="/discover" className="text-xs font-medium text-blue-400 hover:text-blue-300">
              Update skills
            </Link>
          </div>
          <div className="mt-4">
            <ProgressBar
              value={readiness.skillCoverage}
              label={`Target Skill Coverage (${selectedCareer.title})`}
            />
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-emerald-400">
                Skills You Have ({readiness.possessedSkills.length})
              </div>
              <div className="flex flex-wrap gap-1.5">
                {readiness.possessedSkills.length > 0 ? (
                  readiness.possessedSkills.map((s) => (
                    <Badge key={s} variant="emerald">
                      {s}
                    </Badge>
                  ))
                ) : (
                  <span className="text-xs text-slate-500">No matching skills added yet.</span>
                )}
              </div>
            </div>
            <div>
              <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-amber-400">
                Needs Focus ({readiness.missingSkills.length})
              </div>
              <div className="flex flex-wrap gap-1.5">
                {readiness.missingSkills.length > 0 ? (
                  readiness.missingSkills.slice(0, 6).map((s) => (
                    <Badge key={s} variant="amber">
                      {s}
                    </Badge>
                  ))
                ) : (
                  <span className="text-xs text-emerald-400">All baseline skills covered!</span>
                )}
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MapIcon className="h-4 w-4 text-violet-400" />
              <h3 className="text-base font-semibold text-white">Upcoming Roadmap Milestones</h3>
            </div>
            <Link to="/roadmap" className="text-xs font-medium text-blue-400 hover:text-blue-300">
              Open roadmap
            </Link>
          </div>
          {upcomingTasks.length > 0 ? (
            <div className="mt-3">
              <AnimatedList
                items={milestoneListItems}
                width="100%"
                maxHeight={240}
                frame={false}
                animation="pop"
                accentColor="#3b82f6"
                gap={8}
                onItemSelect={() => navigate('/roadmap')}
              />
            </div>
          ) : (
            <div className="mt-4 rounded-xl border border-dashed border-slate-800 p-5 text-center">
              <CheckCircle2 className="mx-auto h-6 w-6 text-slate-500" />
              <p className="mt-2 text-sm text-slate-400">
                {state.roadmap
                  ? 'All current roadmap tasks are completed!'
                  : 'Generate a personalized roadmap to see upcoming weekly milestones.'}
              </p>
              <Link
                to="/roadmap"
                className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-blue-400 hover:text-blue-300"
              >
                {state.roadmap ? 'Review Roadmap' : 'Generate Roadmap'}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          )}
        </Card>
      </div>

      {/* Recommended Opportunities + AI Career Agent Quick Access */}
      <div className="grid gap-5 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Trophy className="h-4 w-4 text-amber-400" />
              <h3 className="text-base font-semibold text-white">
                Recommended Opportunities (Sample Directory)
              </h3>
            </div>
            <Link
              to="/opportunities"
              className="text-xs font-medium text-blue-400 hover:text-blue-300"
            >
              View all
            </Link>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {recommendedOpps.map((opp) => (
              <Link
                key={opp.id}
                to="/opportunities"
                className="rounded-xl border border-slate-800/90 bg-slate-900/60 p-3.5 transition hover:border-blue-500/35"
              >
                <div className="flex items-center justify-between gap-1">
                  <Badge variant="amber">{opp.category}</Badge>
                  <span className="text-[10px] font-medium text-slate-500">Demo</span>
                </div>
                <div className="mt-2.5 line-clamp-2 text-sm font-semibold text-slate-100">
                  {opp.title}
                </div>
                <div className="mt-1 text-xs text-slate-400">{opp.mode}</div>
              </Link>
            ))}
          </div>
        </Card>

        {/* AI Career Agent Quick Access */}
        <Card className="flex flex-col justify-between border-blue-500/20">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/15 text-blue-400">
                <Bot className="h-4 w-4" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-white">AI Career Agent</h3>
                <p className="text-xs text-slate-400">Reads your live profile & progress</p>
              </div>
            </div>
            <div className="mt-4 space-y-2">
              {[
                'What should I learn next?',
                'Am I ready for an AI internship?',
                'Run a 3-question mock technical interview for my target career',
              ].map((prompt) => (
                <Link
                  key={prompt}
                  to={`/agent?prompt=${encodeURIComponent(prompt)}`}
                  className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/70 px-3 py-2 text-xs text-slate-200 transition hover:border-blue-500/40 hover:text-white"
                >
                  <span className="truncate">{prompt}</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-blue-400" />
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-800/80 pt-3">
            <Link
              to="/learn"
              className="inline-flex items-center gap-1 text-xs font-medium text-slate-400 hover:text-white"
            >
              <BookOpen className="h-3.5 w-3.5" /> Learn
            </Link>
            <span className="text-slate-700">•</span>
            <Link
              to="/projects"
              className="inline-flex items-center gap-1 text-xs font-medium text-slate-400 hover:text-white"
            >
              <FolderGit2 className="h-3.5 w-3.5" /> Projects
            </Link>
            <span className="text-slate-700">•</span>
            <button
              type="button"
              onClick={handleLogStudy}
              className="inline-flex items-center gap-1 text-xs font-medium text-amber-300 hover:text-amber-200"
            >
              <Plus className="h-3.5 w-3.5" /> Log Study
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
};
