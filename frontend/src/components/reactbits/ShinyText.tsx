import React from 'react';

interface ShinyTextProps {
  text: string;
  className?: string;
}

export const ShinyText: React.FC<ShinyTextProps> = ({ text, className = '' }) => (
  <span className={`shiny-text inline-block ${className}`}>{text}</span>
);
