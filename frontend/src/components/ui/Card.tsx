import React from 'react';
import { SpotlightCard } from '../reactbits/SpotlightCard';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export const Card: React.FC<CardProps> = ({ children, className = '', hover = false }) => {
  if (hover) {
    return (
      <SpotlightCard className={`glass-card-hover p-5 ${className}`}>
        {children}
      </SpotlightCard>
    );
  }

  return (
    <div className={`glass-card rounded-2xl p-5 ${className}`}>
      {children}
    </div>
  );
};
