import React from 'react';

export const AuroraBackground: React.FC = () => (
  <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
    <div className="aurora-blob-1 absolute -top-28 left-1/4 h-72 w-96 rounded-full bg-blue-600/18 blur-[110px]" />
    <div className="aurora-blob-2 absolute -top-20 right-1/4 h-72 w-96 rounded-full bg-violet-600/16 blur-[110px]" />
  </div>
);
