import { useEffect, useRef, useState } from 'react';

type ScrollDir = 'up' | 'down';

/**
 * Returns the current scroll direction.
 *
 * - Switches to 'down' after scrolling down more than `downThreshold` px
 *   from the last recorded position.
 * - Switches back to 'up' after any upward movement larger than `upThreshold` px
 *   — intentionally small so a slight scroll up immediately restores the navbar.
 */
export function useScrollDirection(
  downThreshold = 10,
  upThreshold = 5,
): { dir: ScrollDir; scrollY: number } {
  const [dir, setDir] = useState<ScrollDir>('up');
  const [scrollY, setScrollY] = useState(0);
  const lastY = useRef(0);

  useEffect(() => {
    // Don't add the listener during SSR
    if (typeof window === 'undefined') return;

    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastY.current;

      if (delta > downThreshold) {
        setDir('down');
        lastY.current = y;
      } else if (delta < -upThreshold) {
        setDir('up');
        lastY.current = y;
      }

      setScrollY(y);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [downThreshold, upThreshold]);

  return { dir, scrollY };
}
