'use client';
import { useState, useEffect, useRef } from 'react';

export function useInView(options: IntersectionObserverInit & { triggerOnce?: boolean } = { threshold: 0.1, triggerOnce: true }) {
  const ref = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const currentRef = ref.current;
    if (!currentRef) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true);
        if (options.triggerOnce !== false) {
          observer.unobserve(currentRef);
        }
      } else if (options.triggerOnce === false) {
        setIsInView(false);
      }
    }, options);

    observer.observe(currentRef);
    return () => observer.disconnect();
  }, [options.threshold, options.root, options.rootMargin, options.triggerOnce]);

  return { ref, isInView };
}
