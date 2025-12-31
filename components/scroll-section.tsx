'use client';

import { useEffect, useRef, ReactNode } from 'react';

interface ScrollSectionProps {
  children: ReactNode;
  className?: string;
  bgClass?: 'light' | 'gray' | 'dark' | 'blue' | 'none';
  animate?: boolean;
  id?: string;
}

/**
 * ScrollSection Component
 * 
 * A full-viewport section that snaps to view during scroll.
 * Uses IntersectionObserver for entrance animations.
 * 
 * Props:
 * - children: Content to display in the section
 * - className: Additional CSS classes
 * - bgClass: Predefined background gradient ('light', 'gray', 'dark', 'blue', 'none')
 * - animate: Enable entrance animation (default: true)
 * - id: Section ID for navigation
 */
export default function ScrollSection({
  children,
  className = '',
  bgClass = 'none',
  animate = true,
  id,
}: ScrollSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    // Skip animation setup if disabled or reduced motion is preferred
    if (!animate) return;
    
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const section = sectionRef.current;
    if (!section) return;

    // IntersectionObserver for entrance animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      {
        threshold: 0.2, // Trigger when 20% of section is visible
        rootMargin: '0px 0px -10% 0px', // Slight offset for better timing
      }
    );

    observer.observe(section);

    return () => {
      if (section) {
        observer.unobserve(section);
      }
    };
  }, [animate]);

  // Map background class to CSS class
  const bgClassMap = {
    light: 'section-bg-light',
    gray: 'section-bg-gray',
    dark: 'section-bg-dark',
    blue: 'section-bg-blue',
    none: '',
  };

  const bgClassName = bgClassMap[bgClass];
  const animateClassName = animate ? 'scroll-section-animate' : '';

  return (
    <section
      ref={sectionRef}
      id={id}
      className={`scroll-section ${bgClassName} ${animateClassName} ${className}`}
    >
      {children}
    </section>
  );
}
