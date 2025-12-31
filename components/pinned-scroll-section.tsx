'use client';

import { useEffect, useRef, ReactNode } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface PinnedScrollStep {
  id: string;
  content: ReactNode;
  backgroundText?: string;
}

interface PinnedScrollSectionProps {
  id: string;
  steps: PinnedScrollStep[];
  bgClass?: 'light' | 'gray' | 'dark' | 'blue' | 'none';
  className?: string;
}

/**
 * PinnedScrollSection
 * 
 * A section that pins to the viewport and reveals content progressively as you scroll.
 * 
 * Behavior:
 * - Section locks in place when it enters viewport
 * - Scrolling advances through internal steps (not page scroll)
 * - Each step fades in/out with smooth transitions
 * - After all steps complete, section unpins and continues normal scroll
 * 
 * Features:
 * - One step visible at a time
 * - Smooth fade + scale transitions
 * - Background text updates per step
 * - Respects prefers-reduced-motion
 * - Clean forward/backward navigation
 */
export default function PinnedScrollSection({
  id,
  steps,
  bgClass = 'none',
  className = '',
}: PinnedScrollSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stepsRef = useRef<HTMLDivElement[]>([]);
  const bgTextsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || steps.length === 0) return;

    // Check for reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (prefersReducedMotion) {
      // Show first step immediately, no animations
      if (stepsRef.current[0]) {
        stepsRef.current[0].style.opacity = '1';
        stepsRef.current[0].style.transform = 'none';
      }
      return;
    }

    // Create timeline for step transitions
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: () => `+=${steps.length * 100}%`, // Each step takes 100vh of scroll
        pin: true,
        scrub: 1, // Smooth scrubbing
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    });

    // Animate through each step
    stepsRef.current.forEach((step, index) => {
      const bgText = bgTextsRef.current[index];
      
      // Find construction elements within this step
      const constructionElements = step.querySelectorAll(
        '.construction-card, .construction-heading, .construction-text, .construction-button, .construction-icon, .construction-grid'
      );
      
      if (index === 0) {
        // First step: fade in at start
        tl.fromTo(
          step,
          { opacity: 0, scale: 0.95, y: 40 },
          { opacity: 1, scale: 1, y: 0, duration: 0.5, ease: 'power2.out' },
          0
        );
        
        if (bgText) {
          tl.fromTo(
            bgText,
            { opacity: 0, scale: 0.98 },
            { opacity: 0.1, scale: 1, duration: 0.5, ease: 'power2.out' },
            0
          );
        }
        
        // Animate construction elements within first step
        constructionElements.forEach((el, elIndex) => {
          tl.add(() => el.classList.add('is-constructed'), 0.3 + (elIndex * 0.1));
        });
      } else {
        const prevStep = stepsRef.current[index - 1];
        const prevBgText = bgTextsRef.current[index - 1];
        const prevConstructionElements = prevStep.querySelectorAll(
          '.construction-card, .construction-heading, .construction-text, .construction-button, .construction-icon, .construction-grid'
        );
        
        // Remove construction classes from previous step
        prevConstructionElements.forEach((el) => {
          tl.add(() => el.classList.remove('is-constructed'), index);
        });
        
        // Fade out previous step
        tl.to(
          prevStep,
          { opacity: 0, scale: 0.95, y: -40, duration: 0.3, ease: 'power2.in' },
          index
        );
        
        if (prevBgText) {
          tl.to(
            prevBgText,
            { opacity: 0, scale: 0.98, duration: 0.3, ease: 'power2.in' },
            index
          );
        }
        
        // Fade in current step
        tl.fromTo(
          step,
          { opacity: 0, scale: 0.95, y: 40 },
          { opacity: 1, scale: 1, y: 0, duration: 0.4, ease: 'power2.out' },
          index + 0.2
        );
        
        if (bgText) {
          tl.fromTo(
            bgText,
            { opacity: 0, scale: 0.98 },
            { opacity: 0.1, scale: 1, duration: 0.4, ease: 'power2.out' },
            index + 0.2
          );
        }
        
        // Animate construction elements within current step
        constructionElements.forEach((el, elIndex) => {
          tl.add(() => el.classList.add('is-constructed'), index + 0.5 + (elIndex * 0.1));
        });
      }
    });

    // Cleanup
    return () => {
      tl.kill();
      ScrollTrigger.getAll().forEach(trigger => {
        if (trigger.vars.trigger === section) {
          trigger.kill();
        }
      });
    };
  }, [steps]);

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
      className={`pinned-scroll-section ${bgClassName} ${className}`}
      data-pinned="true"
    >
      {/* Steps container */}
      <div className="pinned-steps-container">
        {steps.map((step, index) => (
          <div key={step.id}>
            {/* Background text for this step */}
            {step.backgroundText && (
              <div
                ref={(el) => {
                  if (el) bgTextsRef.current[index] = el;
                }}
                className="pinned-bg-text"
                aria-hidden="true"
              >
                {step.backgroundText}
              </div>
            )}

            {/* Step content */}
            <div
              ref={(el) => {
                if (el) stepsRef.current[index] = el;
              }}
              className="pinned-step"
              data-step={index}
            >
              {step.content}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
