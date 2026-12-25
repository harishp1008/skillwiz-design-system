import { useEffect, useRef, useState, type RefObject } from 'react';

export type ButtonPhase = 'idle' | 'busy' | 'done';

/** Reads a duration token from the element, in milliseconds. */
// The production build minifies `300ms` to `.3s`, so the unit has to be read too.
const cssMs = (el: HTMLElement | null, name: string) => {
  const value = el ? getComputedStyle(el).getPropertyValue(name).trim() : '';
  return (parseFloat(value) || 0) * (value.endsWith('ms') ? 1 : 1000);
};

/**
 * What the button shows, which is not always what the task is doing.
 * The spinner waits a moment, so a fast task never flashes one. Once shown, it stays long enough to be seen.
 * After success the tick holds, then the label returns by itself.
 */
export function useButtonPhase(ref: RefObject<HTMLElement | null>, loading: boolean, done: boolean): ButtonPhase {
  // A button that mounts already loading shows its spinner at once (server rendering, documentation figures).
  const [phase, setPhase] = useState<ButtonPhase>(loading ? 'busy' : 'idle');
  const shownAt = useRef<number | null>(loading ? 0 : null);

  useEffect(() => {
    const el = ref.current;
    if (loading) {
      if (shownAt.current !== null) return;
      const wait = window.setTimeout(() => {
        shownAt.current = performance.now();
        setPhase('busy');
      }, cssMs(el, '--gw-btn-spinner-delay'));
      return () => window.clearTimeout(wait);
    }

    const left = shownAt.current === null ? 0 : Math.max(0, cssMs(el, '--gw-btn-spinner-min') - (performance.now() - shownAt.current));
    let hold = 0;
    const finish = window.setTimeout(() => {
      shownAt.current = null;
      setPhase(done ? 'done' : 'idle');
      if (done) hold = window.setTimeout(() => setPhase('idle'), cssMs(el, '--gw-btn-done-hold'));
    }, left);
    return () => {
      window.clearTimeout(finish);
      window.clearTimeout(hold);
    };
  }, [ref, loading, done]);

  return phase;
}
