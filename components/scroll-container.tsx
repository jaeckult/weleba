'use client';

import { ReactNode } from 'react';

interface ScrollContainerProps {
  children: ReactNode;
}

/**
 * ScrollContainer Component
 * 
 * Wraps the entire page content with scroll snap behavior.
 * Each child ScrollSection will snap to the viewport during scroll.
 * 
 * Features:
 * - CSS scroll-snap-type: y mandatory for vertical snapping
 * - Smooth scroll behavior (respects prefers-reduced-motion)
 * - Full viewport height container
 */
export default function ScrollContainer({ children }: ScrollContainerProps) {
  return (
    <div className="scroll-snap-container">
      {children}
    </div>
  );
}
