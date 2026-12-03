import React from 'react';

interface ReadinessRingProps {
  score: number;
  size?: number;
  strokeWidth?: number;
  label?: string;
}

export const ReadinessRing: React.FC<ReadinessRingProps> = ({
  score,
  size = 112,
  strokeWidth = 9,
  label = 'Readiness',
}) => {
  const clamped = Math.max(0, Math.min(100, Math.round(score)));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (clamped / 100) * circumference;

  const tierLabel =
    clamped >= 75 ? 'Internship Ready' : clamped >= 45 ? 'Building Momentum' : 'Getting Started';

  return (
    <div className="flex flex-col items-center">
      <div
        role="img"
        aria-label={`${label}: ${clamped}%, ${tierLabel}`}
        className="relative flex items-center justify-center"
        style={{ width: size, height: size }}
      >
        <svg aria-hidden="true" className="-rotate-90" width={size} height={size}>
          <defs>
            <linearGradient id="readinessGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#8b5cf6" />
            </linearGradient>
          </defs>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="transparent"
            stroke="rgba(30, 41, 59, 0.9)"
            strokeWidth={strokeWidth}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="transparent"
            stroke="url(#readinessGrad)"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-700 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-mono text-2xl font-bold text-white">{clamped}%</span>
          <span className="text-[10px] font-medium uppercase tracking-wider text-slate-400">
            {label}
          </span>
        </div>
      </div>
      <span className="mt-2 rounded-full border border-blue-500/25 bg-blue-500/10 px-2.5 py-0.5 text-[11px] font-medium text-blue-300">
        {tierLabel}
      </span>
    </div>
  );
};
