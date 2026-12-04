import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Home, LayoutDashboard } from 'lucide-react';

/**
 * Accessible 404 fallback page for unmatched routes.
 */
export const NotFoundPage: React.FC = () => {
  return (
    <main className="bg-grid-pattern flex min-h-screen items-center justify-center bg-[#050811] p-6 text-slate-100">
      <div className="glass-card max-w-md rounded-2xl p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/15 text-blue-400 ring-1 ring-blue-500/30">
          <Compass className="h-6 w-6" aria-hidden="true" />
        </div>
        <h1 className="mt-4 text-2xl font-bold text-white">Page Not Found</h1>
        <p className="mt-2 text-sm text-slate-400">
          That CareerOS route does not exist. Jump back to your workspace or start from home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-500"
          >
            <LayoutDashboard className="h-3.5 w-3.5" aria-hidden="true" />
            Open Dashboard
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-semibold text-slate-200 transition hover:bg-slate-800"
          >
            <Home className="h-3.5 w-3.5" aria-hidden="true" />
            Home
          </Link>
        </div>
      </div>
    </main>
  );
};
