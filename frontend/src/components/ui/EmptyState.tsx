import React from 'react';
import { LucideIcon } from 'lucide-react';
import { Link } from 'react-router-dom';

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  actionLabel?: string;
  actionPath?: string;
  onAction?: () => void;
  secondaryLabel?: string;
  onSecondaryAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon: Icon,
  title,
  description,
  actionLabel,
  actionPath,
  onAction,
  secondaryLabel,
  onSecondaryAction,
}) => (
  <div className="glass-card flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-700/70 px-6 py-12 text-center">
    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 ring-1 ring-blue-500/20">
      <Icon className="h-6 w-6" />
    </div>
    <h3 className="text-base font-semibold text-slate-100">{title}</h3>
    <p className="mt-1.5 max-w-md text-sm text-slate-400">{description}</p>
    {(actionLabel || secondaryLabel) && (
      <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
        {actionLabel && actionPath && (
          <Link
            to={actionPath}
            className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-500"
          >
            {actionLabel}
          </Link>
        )}
        {actionLabel && onAction && !actionPath && (
          <button
            type="button"
            onClick={onAction}
            className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-500"
          >
            {actionLabel}
          </button>
        )}
        {secondaryLabel && onSecondaryAction && (
          <button
            type="button"
            onClick={onSecondaryAction}
            className="rounded-xl border border-slate-700 bg-slate-900/70 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-slate-600 hover:bg-slate-800"
          >
            {secondaryLabel}
          </button>
        )}
      </div>
    )}
  </div>
);
