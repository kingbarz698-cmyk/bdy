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

    let ticking = false;

    const update = () => {
      ticking = false;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      // Only calculate if element is near viewport
      if (rect.top < window.innerHeight + 100 && rect.bottom > -100) {
        const viewportCenter = window.innerHeight / 2;
        const elementCenter = rect.top + rect.height / 2;
        const distanceFromCenter = elementCenter - viewportCenter;
        let calculatedOffset = distanceFromCenter * speed * 0.1;
        if (calculatedOffset > maxOffset) calculatedOffset = maxOffset;
        if (calculatedOffset < -maxOffset) calculatedOffset = -maxOffset;
        setOffset(calculatedOffset);
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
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
