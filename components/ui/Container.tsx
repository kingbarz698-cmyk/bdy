import React from 'react';

export function Container({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`w-full max-w-page mx-auto px-gutter md:px-gutter-md lg:px-gutter-lg ${className}`}>
      {children}
    </div>
  );
}
