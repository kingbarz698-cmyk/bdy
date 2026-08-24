'use client';
import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function Parallax({ 
  children, 
  className = '', 
  speed = 0.5, 
  maxOffset = 40,
  as: Component = 'div'
}: { 
  children: React.ReactNode; 
  className?: string; 
  speed?: number; 
  maxOffset?: number;
  as?: React.ElementType;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    let rafId: number;
    const handleScroll = () => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const viewportCenter = window.innerHeight / 2;
      const elementCenter = rect.top + rect.height / 2;
      const distanceFromCenter = elementCenter - viewportCenter;
      
      // Only calculate if element is near viewport
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        let calculatedOffset = distanceFromCenter * speed * 0.1;
        
        // Clamp to maxOffset
        if (calculatedOffset > maxOffset) calculatedOffset = maxOffset;
        if (calculatedOffset < -maxOffset) calculatedOffset = -maxOffset;
        
        setOffset(calculatedOffset);
      }
      rafId = requestAnimationFrame(handleScroll);
    };

    rafId = requestAnimationFrame(handleScroll);
    return () => cancelAnimationFrame(rafId);
  }, [prefersReducedMotion, speed, maxOffset]);

  return (
    <Component 
      ref={ref} 
      className={className} 
      style={{ 
        transform: prefersReducedMotion ? 'none' : `translateY(${offset}px)`,
        willChange: 'transform'
      }}
    >
      {children}
    </Component>
  );
}
