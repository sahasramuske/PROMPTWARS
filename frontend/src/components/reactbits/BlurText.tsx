import React from 'react';

interface BlurTextProps {
  text: string;
  className?: string;
  delayMs?: number;
}

export const BlurText: React.FC<BlurTextProps> = ({
  text,
  className = '',
  delayMs = 55,
}) => {
  const words = text.split(' ');

  return (
    <span className={`inline-flex flex-wrap justify-center gap-x-[0.28em] ${className}`}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="animate-blur-in inline-block"
          style={{ animationDelay: `${idx * delayMs}ms` }}
        >
          {word}
        </span>
      ))}
    </span>
  );
};
