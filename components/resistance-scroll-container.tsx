'use client';

import { useEffect, useRef, ReactNode } from 'react';

interface ResistanceScrollContainerProps {
  children: ReactNode;
}

/**
 * ResistanceScrollContainer
 * 
 * Implements intentional, resistance-based scrolling where:
 * - Scroll speed is dampened (slower than default)
 * - Upward scrolling has more resistance than downward
 * - Prevents rapid or accidental scrolling
 * - Snaps decisively to sections
 */
export default function ResistanceScrollContainer({ children }: ResistanceScrollContainerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollTargetRef = useRef<number>(0);
  const currentScrollRef = useRef<number>(0);
  const isScrollingRef = useRef<boolean>(false);
  const animationFrameRef = useRef<number | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return; // Skip custom scroll behavior

    // Scroll resistance configuration
    const DOWNWARD_RESISTANCE = 1.5; // Lower = more resistance (slower scroll)
    const UPWARD_RESISTANCE = 0.7; // Even more resistance for upward scroll
    const SMOOTHING = 0.15; // Lower = smoother but slower response
    const SNAP_THRESHOLD = 50; // Distance from section edge to trigger snap

    let lastWheelTime = 0;
    const WHEEL_DEBOUNCE = 50; // ms between wheel events to process

    /**
     * Smooth scroll animation using requestAnimationFrame
     */
    const smoothScroll = () => {
      if (!container) return;

      const diff = scrollTargetRef.current - currentScrollRef.current;
      
      if (Math.abs(diff) > 0.5) {
        currentScrollRef.current += diff * SMOOTHING;
        container.scrollTop = currentScrollRef.current;
        animationFrameRef.current = requestAnimationFrame(smoothScroll);
      } else {
        currentScrollRef.current = scrollTargetRef.current;
        container.scrollTop = currentScrollRef.current;
        isScrollingRef.current = false;
        
        // Snap to nearest section after scroll stops
        snapToNearestSection();
      }
    };

    /**
     * Snap to the nearest section boundary
     */
    const snapToNearestSection = () => {
      if (!container) return;

      const sections = container.querySelectorAll('.resistance-scroll-section');
      const containerHeight = container.clientHeight;
      const currentScroll = container.scrollTop;

      let closestSection: Element | null = null;
      let minDistance = Infinity;

      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        const sectionTop = section.getBoundingClientRect().top + currentScroll - container.getBoundingClientRect().top;
        const distance = Math.abs(currentScroll - sectionTop);

        if (distance < minDistance) {
          minDistance = distance;
          closestSection = section;
        }
      });

      if (closestSection && minDistance > SNAP_THRESHOLD) {
        const section = closestSection as Element;
        const rect = section.getBoundingClientRect();
        const sectionTop = section.getBoundingClientRect().top + currentScroll - container.getBoundingClientRect().top;
        
        scrollTargetRef.current = sectionTop;
        currentScrollRef.current = currentScroll;
        isScrollingRef.current = true;
        
        if (animationFrameRef.current) {
          cancelAnimationFrame(animationFrameRef.current);
        }
        animationFrameRef.current = requestAnimationFrame(smoothScroll);
      }
    };

    /**
     * Handle wheel events with resistance
     */
    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();

      const now = Date.now();
      if (now - lastWheelTime < WHEEL_DEBOUNCE) return;
      lastWheelTime = now;

      const delta = e.deltaY;
      const isScrollingDown = delta > 0;
      
      // Apply different resistance based on direction
      const resistance = isScrollingDown ? DOWNWARD_RESISTANCE : UPWARD_RESISTANCE;
      const dampedDelta = delta * resistance;

      scrollTargetRef.current = Math.max(
        0,
        Math.min(
          container.scrollHeight - container.clientHeight,
          scrollTargetRef.current + dampedDelta
        )
      );

      if (!isScrollingRef.current) {
        isScrollingRef.current = true;
        currentScrollRef.current = container.scrollTop;
        
        if (animationFrameRef.current) {
          cancelAnimationFrame(animationFrameRef.current);
        }
        animationFrameRef.current = requestAnimationFrame(smoothScroll);
      }
    };

    /**
     * Handle touch events for mobile
     */
    let touchStartY = 0;
    let lastTouchY = 0;

    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
      lastTouchY = touchStartY;
      currentScrollRef.current = container.scrollTop;
    };

    const handleTouchMove = (e: TouchEvent) => {
      e.preventDefault();
      
      const touchY = e.touches[0].clientY;
      const delta = lastTouchY - touchY;
      lastTouchY = touchY;

      const isScrollingDown = delta > 0;
      const resistance = isScrollingDown ? DOWNWARD_RESISTANCE : UPWARD_RESISTANCE;
      const dampedDelta = delta * resistance;

      scrollTargetRef.current = Math.max(
        0,
        Math.min(
          container.scrollHeight - container.clientHeight,
          scrollTargetRef.current + dampedDelta
        )
      );

      if (!isScrollingRef.current) {
        isScrollingRef.current = true;
        if (animationFrameRef.current) {
          cancelAnimationFrame(animationFrameRef.current);
        }
        animationFrameRef.current = requestAnimationFrame(smoothScroll);
      }
    };

    const handleTouchEnd = () => {
      snapToNearestSection();
    };

    // Initialize scroll position
    currentScrollRef.current = container.scrollTop;
    scrollTargetRef.current = container.scrollTop;

    // Add event listeners
    container.addEventListener('wheel', handleWheel, { passive: false });
    container.addEventListener('touchstart', handleTouchStart, { passive: false });
    container.addEventListener('touchmove', handleTouchMove, { passive: false });
    container.addEventListener('touchend', handleTouchEnd);

    // Cleanup
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      container.removeEventListener('wheel', handleWheel);
      container.removeEventListener('touchstart', handleTouchStart);
      container.removeEventListener('touchmove', handleTouchMove);
      container.removeEventListener('touchend', handleTouchEnd);
    };
  }, []);

  return (
    <div 
      ref={containerRef}
      className="resistance-scroll-container"
    >
      {children}
    </div>
  );
}
