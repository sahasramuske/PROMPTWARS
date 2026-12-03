import React, { useEffect, useMemo, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  Bell,
  BookOpen,
  Bot,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  Command,
  Compass,
  Flame,
  FolderGit2,
  LayoutDashboard,
  Map as MapIcon,
  Menu,
  RotateCcw,
  Sparkles,
  Trophy,
  UserCheck,
  X,
} from 'lucide-react';
import { useStudent } from '../context/StudentContext';
import { useToast } from '../context/ToastContext';
import { CommandPalette } from '../components/ui/CommandPalette';
import BranchedMenu, { BranchedMenuItem } from '../components/reactbits/BranchedMenu';
import HoldButton from '../components/reactbits/HoldButton';

interface NavItem {
  label: string;
  path: string;
  icon: React.ComponentType<{ className?: string }>;
  moduleTag?: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { label: 'Discover', path: '/discover', icon: Compass, moduleTag: '01' },
  { label: 'Roadmap', path: '/roadmap', icon: MapIcon, moduleTag: '02' },
  { label: 'Learn & Upskill', path: '/learn', icon: BookOpen, moduleTag: '03' },
  { label: 'Build & Showcase', path: '/projects', icon: FolderGit2, moduleTag: '04' },
  { label: 'Opportunities', path: '/opportunities', icon: Trophy, moduleTag: '05' },
  { label: 'Identity', path: '/identity', icon: UserCheck, moduleTag: '06' },
  { label: 'Internships & Jobs', path: '/jobs', icon: Briefcase, moduleTag: '07' },
  { label: 'AI Career Agent', path: '/agent', icon: Bot, moduleTag: '08' },
];

