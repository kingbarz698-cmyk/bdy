'use client';
import React from 'react';
import { useInView } from '@/hooks/useInView';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function ImageReveal({ 
  children, 
  className = '', 
  delay = 0,
  immediate = false
}: { 
  children: React.ReactNode; 
  className?: string; 
  delay?: number;
  immediate?: boolean;
}) {
  const { ref, isInView } = useInView({ threshold: 0.1 });
  const prefersReducedMotion = useReducedMotion();

  const containerStyle = prefersReducedMotion || immediate ? {} : {
    opacity: isInView ? 1 : 0,
    transform: isInView ? 'translateY(0)' : 'translateY(30px)',
    transition: `opacity 900ms cubic-bezier(0.2, 0.8, 0.2, 1) ${delay}ms, transform 900ms cubic-bezier(0.2, 0.8, 0.2, 1) ${delay}ms`,
  };

  const innerStyle = prefersReducedMotion || immediate ? {} : {
    transform: isInView ? 'scale(1)' : 'scale(1.05)',
    transition: `transform 1200ms cubic-bezier(0.2, 0.8, 0.2, 1) ${delay}ms`,
  };

  return (
    <div ref={ref} className={className} style={containerStyle}>
      <div className="w-full h-full origin-center" style={innerStyle}>
        {children}
      </div>
    </div>
  );
}
