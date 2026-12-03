import React from 'react';

interface ProgressBarProps {
  value: number;
  label?: string;
  showPercent?: boolean;
  colorClass?: string;
  size?: 'sm' | 'md';
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  label,
  showPercent = true,
  colorClass = 'from-blue-500 to-violet-500',
  size = 'md',
}) => {
  const clamped = Math.max(0, Math.min(100, Math.round(value)));
  const height = size === 'sm' ? 'h-1.5' : 'h-2.5';

  return (
    <div className="w-full">
      {(label || showPercent) && (
        <div className="mb-1.5 flex items-center justify-between text-xs">
          {label ? <span className="font-medium text-slate-300">{label}</span> : <span />}
          {showPercent && <span className="font-mono text-slate-400">{clamped}%</span>}
        </div>
      )}
      <div
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label || 'Progress'}
        className={`w-full overflow-hidden rounded-full bg-slate-800/90 ${height}`}
      >
        <div
          className={`${height} rounded-full bg-gradient-to-r ${colorClass} transition-all duration-300`}
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
};
