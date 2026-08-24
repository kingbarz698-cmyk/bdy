import React from 'react';

export function HorizontalScroll({ 
  children, 
  className = '',
  snap = true 
}: { 
  children: React.ReactNode; 
  className?: string;
  snap?: boolean;
}) {
  return (
    <div className={`flex overflow-x-auto hide-scrollbar overscroll-x-contain ${snap ? 'snap-x snap-mandatory' : ''} ${className}`}>
      {children}
    </div>
  );
}
