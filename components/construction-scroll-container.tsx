'use client';

import { ReactNode } from 'react';

interface ConstructionScrollContainerProps {
  children: ReactNode;
}

/**
 * ConstructionScrollContainer
 * 
 * Natural, continuous scrolling where the page "constructs" as you scroll.
 * Includes scroll snap points for grouped section viewing.
 * Elements build, reveal, and animate based on scroll position.
 */
export default function ConstructionScrollContainer({ children }: ConstructionScrollContainerProps) {
  return (
    <div className="construction-scroll-container">
      {children}
    </div>
  );
}
