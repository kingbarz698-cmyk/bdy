'use client';
import { TextReveal } from '@/components/interaction/TextReveal';
import { useEffect, useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { FloatingAccents } from '@/components/decoration/FloatingAccents';

export function CoverSection({ date }: { date: string }) {
  const [scrollY, setScrollY] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    
    // Initial read
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Calculate parallax and fade
  const opacity = prefersReducedMotion ? 1 : Math.max(1 - scrollY / 400, 0);
  const translateY = prefersReducedMotion ? 0 : scrollY * 0.4;

  return (
    <section className="h-[100dvh] w-full fixed inset-0 z-0 bg-cream pointer-events-none flex flex-col items-center justify-center overflow-hidden">
      <FloatingAccents tone="onLight" layout={2} />

      <div 
        className="flex flex-col items-center justify-center w-full h-full"
        style={{ 
          opacity,
          transform: `translateY(${translateY}px)`,
          willChange: 'opacity, transform'
        }}
      >
        <TextReveal>
          <div className="font-dm text-sm md:text-base tracking-[0.4em] text-navy uppercase">
            {date}
          </div>
        </TextReveal>
        
        <div className="absolute bottom-16 flex flex-col items-center gap-6 opacity-80">
          <span className="type-meta text-muted text-[10px] tracking-widest uppercase">Scroll to Open</span>
          <div className="w-px h-16 bg-rule relative overflow-hidden">
             <div className="w-full h-1/2 bg-navy absolute top-0 left-0 animate-scroll-down"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
