import { useState, useEffect } from 'react';

interface ScrollSpyOptions {
  /* Distance from the top of the viewport, in px, of the line a section has
     to cross to become active. It sits a little below the fixed header. */
  activationOffset?: number;
}

interface ScrollSpyResult {
  /* Id of the section under the activation line, or '' when the line is over
     content that is not one of the tracked sections. */
  activeSection: string;
}

/* How close to the end of the page, in px, counts as "scrolled to the bottom".
   Covers sub-pixel rounding of scroll positions on high-DPI screens. */
const BOTTOM_TOLERANCE = 4;

const computeActiveSection = (sections: string[], activationOffset: number): string => {
  const elements = sections
    .map(id => document.getElementById(id))
    .filter((el): el is HTMLElement => el !== null);

  if (elements.length === 0) return sections[0] ?? '';

  const scrollY = window.scrollY;
  const viewportHeight = window.innerHeight;
  const pageHeight = document.documentElement.scrollHeight;
  const isScrollable = pageHeight - viewportHeight > BOTTOM_TOLERANCE;

  // At the very top the first section is active, whatever its layout
  if (scrollY <= 0 || !isScrollable) return elements[0].id;

  // At the very bottom the last section is active. The footer is short and
  // can never scroll up to the activation line, so without this it would
  // never be highlighted.
  if (scrollY + viewportHeight >= pageHeight - BOTTOM_TOLERANCE) {
    return elements[elements.length - 1].id;
  }

  // Otherwise: the last section whose top has passed the activation line,
  // provided the line is still inside it. If the line has moved past its
  // bottom into untracked content (for example the apps-domain "Read more"
  // block), nothing is active rather than a stale item.
  let current: HTMLElement | null = null;
  for (const el of elements) {
    if (el.getBoundingClientRect().top <= activationOffset) current = el;
  }
  if (!current) return elements[0].id;
  return current.getBoundingClientRect().bottom > activationOffset ? current.id : '';
};

/* Tracks which of the given section ids is currently on screen. Pass every
   section in page order, including ones without a nav item (such as
   "articles"); the nav simply highlights nothing while those are active. */
const useScrollSpy = (sections: string[] = [], options: ScrollSpyOptions = {}): ScrollSpyResult => {
  const { activationOffset = 180 } = options;
  const [activeSection, setActiveSection] = useState(sections[0] ?? '');

  // The caller builds a fresh array each render; key the effect on its content
  const sectionsKey = sections.join(',');

  useEffect(() => {
    const ids = sectionsKey ? sectionsKey.split(',') : [];
    let frame = 0;

    const update = () => {
      frame = 0;
      setActiveSection(computeActiveSection(ids, activationOffset));
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);

    // Sections are lazy-loaded and some fetch their content, so the layout
    // keeps changing after mount without any scroll event. Re-measure when
    // the page's size changes.
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(schedule) : null;
    observer?.observe(document.body);

    update();

    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      observer?.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [sectionsKey, activationOffset]);

  return { activeSection };
};

export default useScrollSpy;