export const AppLayout: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const {
    state,
    selectedCareer,
    readiness,
    roadmapProgress,
    nextBestMove,
    loadDemoProfile,
    resetAllData,
  } = useStudent();
  const { showToast } = useToast();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((o) => !o);
      } else if (e.key === 'Escape') {
        setPaletteOpen(false);
        setNotificationsOpen(false);
        setProfileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const currentNav = NAV_ITEMS.find((item) => location.pathname.startsWith(item.path));

  const branchedItems = useMemo<BranchedMenuItem[]>(
    () => [
      {
        label: 'Dashboard',
        value: '/dashboard',
      },
      {
        label: 'Explore & Build',
        children: [
          { value: '/discover', label: '01 Discover', icon: <Compass className="h-4 w-4" /> },
          { value: '/roadmap', label: '02 Roadmap', icon: <MapIcon className="h-4 w-4" /> },
          { value: '/learn', label: '03 Learn & Upskill', icon: <BookOpen className="h-4 w-4" /> },
          { value: '/projects', label: '04 Build & Showcase', icon: <FolderGit2 className="h-4 w-4" /> },
        ],
      },
      {
        label: 'Present & Grow',
        children: [
          { value: '/opportunities', label: '05 Opportunities', icon: <Trophy className="h-4 w-4" /> },
          { value: '/identity', label: '06 Identity', icon: <UserCheck className="h-4 w-4" /> },
          { value: '/jobs', label: '07 Internships & Jobs', icon: <Briefcase className="h-4 w-4" /> },
          { value: '/agent', label: '08 AI Career Agent', icon: <Bot className="h-4 w-4" /> },
        ],
      },
    ],
    []
  );

  const notifications = useMemo(() => {
    const list: { id: string; title: string; detail: string; path: string }[] = [];
    list.push({
      id: 'notif-nbm',
      title: `Next Best Move: ${nextBestMove.title}`,
      detail: nextBestMove.badge,
      path: nextBestMove.ctaPath,
    });
    if (state.roadmap && roadmapProgress.nextTasks[0]) {
      list.push({
        id: 'notif-roadmap',
        title: `Upcoming Milestone Task`,
        detail: roadmapProgress.nextTasks[0].title,
        path: '/roadmap',
      });
    }
    if (state.bookmarkedOpportunityIds.length > 0) {
      list.push({
        id: 'notif-opps',
        title: `${state.bookmarkedOpportunityIds.length} Bookmarked Opportunity Item(s)`,
        detail: 'Review eligibility & timelines in Opportunities',
        path: '/opportunities',
      });
    }
    return list;
  }, [nextBestMove, state.roadmap, roadmapProgress.nextTasks, state.bookmarkedOpportunityIds.length]);

  const initials = (state.profile.name || 'S')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join('');

  return (
    <div className="bg-grid-pattern flex min-h-screen bg-[#050811] text-slate-100">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white focus:shadow-lg"
      >
        Skip to main content
      </a>
      {/* Desktop Sidebar */}
      <aside
        aria-label="Primary sidebar navigation"
        className={`no-print hidden lg:flex flex-col border-r border-slate-800/80 bg-[#070c19]/95 backdrop-blur-md transition-all duration-200 ${
          collapsed ? 'w-[76px]' : 'w-64'
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-slate-800/80 px-4">
          <Link to="/" className="flex items-center gap-2.5 overflow-hidden">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 text-white shadow-sm">
              <Sparkles className="h-5 w-5" />
            </div>
            {!collapsed && (
              <div className="leading-tight">
                <div className="text-sm font-bold tracking-tight text-white">CareerOS</div>
                <div className="text-[11px] text-slate-400">Student Operating System</div>
              </div>
            )}
          </Link>
          <button
            type="button"
            onClick={() => setCollapsed((c) => !c)}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-800 hover:text-slate-200"
          >
            {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-3 py-4">
          {collapsed ? (
            <nav className="space-y-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    title={item.label}
                    className={({ isActive }) =>
                      `flex items-center justify-center rounded-xl p-2.5 transition ${
                        isActive
                          ? 'bg-blue-600/20 text-blue-300 ring-1 ring-blue-500/30'
                          : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-100'
                      }`
                    }
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                  </NavLink>
                );
              })}
            </nav>
          ) : (
            <BranchedMenu
              items={branchedItems}
              defaultOpen={[1, 2]}
              activeValue={currentNav?.path || '/dashboard'}
              onSelect={(value) => navigate(value)}
              color="#e2e8f0"
              accentColor="#60a5fa"
              lineColor="#1e293b"
              width={232}
              rowHeight={36}
              indent={34}
              trunk={12}
              radius={10}
              fontSize={13}
            />
          )}
        </div>

        {!collapsed && (
          <div className="border-t border-slate-800/80 p-3">
            <div className="rounded-xl bg-slate-900/90 p-3 ring-1 ring-slate-800">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-slate-300">Career Readiness</span>
                <span className="font-mono font-semibold text-blue-400">
                  {readiness.overallScore}%
                </span>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                <div
                  className="h-1.5 rounded-full bg-gradient-to-r from-blue-500 to-violet-500 transition-all duration-500"
                  style={{ width: `${readiness.overallScore}%` }}
                />
              </div>
              <div className="mt-2 flex items-center justify-between text-[11px] text-slate-400">
                <span className="truncate">
                  {state.profile.selectedCareerId ? selectedCareer.title : 'No goal yet'}
                </span>
                <span className="inline-flex shrink-0 items-center gap-1 text-amber-300">
                  <Flame className="h-3 w-3" /> {state.studyStreakDays}d
                </span>
              </div>
            </div>
          </div>
        )}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="no-print fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 flex w-72 max-w-[85vw] flex-col border-r border-slate-800 bg-[#080d1b]">
            <div className="flex h-16 items-center justify-between border-b border-slate-800 px-4">
              <Link
                to="/"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2.5"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 text-white">
                  <Sparkles className="h-4 w-4" />
                </div>
                <span className="text-sm font-bold text-white">CareerOS</span>
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation"
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                        isActive
                          ? 'bg-blue-600/15 text-blue-300 ring-1 ring-blue-500/30'
                          : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-100'
                      }`
                    }
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="h-4 w-4" />
                      <span>{item.label}</span>
                    </div>
                    {item.moduleTag && (
                      <span className="font-mono text-[10px] text-slate-500">{item.moduleTag}</span>
                    )}
                  </NavLink>
                );
              })}
            </nav>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Navbar */}
        <header className="no-print sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-800/80 bg-[#050811]/85 px-4 backdrop-blur-md sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="truncate text-sm font-semibold text-white sm:text-base">
                  {currentNav?.label || 'CareerOS Workspace'}
                </h1>
                {state.isDemoProfileLoaded && (
                  <span className="hidden rounded-full border border-violet-500/30 bg-violet-500/10 px-2 py-0.5 text-[11px] font-medium text-violet-300 sm:inline-flex">
                    Demo Student Active
                  </span>
                )}
              </div>
              <p className="hidden truncate text-xs text-slate-400 sm:block">
                {state.profile.selectedCareerId
                  ? `Goal: ${selectedCareer.title} • ${readiness.overallScore}% Readiness`
                  : 'Complete Discover to personalize your CareerOS modules'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Command Palette Launcher */}
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/75 px-3 py-1.5 text-xs text-slate-400 transition hover:border-slate-700 hover:text-slate-200"
            >
              <Command className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Quick Jump</span>
              <kbd className="hidden rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] text-slate-400 md:inline">
                Ctrl K
              </kbd>
            </button>

            {!state.isDemoProfileLoaded && !state.assessmentCompleted && (
              <button
                type="button"
                onClick={() => {
                  loadDemoProfile();
                  showToast('Demo Student (Aarav Sharma) loaded!', 'info');
                }}
                className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-violet-500/30 bg-violet-500/10 px-3 py-1.5 text-xs font-medium text-violet-300 transition hover:bg-violet-500/20"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Load Demo
              </button>
            )}

            <Link
              to="/agent"
              className="hidden md:inline-flex items-center gap-1.5 rounded-xl border border-blue-500/30 bg-blue-500/10 px-3 py-1.5 text-xs font-medium text-blue-300 transition hover:bg-blue-500/20"
            >
              <Bot className="h-3.5 w-3.5" />
              AI Agent
            </Link>

            {/* Notifications */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setNotificationsOpen((o) => !o);
                  setProfileMenuOpen(false);
                }}
                aria-label="Notifications"
                aria-expanded={notificationsOpen}
                aria-haspopup="menu"
                className="relative rounded-xl border border-slate-800 bg-slate-900/70 p-2 text-slate-300 transition hover:border-slate-700 hover:text-white"
              >
                <Bell className="h-4 w-4" />
                <span className="animate-subtle-pulse absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-blue-500" />
              </button>

              {notificationsOpen && (
                <div className="animate-scale-in absolute right-0 mt-2 w-80 max-w-[calc(100vw-2rem)] rounded-2xl border border-slate-800 bg-[#0c1324] p-3 shadow-2xl">
                  <div className="mb-2 flex items-center justify-between px-1">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Career Signals
                    </span>
                    <button
                      type="button"
                      onClick={() => setNotificationsOpen(false)}
                      className="text-xs text-slate-500 hover:text-slate-300"
                    >
                      Close
                    </button>
                  </div>
                  <div className="space-y-2">
                    {notifications.map((n) => (
                      <Link
                        key={n.id}
                        to={n.path}
                        onClick={() => setNotificationsOpen(false)}
                        className="block rounded-xl border border-slate-800/80 bg-slate-900/60 p-2.5 transition hover:border-blue-500/40"
                      >
                        <div className="text-xs font-semibold text-slate-100">{n.title}</div>
                        <div className="mt-0.5 text-[11px] text-slate-400">{n.detail}</div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Profile Controls */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setProfileMenuOpen((o) => !o);
                  setNotificationsOpen(false);
                }}
                aria-label="Student profile menu"
                aria-expanded={profileMenuOpen}
                aria-haspopup="menu"
                className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/70 py-1 pl-1.5 pr-2.5 transition hover:border-slate-700"
              >
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-violet-600 text-xs font-bold text-white">
                  {initials}
                </div>
                <span className="hidden max-w-[110px] truncate text-xs font-medium text-slate-200 sm:inline">
                  {state.profile.name || 'Student'}
                </span>
              </button>

              {profileMenuOpen && (
                <div className="animate-scale-in absolute right-0 mt-2 w-64 rounded-2xl border border-slate-800 bg-[#0c1324] p-2.5 shadow-2xl">
                  <div className="border-b border-slate-800 px-3 py-2">
                    <div className="truncate text-sm font-semibold text-white">
                      {state.profile.name || 'Guest Student'}
                    </div>
                    <div className="truncate text-xs text-slate-400">
                      {state.profile.degree} • {state.profile.semesterYear}
                    </div>
                  </div>
                  <div className="mt-1.5 space-y-1.5">
                    <Link
                      to="/identity"
                      onClick={() => setProfileMenuOpen(false)}
                      className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-slate-200 hover:bg-slate-800/80"
                    >
                      <UserCheck className="h-3.5 w-3.5 text-blue-400" />
                      Professional Identity
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        loadDemoProfile();
                        setProfileMenuOpen(false);
                        showToast('Demo Student (Aarav Sharma) loaded!', 'info');
                      }}
                      className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-xs font-medium text-violet-300 hover:bg-slate-800/80"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      Load Demo Student (Aarav)
                    </button>
                    <div className="pt-1">
                      <HoldButton
                        size="sm"
                        holdTime={1300}
                        backgroundColor="#1e1b29"
                        fillColor="#ef4444"
                        textColor="#fda4af"
                        fillTextColor="#ffffff"
                        icon={<RotateCcw className="h-3.5 w-3.5" />}
                        doneLabel="Workspace Reset"
                        className="w-full"
                        onHold={() => {
                          resetAllData();
                          setProfileMenuOpen(false);
                          showToast('Workspace reset to a clean slate.', 'info');
                        }}
                      >
                        Hold to Reset Progress
                      </HoldButton>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Outlet */}
        <main
          id="main-content"
          tabIndex={-1}
          key={location.pathname}
          className="animate-fade-up mx-auto w-full max-w-7xl flex-1 px-4 py-6 outline-none sm:px-6"
        >
          <Outlet />
        </main>
      </div>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </div>
  );
};
