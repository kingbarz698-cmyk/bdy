import React from 'react';

export function StackingCard({ 
  children, 
  index, 
  className = '' 
}: { 
  children: React.ReactNode; 
  index: number; 
  className?: string;
}) {
  // Base offset is 10vh, each subsequent card stacks 24px below the previous one
  return (
    <div 
      className={`sticky origin-top ${className}`} 
      style={{ 
        top: `calc(10vh + ${index * 24}px)`,
        // Optional subtle scaling if desired, but pure CSS sticky is safest
      }}
    >
      {children}
    </div>
  );
}
