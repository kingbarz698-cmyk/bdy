'use client';
import { useState, useEffect, useRef } from 'react';

export function useScrollProgress<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T>(null);
  
  // Normalized progress (0 to 1) of the element within the viewport
  // 0: Element's top edge just entered the bottom of the viewport
  // 1: Element's bottom edge just left the top of the viewport
  const [progress, setProgress] = useState(0);
  
  // Absolute scroll position in pixels
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let ticking = false;

    const updateScroll = () => {
      setScrollY(window.scrollY);
      
      if (ref.current) {
        const rect = ref.current.getBoundingClientRect();
        const vh = window.innerHeight;
        
        const totalDistance = vh + rect.height;
        const scrolledDistance = vh - rect.top;
        
        const rawProgress = scrolledDistance / totalDistance;
        setProgress(Math.max(0, Math.min(1, rawProgress)));
      }
      
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScroll);
        ticking = true;
      }
    };

    // Initial calculation
    updateScroll();

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return { ref, progress, scrollY };
}
