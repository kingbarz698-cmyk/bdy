import React from 'react';

export function StickyContainer({ children, className = '' }: { children: React.ReactNode, className?: string }) {
  return <div className={`relative ${className}`}>{children}</div>;
}

export function StickyStage({ children, className = '' }: { children: React.ReactNode, className?: string }) {
  return (
    <div className={`sticky top-0 h-screen flex flex-col justify-center overflow-hidden ${className}`}>
      {children}
    </div>
  );
}

export function StickyContent({ children, className = '' }: { children: React.ReactNode, className?: string }) {
  return <div className={`relative z-10 ${className}`}>{children}</div>;
}
