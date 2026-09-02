'use client';
import React from 'react';
import { useInView } from '@/hooks/useInView';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function TextReveal({ 
  children, 
  className = '', 
  delay = 0,
  immediate = false,
  as: Component = 'div'
}: { 
  children: React.ReactNode; 
  className?: string; 
  delay?: number;
  immediate?: boolean;
  as?: React.ElementType;
}) {
  const { ref, isInView } = useInView({ threshold: 0.2 });
  const prefersReducedMotion = useReducedMotion();

  const style = prefersReducedMotion || immediate ? {} : {
    opacity: isInView ? 1 : 0,
    transform: isInView ? 'translateY(0)' : 'translateY(20px)',
    transition: `opacity 700ms cubic-bezier(0.2, 0.8, 0.2, 1) ${delay}ms, transform 700ms cubic-bezier(0.2, 0.8, 0.2, 1) ${delay}ms`,
  };

  return (
    <Component ref={ref} className={className} style={style}>
      {children}
    </Component>
  );
}
