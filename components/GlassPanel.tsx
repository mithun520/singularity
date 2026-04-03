import React from 'react';

export function GlassPanel({ children, className = '' }: { children: React.ReactNode, className?: string }) {
  return (
    <div className={`glass glow-hover rounded-2xl p-6 ${className}`}>
      {children}
    </div>
  );
}
