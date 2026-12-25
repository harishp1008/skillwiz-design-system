import { useEffect, useRef, useState, type RefObject } from 'react';

/** Reads a duration token from the element, in milliseconds. */
// The production build minifies `300ms` to `.3s`, so the unit has to be read too.
const cssMs = (el: HTMLElement | null, name: string) => {
  const value = el ? getComputedStyle(el).getPropertyValue(name).trim() : '';
  return (parseFloat(value) || 0) * (value.endsWith('ms') ? 1 : 1000);
};

/** Whether the spinner shows. It waits a moment, so a fast task never flashes one. Once shown, it stays long enough to be seen. */
export function useBusy(ref: RefObject<HTMLElement | null>, loading: boolean): boolean {
  const [shown, setShown] = useState(loading);
  const shownAt = useRef<number | null>(loading ? 0 : null);

  useEffect(() => {
    if (loading === (shownAt.current !== null)) return;
    const wait = loading
      ? cssMs(ref.current, '--cmp-button-spinner-delay')
      : Math.max(0, cssMs(ref.current, '--cmp-button-spinner-min') - (performance.now() - (shownAt.current ?? 0)));
    const timer = window.setTimeout(() => {
      shownAt.current = loading ? performance.now() : null;
      setShown(loading);
    }, wait);
    return () => window.clearTimeout(timer);
  }, [ref, loading]);

  return shown;
}
