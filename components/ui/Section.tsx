import React from 'react';
import { Container } from './Container';

export function Section({ 
  children, 
  className = '',
  container = true,
}: { 
  children: React.ReactNode; 
  className?: string;
  container?: boolean;
}) {
  const content = container ? <Container>{children}</Container> : children;
  
  return (
    <section className={`py-section-y ${className}`}>
      {content}
    </section>
  );
}
