import type { ComponentType } from 'react';
import {
  BookOpen,
  Bot,
  Briefcase,
  Compass,
  FolderGit2,
  Map as MapIcon,
  Trophy,
  UserCheck,
} from 'lucide-react';
import { MagicBentoItem } from '../components/reactbits/MagicBento';

export interface LandingModuleSpec {
  num: string;
  stage: string;
  title: string;
  desc: string;
  output: string;
  icon: ComponentType<{ className?: string }>;
  path: string;
  glassColor: string;
  color: string;
}

export const LANDING_MODULES: LandingModuleSpec[] = [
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

export const BENTO_ITEMS: MagicBentoItem[] = [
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
