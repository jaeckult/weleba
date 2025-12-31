'use client';

import { useEffect, useRef, ReactNode } from 'react';

interface ResistanceScrollSectionProps {
  children: ReactNode;
  className?: string;
  bgClass?: 'light' | 'gray' | 'dark' | 'blue' | 'none';
  id?: string;
  backgroundText?: string; // Large decorative background text
}

/**
 * ResistanceScrollSection
 * 
 * A full-viewport section with sequential background text:
 * - Background text invisible by default
 * - Only visible when section is the active snapped section
 * - Clean entry/exit animations with no overlap
 * - Proper layering with z-index isolation
 */
export default function ResistanceScrollSection({
  children,
  className = '',
  bgClass = 'none',
  id,
  backgroundText,
}: ResistanceScrollSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgTextRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const bgText = bgTextRef.current;
    if (!section) return;

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /**
     * Sequential background text visibility using IntersectionObserver
     * Only show background text when section is the active snapped section
     */
    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (!bgText || !backgroundText) return;

        // Section is active when it's fully in view (snapped)
        const isActive = entry.isIntersecting && entry.intersectionRatio > 0.8;
        
        if (isActive) {
          // Remove exiting class and add active class
          bgText.classList.remove('is-exiting');
          bgText.classList.add('is-active');
        } else if (entry.intersectionRatio > 0) {
          // Section is partially visible (transitioning)
          bgText.classList.remove('is-active');
          bgText.classList.add('is-exiting');
        } else {
          // Section is completely out of view
          bgText.classList.remove('is-active', 'is-exiting');
        }
      });
    };

    // Create IntersectionObserver for section visibility
    const observer = new IntersectionObserver(observerCallback, {
      threshold: [0, 0.5, 0.8, 1.0], // Multiple thresholds for smooth transitions
      rootMargin: '0px',
    });

    observer.observe(section);

    /**
     * Update section scale/opacity based on scroll position
     */
    const updateSectionTransform = () => {
      if (!section || prefersReducedMotion) return;

      const rect = section.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      
      // Calculate how much of the section is visible
      const visibleTop = Math.max(0, rect.top);
      const visibleBottom = Math.min(viewportHeight, rect.bottom);
      const visibleHeight = Math.max(0, visibleBottom - visibleTop);
      const visibilityRatio = visibleHeight / viewportHeight;

      // Scale: 0.96 when not visible, 1.0 when fully visible
      const minScale = 0.96;
      const maxScale = 1.0;
      const scale = minScale + (maxScale - minScale) * visibilityRatio;

      // Opacity: 0.3 when not visible, 1.0 when fully visible
      const minOpacity = 0.3;
      const maxOpacity = 1.0;
      const opacity = minOpacity + (maxOpacity - minOpacity) * visibilityRatio;

      // Apply transforms
      section.style.transform = `scale(${scale})`;
      section.style.opacity = `${opacity}`;
    };

    // Initial update
    if (!prefersReducedMotion) {
      updateSectionTransform();
    } else {
      // For reduced motion, just set section to visible
      section.style.transform = 'scale(1)';
      section.style.opacity = '1';
    }

    // Update on scroll (using passive listener for performance)
    const handleScroll = () => {
      if (!prefersReducedMotion) {
        requestAnimationFrame(updateSectionTransform);
      }
    };

    // Listen to scroll on the container
    const container = section.closest('.resistance-scroll-container');
    if (container) {
      container.addEventListener('scroll', handleScroll, { passive: true });
      
      return () => {
        observer.disconnect();
        container.removeEventListener('scroll', handleScroll);
      };
    }

    // Fallback to window scroll
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, [backgroundText]);

  // Map background class to CSS class
  const bgClassMap = {
    light: 'section-bg-light',
    gray: 'section-bg-gray',
    dark: 'section-bg-dark',
    blue: 'section-bg-blue',
    none: '',
  };

  const bgClassName = bgClassMap[bgClass];

  return (
    <section
      ref={sectionRef}
      id={id}
      className={`resistance-scroll-section ${bgClassName} ${className}`}
    >
      {/* Background decorative text */}
      {backgroundText && (
        <div
          ref={bgTextRef}
          className="resistance-bg-text"
          aria-hidden="true"
        >
          {backgroundText}
        </div>
      )}

      {/* Section content */}
      <div className="resistance-section-content">
        {children}
      </div>
    </section>
  );
}
