import React from 'react';
import { Link } from 'react-router-dom';
import { RotateCcw, Sparkles, UserCheck } from 'lucide-react';
import HoldButton from '../reactbits/HoldButton';

export interface NotificationSignal {
  id: string;
  title: string;
  detail: string;
  path: string;
}

interface NotificationsPopoverProps {
  open: boolean;
  notifications: NotificationSignal[];
  onClose: () => void;
}

/**
 * Dropdown showing dynamic CareerOS signals and reminders.
 */
export const NotificationsPopover: React.FC<NotificationsPopoverProps> = ({
  open,
  notifications,
  onClose,
}) => {
  if (!open) return null;

  return (
    <div
      role="menu"
      aria-label="Career signals"
      className="animate-scale-in absolute right-0 mt-2 w-80 max-w-[calc(100vw-2rem)] rounded-2xl border border-slate-800 bg-[#0c1324] p-3 shadow-2xl"
    >
      <div className="mb-2 flex items-center justify-between px-1">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          Career Signals
        </span>
        <button
          type="button"
          onClick={onClose}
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
            onClick={onClose}
            className="block rounded-xl border border-slate-800/80 bg-slate-900/60 p-2.5 transition hover:border-blue-500/40"
          >
            <div className="text-xs font-semibold text-slate-100">{n.title}</div>
            <div className="mt-0.5 text-[11px] text-slate-400">{n.detail}</div>
          </Link>
        ))}
      </div>
    </div>
  );
};

interface ProfilePopoverProps {
  open: boolean;
  name: string;
  degree: string;
  semesterYear: string;
  onClose: () => void;
  onLoadDemo: () => void;
  onResetWorkspace: () => void;
}

/**
 * Dropdown menu with quick access to Professional Identity, Demo loading, and safe reset.
 */
export const ProfilePopover: React.FC<ProfilePopoverProps> = ({
  open,
  name,
  degree,
  semesterYear,
  onClose,
  onLoadDemo,
  onResetWorkspace,
}) => {
  if (!open) return null;

  return (
    <div
      role="menu"
      aria-label="Student profile actions"
      className="animate-scale-in absolute right-0 mt-2 w-64 rounded-2xl border border-slate-800 bg-[#0c1324] p-2.5 shadow-2xl"
    >
      <div className="border-b border-slate-800 px-3 py-2">
        <div className="truncate text-sm font-semibold text-white">{name || 'Guest Student'}</div>
        <div className="truncate text-xs text-slate-400">
          {degree} • {semesterYear}
        </div>
      </div>
      <div className="mt-1.5 space-y-1.5">
        <Link
          to="/identity"
          onClick={onClose}
          className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-slate-200 hover:bg-slate-800/80"
        >
          <UserCheck className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
          Professional Identity
        </Link>
        <button
          type="button"
          onClick={onLoadDemo}
          className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-xs font-medium text-violet-300 hover:bg-slate-800/80"
        >
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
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
            onHold={onResetWorkspace}
          >
            Hold to Reset Progress
          </HoldButton>
        </div>
      </div>
    </div>
  );
};
