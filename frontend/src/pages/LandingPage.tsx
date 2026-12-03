import React, { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Bot,
  Briefcase,
  CheckCircle2,
  Compass,
  FolderGit2,
  Layers,
  Map as MapIcon,
  ShieldCheck,
  Sparkles,
  Trophy,
  UserCheck,
  Zap,
} from 'lucide-react';
import { useStudent } from '../context/StudentContext';
import { useToast } from '../context/ToastContext';
import { BlurText } from '../components/reactbits/BlurText';
import CardNav, { CardNavItem } from '../components/reactbits/CardNav';
import GlassIcons, { GlassIconsItem } from '../components/reactbits/GlassIcons';
import LaserFlow from '../components/reactbits/LaserFlow';
import LightRays from '../components/reactbits/LightRays';
import MagicBento, { MagicBentoItem } from '../components/reactbits/MagicBento';
import { ShinyText } from '../components/reactbits/ShinyText';
import { SpotlightCard } from '../components/reactbits/SpotlightCard';

const MODULES = [
  {
    num: '01',
    stage: 'Discover',
    title: 'Discover',
    desc: 'Interactive multi-step career assessment matching your branch, skills, interests, and work style.',
    output: 'Outputs ranked career matches, skill gaps, and target alignment.',
    icon: Compass,
    path: '/discover',
    glassColor: 'blue',
    color: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
  },
  {
    num: '02',
    stage: 'Plan',
    title: 'Roadmap',
    desc: 'Personalized weekly & monthly learning roadmap with milestones, exercises, and personal goals.',
    output: 'Calibrates weekly tasks to your available study hours.',
    icon: MapIcon,
    path: '/roadmap',
    glassColor: 'purple',
    color: 'text-violet-400 bg-violet-500/10 border-violet-500/20',
  },
  {
    num: '03',
    stage: 'Learn',
    title: 'Learn & Upskill',
    desc: 'Curated free & paid courses, official docs, and tutorials mapped to your missing skills.',
    output: 'Completed courses automatically update your skill coverage.',
    icon: BookOpen,
    path: '/learn',
    glassColor: 'teal',
    color: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
  },
  {
    num: '04',
    stage: 'Build',
    title: 'Build & Showcase',
    desc: 'Difficulty-tiered project suggestions, Kanban/milestone tracking, and a clean student portfolio.',
    output: 'Shipped builds sync directly to your Resume and Job Match score.',
    icon: FolderGit2,
    path: '/projects',
    glassColor: 'green',
    color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  },
  {
    num: '05',
    stage: 'Participate',
    title: 'Opportunities',
    desc: 'Search & filter hackathons, coding contests, scholarships, and open-source programs.',
    output: 'Bookmark relevant sprints and connect them to your career goal.',
    icon: Trophy,
    path: '/opportunities',
    glassColor: 'orange',
    color: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
  },
  {
    num: '06',
    stage: 'Present',
    title: 'Professional Identity',
    desc: 'Profile builder, AI-assisted summary & headline optimizer, ATS checker, and printable resume.',
    output: 'Strictly grounded in your verified projects and skills.',
    icon: UserCheck,
    path: '/identity',
    glassColor: 'pink',
    color: 'text-pink-400 bg-pink-500/10 border-pink-500/20',
  },
  {
    num: '07',
    stage: 'Apply',
    title: 'Internships & Jobs',
    desc: 'Sample internships & grad roles with explainable compatibility scores and gap breakdown.',
    output: 'Launch tailored interview prep directly into the AI Career Agent.',
    icon: Briefcase,
    path: '/jobs',
    glassColor: 'indigo',
    color: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
  },
  {
    num: '08',
    stage: 'Grow',
    title: 'AI Career Agent',
    desc: 'Context-aware Gemini mentor (with smart fallback) reading your live profile & progress.',
    output: 'Answers next-step, resume, and mock-interview questions in context.',
    icon: Bot,
    path: '/agent',
    glassColor: 'blue',
    color: 'text-blue-300 bg-blue-500/15 border-blue-500/30',
  },
];

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const { state, loadDemoProfile } = useStudent();
  const { showToast } = useToast();
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const ctaCardRef = useRef<HTMLDivElement>(null);

  const activeStage = MODULES[activeStageIdx];
  const ActiveStageIcon = activeStage.icon;

  const handleTryDemo = () => {
    loadDemoProfile();
    showToast('Demo Student (Aarav Sharma) loaded!', 'info');
    navigate('/dashboard');
  };

  const cardNavItems: CardNavItem[] = [
    {
      label: 'Discover & Plan',
      description: 'Assess your skills and generate a weekly/monthly roadmap.',
      links: [
        { label: 'Career Discovery', href: '/discover' },
        { label: 'Personalized Roadmap', href: '/roadmap' },
        { label: 'Learn & Upskill', href: '/learn' },
      ],
    },
    {
      label: 'Build & Apply',
      description: 'Ship portfolio projects, enter hackathons, and match roles.',
      links: [
        { label: 'Build & Showcase', href: '/projects' },
        { label: 'Opportunities', href: '/opportunities' },
        { label: 'Internships & Jobs', href: '/jobs' },
      ],
    },
    {
      label: 'Identity & AI',
      description: 'Polish your resume and ask your context-aware mentor.',
      links: [
        { label: 'Professional Identity', href: '/identity' },
        { label: 'AI Career Agent', href: '/agent' },
        { label: 'Try Demo Student', onClick: handleTryDemo },
      ],
    },
  ];

  const bentoItems: MagicBentoItem[] = [
    {
      id: 'bento-analytics',
      label: 'Skill Intelligence',
      title: 'Real-Time Readiness',
      description: 'Scrub your skill & readiness trajectory across 10 tech tracks.',
      visual: 'analytics',
      href: '/discover',
    },
    {
      id: 'bento-momentum',
      label: 'Study Cadence',
      title: 'Weekly Momentum',
      description: 'Log study sessions and balance weekly roadmap hours.',
      visual: 'dashboard',
      href: '/dashboard',
    },
    {
      id: 'bento-collab',
      label: 'AI Identity + Agent',
      title: 'Gemini Co-Pilot & Resume Studio',
      description:
        'Draft ATS-checked headlines, summaries, and mock interviews grounded strictly in your saved skills and projects.',
      visual: 'collaboration',
      colSpan: 2,
      rowSpan: 2,
      href: '/identity',
    },
    {
      id: 'bento-automation',
      label: 'Connected Pipeline',
      title: 'Auto-Synced Career Workflow',
      description:
        'Assessment results automatically build your roadmap, surface free learning links, and tune job compatibility scores.',
      visual: 'automation',
      colSpan: 2,
      rowSpan: 2,
      href: '/roadmap',
    },
    {
      id: 'bento-integration',
      label: 'Shared Brain',
      title: '8 Modules, 1 Profile',
      description: 'Projects, courses, and goals stay synced across every view.',
      visual: 'integration',
      href: '/projects',
    },
    {
      id: 'bento-security',
      label: 'Trust & Grounding',
      title: 'Zero Fabrication',
      description: 'No invented credentials or fake deadlines—demo data clearly badged.',
      visual: 'security',
      href: '/jobs',
    },
  ];

  const glassDockItems: GlassIconsItem[] = MODULES.map((m) => {
    const Icon = m.icon;
    return {
      id: m.num,
      icon: <Icon className="h-full w-full" />,
      color: m.glassColor,
      label: m.stage,
      onClick: () => navigate(m.path),
    };
  });

  return (
    <div className="bg-grid-pattern min-h-screen bg-[#050811] text-slate-100">
      {/* Floating Frosted CardNav Header */}
      <div className="sticky top-0 z-40 px-4 pt-3 sm:px-6">
        <CardNav
          logo={
            <span className="flex items-center gap-2 text-sm font-bold tracking-tight text-white">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-violet-600 text-white">
                <Sparkles className="h-4 w-4" />
              </span>
              <span>CareerOS</span>
            </span>
          }
          logoAlt="CareerOS Home"
          logoHref="/"
          items={cardNavItems}
          cta={{
            label: state.assessmentCompleted ? 'Open Dashboard' : 'Start Assessment',
            href: state.assessmentCompleted ? '/dashboard' : '/discover',
          }}
          linkComponent={Link}
          cardEffect="rise"
          openOn="click"
          accentColor="#3b82f6"
          maxWidth={960}
        />
      </div>

      {/* Hero Section with WebGL LightRays */}
      <section className="relative overflow-hidden border-b border-slate-800/70">
        <div className="pointer-events-none absolute inset-0">
          <LightRays
            raysOrigin="top-center"
            raysColor="#60a5fa"
            raysSpeed={0.9}
            lightSpread={0.6}
            rayLength={2.6}
            glow={0.6}
            haze={0.22}
            opacity={0.55}
            followMouse={true}
            mouseInfluence={0.12}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="animate-fade-up mx-auto max-w-3xl text-center">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3.5 py-1 text-xs font-medium text-blue-300 backdrop-blur-sm">
              <Layers className="h-3.5 w-3.5" />
              <ShinyText text="Connected AI Career Ecosystem for Students" />
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              <BlurText text="From Career Confusion to" />{' '}
              <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-violet-400 bg-clip-text text-transparent">
                <BlurText text="Career Clarity" delayMs={70} />
              </span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
              CareerOS unifies career discovery, personalized roadmaps, skill-gap learning,
              portfolio projects, hackathons, resume identity, internship matching, and a
              context-aware AI Career Agent into one shared operating system.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/discover"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-950/50 transition hover:from-blue-500 hover:to-violet-500 active:scale-[0.98]"
              >
                Start Career Discovery
                <ArrowRight className="h-4 w-4" />
              </Link>
              <button
                type="button"
                onClick={handleTryDemo}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/85 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-blue-500/40 hover:bg-slate-800 active:scale-[0.98]"
              >
                <Sparkles className="h-4 w-4 text-violet-400" />
                Explore Live Demo (Aarav)
              </button>
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-950/50 px-5 py-3 text-sm font-medium text-slate-300 transition hover:border-slate-700 hover:text-white"
              >
                Go to Dashboard
              </Link>
            </div>
          </div>

          {/* Interactive 8-Stage Pipeline Explorer */}
          <div className="mx-auto mt-12 max-w-4xl">
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {MODULES.map((m, idx) => {
                const active = idx === activeStageIdx;
                return (
                  <React.Fragment key={m.num}>
                    <button
                      type="button"
                      onClick={() => setActiveStageIdx(idx)}
                      className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                        active
                          ? 'border-blue-500 bg-blue-600/20 text-blue-200 shadow-sm'
                          : 'border-slate-800 bg-slate-900/80 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                      }`}
                    >
                      {m.stage}
                    </button>
                    {idx < MODULES.length - 1 && (
                      <span className="hidden text-xs text-slate-600 sm:inline">→</span>
                    )}
                  </React.Fragment>
                );
              })}
            </div>

            <div
              key={activeStage.num}
              className="animate-scale-in glass-card mt-4 flex flex-col justify-between gap-4 rounded-2xl p-5 sm:flex-row sm:items-center"
            >
              <div className="flex items-start gap-4">
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${activeStage.color}`}
                >
                  <ActiveStageIcon className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] text-blue-400">
                      STAGE {activeStage.num} • {activeStage.stage.toUpperCase()}
                    </span>
                  </div>
                  <h3 className="mt-0.5 text-base font-bold text-white">{activeStage.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">{activeStage.desc}</p>
                  <p className="mt-1.5 text-[11px] font-medium text-emerald-300">
                    Connected Output: {activeStage.output}
                  </p>
                </div>
              </div>
              <Link
                to={activeStage.path}
                className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border border-blue-500/40 bg-blue-500/15 px-4 py-2 text-xs font-semibold text-blue-200 transition hover:bg-blue-500/25"
              >
                Open {activeStage.title}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive MagicBento Ecosystem Showcase */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-violet-400">
              Interactive System Overview
            </div>
            <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
              How Every Career Signal Connects
            </h2>
          </div>
          <span className="text-xs text-slate-400">
            Hover, scrub the readiness chart, or click any tile to launch that module
          </span>
        </div>

        <MagicBento
          items={bentoItems}
          columns={4}
          rowHeight={196}
          gap={14}
          radius={20}
          theme="dark"
          glowColor="#3b82f6"
          enableBorderGlow={true}
          enableSpotlight={true}
          spotlightRadius={300}
          enableStars={true}
          particleCount={18}
          enableTilt={true}
          clickEffect={true}
          onItemClick={(item) => {
            if (item.href) navigate(item.href);
          }}
        />
      </section>

      {/* GlassIcons Quick-Launch & Eight Module Overview */}
      <section id="modules" className="border-t border-slate-800/70 bg-[#070b17]/60">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                Unified Architecture
              </div>
              <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                Eight Connected Modules, One Shared Student Profile
              </h2>
              <p className="mt-2 text-sm text-slate-400">
                Unlike disconnected job boards or generic chatbots, every update in one module
                immediately informs the rest of your CareerOS workspace.
              </p>
            </div>
          </div>

          {/* GlassIcons Interactive Dock */}
          <div className="mb-14 rounded-3xl border border-slate-800/80 bg-[#080d1b]/80 px-4 py-10">
            <div className="mb-8 text-center text-xs font-semibold uppercase tracking-wider text-slate-400">
              Quick-Launch Any Module
            </div>
            <GlassIcons
              items={glassDockItems}
              size={66}
              gap={44}
              columns={4}
              roundness={0.62}
              plate="tilt"
              hover="lift"
              labels="always"
              theme="dark"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {MODULES.map((mod) => {
              const Icon = mod.icon;
              return (
                <Link key={mod.num} to={mod.path} className="group block">
                  <SpotlightCard className="glass-card-hover flex h-full flex-col justify-between p-5">
                    <div>
                      <div className="flex items-center justify-between">
                        <div
                          className={`flex h-10 w-10 items-center justify-center rounded-xl border ${mod.color}`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="font-mono text-xs text-slate-500">MODULE {mod.num}</span>
                      </div>
                      <h3 className="mt-4 text-base font-semibold text-white group-hover:text-blue-300">
                        {mod.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{mod.desc}</p>
                    </div>
                    <div className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-blue-400">
                      Open module
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </SpotlightCard>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits & LaserFlow Final CTA */}
      <section id="benefits" className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-blue-400">
              Built for Real Student Outcomes
            </div>
            <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
              Why Students Need an Operating System, Not Another Portal
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Students rarely fail from lack of effort — they burn out bouncing between random
              playlists, generic resumes, and unaligned applications. CareerOS keeps every decision
              anchored to your real skill profile.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                icon: Zap,
                title: 'Your Next Best Move',
                desc: 'Dynamic action recommendation computed directly from your latest progress.',
              },
              {
                icon: ShieldCheck,
                title: 'Honest, Grounded AI',
                desc: 'Never fabricates achievements or fake deadlines; demo data is clearly labeled.',
              },
              {
                icon: CheckCircle2,
                title: 'Explainable Job Matching',
                desc: 'See exact matching skills, missing skills, and how to close the gap.',
              },
              {
                icon: Sparkles,
                title: 'Command Palette & Momentum',
                desc: 'Press Ctrl+K anywhere to jump across modules, log study sessions, or ask AI.',
              },
            ].map((b) => {
              const Icon = b.icon;
              return (
                <div key={b.title} className="glass-card glass-card-hover rounded-2xl p-4">
                  <Icon className="h-5 w-5 text-blue-400" />
                  <h3 className="mt-3 text-sm font-semibold text-white">{b.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">{b.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Final CTA illuminated by WebGL LaserFlow */}
        <div className="relative mt-16 h-[340px] overflow-hidden rounded-3xl border border-slate-800/80 bg-[#050811]">
          <LaserFlow
            surfaceRef={ctaCardRef}
            beamPosition={0.5}
            color="#3b82f6"
            intensity={1.35}
            flare={1.4}
            spread={1.5}
            spill={1}
            fog={0.18}
            dust={1.3}
          />
          <div
            ref={ctaCardRef}
            className="absolute inset-x-4 bottom-4 top-[38%] z-10 flex flex-col items-center justify-center rounded-2xl border border-blue-500/30 bg-[#080d1d]/92 px-6 text-center backdrop-blur-md sm:inset-x-10"
          >
            <h2 className="text-xl font-bold text-white sm:text-2xl">
              Ready to Turn Confusion Into Clarity?
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-xs text-slate-300 sm:text-sm">
              Start with your own profile in Discover or explore the full connected experience using
              our sample student profile.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <Link
                to="/discover"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-500 sm:text-sm"
              >
                Launch Career Discovery
                <ArrowRight className="h-4 w-4" />
              </Link>
              <button
                type="button"
                onClick={handleTryDemo}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/90 px-5 py-2.5 text-xs font-semibold text-slate-100 transition hover:bg-slate-800 sm:text-sm"
              >
                Load Demo Student
              </button>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-800/80 py-8 text-center text-xs text-slate-500">
        CareerOS — AI-Powered Career Operating System • Built for Student Hackathon Demonstration
      </footer>
    </div>
  );
};
