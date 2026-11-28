import { useEffect, useRef, useState, RefObject } from 'react';

interface ScrollRevealOptions {
  /** Extra delay before revealing, for staggering cards within a grid. */
  delay?: number;
  rootMargin?: string;
}

/** How far below the viewport an element starts revealing (see rootMargin). */
const LOOKAHEAD_PX = 120;

/**
 * Safety-net check interval. Observers can miss or deliver late on a fast
 * scroll or an anchor jump; after the page settles, anything on screen or
 * already scrolled past that is still hidden gets shown.
 */
const SETTLE_MS = 150;
const INITIAL_CHECK_MS = 600;

const prefersReducedMotion = (): boolean =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** True when the element is on screen, within the lookahead, or above it. */
const isReached = (element: Element): boolean =>
  element.getBoundingClientRect().top < window.innerHeight + LOOKAHEAD_PX;

/**
 * Reveals an element once it scrolls into view.
 *
 * The hidden starting state is CSS scoped to `html.js-reveal` (set by the
 * pre-paint script in layout.tsx), so without JavaScript content is simply
 * visible.
 *
 * The threshold is deliberately fixed at 0. A ratio-based threshold is measured
 * against the element's own height, so a card taller than the viewport (or a
 * whole section) can need more of itself on screen than can ever fit, and stays
 * invisible while sitting in plain sight. The positive bottom rootMargin starts
 * the reveal just before the element enters the viewport, so the animation is
 * under way by the time it is on screen.
 */
const useScrollReveal = <T extends HTMLElement = HTMLDivElement>(
  options: ScrollRevealOptions = {}
): [RefObject<T | null>, boolean] => {
  const { delay = 0, rootMargin = `0px 0px ${LOOKAHEAD_PX}px 0px` } = options;
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    // Never strand content: if the browser cannot observe, or the reader asked
    // for less motion, show it immediately instead of animating it in.
    if (typeof IntersectionObserver === 'undefined' || prefersReducedMotion()) {
      setIsVisible(true);
      return;
    }

    // Already above the viewport (reload mid-page, or a jump past it): show it
    // at once rather than animating content the reader is past.
    if (element.getBoundingClientRect().bottom <= 0) {
      setIsVisible(true);
      return;
    }

    let revealTimer: ReturnType<typeof setTimeout> | undefined;
    let settleTimer: ReturnType<typeof setTimeout> | undefined;
    let revealed = false;

    const cleanupWatchers = () => {
      observer.disconnect();
      clearTimeout(settleTimer);
      clearTimeout(initialCheck);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };

    const reveal = (wait: number) => {
      if (revealed) return;
      revealed = true;
      cleanupWatchers();
      revealTimer = setTimeout(() => setIsVisible(true), wait);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) reveal(delay);
        // Skipped straight past it without ever intersecting
        else if (entry.boundingClientRect.bottom <= 0) reveal(0);
      },
      { threshold: 0, rootMargin }
    );
    observer.observe(element);

    // Fallback: once scrolling settles, reveal anything reached but missed.
    // The stagger delay is dropped here; the point is not to leave a gap.
    const check = () => {
      if (isReached(element)) reveal(0);
    };
    const onScroll = () => {
      clearTimeout(settleTimer);
      settleTimer = setTimeout(check, SETTLE_MS);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    const initialCheck = setTimeout(check, INITIAL_CHECK_MS + delay);

    return () => {
      clearTimeout(revealTimer);
      cleanupWatchers();
    };
  }, [delay, rootMargin]);

  return [ref, isVisible];
};

export default useScrollReveal;
