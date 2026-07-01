import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
}

export const Card: React.FC<CardProps> = ({ children, className = '', hoverEffect = false }) => {
  const baseClasses = 'glass-panel p-6 rounded-2xl relative overflow-hidden transition-all duration-300';
  const hoverClasses = hoverEffect ? 'hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] dark:hover:shadow-[0_0_20px_rgba(59,130,246,0.15)] group' : '';

  return (
    <div className={`${baseClasses} ${hoverClasses} ${className}`}>
      {hoverEffect && (
        <div className="absolute -inset-1 bg-gradient-premium opacity-0 group-hover:opacity-10 transition-opacity duration-500 blur-xl pointer-events-none"></div>
      )}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};
