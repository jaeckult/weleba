'use client';

import { useEffect, useRef, ReactNode } from 'react';

interface ConstructionScrollSectionProps {
  children: ReactNode;
  className?: string;
  bgClass?: 'light' | 'gray' | 'dark' | 'blue' | 'none';
  id?: string;
  backgroundText?: string;
}

/**
 * ConstructionScrollSection
 * 
 * Section that "constructs" as user scrolls:
 * - Elements fade in and slide up progressively
 * - Background text builds character by character
 * - Content reveals in stages (staggered)
 * - All animations linked directly to scroll position
 */
export default function ConstructionScrollSection({
  children,
  className = '',
  bgClass = 'none',
  id,
  backgroundText,
}: ConstructionScrollSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgTextRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const bgText = bgTextRef.current;
    const content = contentRef.current;
    if (!section) return;

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (prefersReducedMotion) {
      // Show everything immediately
      if (bgText) bgText.classList.add('is-visible');
      if (content) content.classList.add('is-visible');
      return;
    }

    /**
     * Update construction progress based on scroll position
     * Scroll position directly controls animation progress
     */
    const updateConstructionProgress = () => {
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      
      // Calculate scroll progress for this section
      // 0 = section entering from bottom
      // 1 = section at top of viewport
      const scrollProgress = Math.max(0, Math.min(1, 
        1 - (rect.top / viewportHeight)
      ));

      // Update CSS custom property for scroll-linked animations
      section.style.setProperty('--scroll-progress', scrollProgress.toString());

      // Background text construction (character by character reveal)
      if (bgText && backgroundText) {
        const textProgress = Math.max(0, Math.min(1, scrollProgress * 1.5));
        bgText.style.setProperty('--text-progress', textProgress.toString());
        
        // Activate background text when section is 30% scrolled
        // Smoothly fade in/out based on scroll direction
        if (scrollProgress > 0.3 && scrollProgress < 1.2) {
          bgText.classList.add('is-visible');
          bgText.classList.remove('is-leaving');
        } else if (scrollProgress <= 0.3) {
          // Scrolling back up - add leaving state
          bgText.classList.remove('is-visible');
          bgText.classList.add('is-leaving');
        } else {
          // Scrolling down past section
          bgText.classList.remove('is-visible');
          bgText.classList.remove('is-leaving');
        }
      }

      // Content construction (staggered reveal)
      if (content) {
        // Start revealing content when section is 20% scrolled
        // Reverse animation when scrolling back
        if (scrollProgress > 0.2 && scrollProgress < 1.3) {
          content.classList.add('is-visible');
          content.classList.remove('is-leaving');
        } else if (scrollProgress <= 0.2) {
          // Scrolling back up - add leaving state
          content.classList.remove('is-visible');
          content.classList.add('is-leaving');
        } else {
          // Scrolling down past section
          content.classList.remove('is-visible');
          content.classList.remove('is-leaving');
        }
      }

      // Find and animate all construction elements progressively
      const constructionSelectors = [
        '.construction-item',
        '.construction-card',
        '.construction-image',
        '.construction-heading',
        '.construction-text',
        '.construction-button',
        '.construction-icon',
        '.construction-grid'
      ];
      
      constructionSelectors.forEach(selector => {
        const elements = section.querySelectorAll(selector);
        elements.forEach((element, index) => {
          // Stagger animations based on element index and type
          const baseDelay = selector === '.construction-grid' ? 0.1 : 0.05;
          const elementDelay = index * baseDelay;
          const elementProgress = Math.max(0, scrollProgress - elementDelay);
          
          if (elementProgress > 0.15) {
            element.classList.add('is-constructed');
            element.classList.remove('is-deconstructing');
          } else if (elementProgress <= 0.05) {
            // Scrolling back - reverse animation
            element.classList.remove('is-constructed');
            element.classList.add('is-deconstructing');
          } else {
            element.classList.remove('is-constructed');
            element.classList.remove('is-deconstructing');
          }
        });
      });
    };

    // Initial update
    updateConstructionProgress();

    // Update on scroll with RAF for smooth performance
    const handleScroll = () => {
      requestAnimationFrame(updateConstructionProgress);
    };

    // Listen to scroll
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Also listen to container scroll if exists
    const container = section.closest('.construction-scroll-container');
    if (container) {
      container.addEventListener('scroll', handleScroll, { passive: true });
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (container) {
        container.removeEventListener('scroll', handleScroll);
      }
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
      className={`construction-scroll-section ${bgClassName} ${className}`}
    >
      {/* Background decorative text - constructs as you scroll */}
      {backgroundText && (
        <div
          ref={bgTextRef}
          className="construction-bg-text"
          aria-hidden="true"
          data-text={backgroundText}
        >
          {backgroundText}
        </div>
      )}

      {/* Section content - reveals progressively */}
      <div ref={contentRef} className="construction-section-content">
        {children}
      </div>
    </section>
  );
}
