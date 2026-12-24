import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from 'react';

/** Opens a native dialog on mount (page behind is inert), locks page scroll and hands focus back on close. */
export function useModal(shouldReturnFocus: boolean | RefObject<HTMLElement | null>) {
  const ref = useRef<HTMLDialogElement>(null);
  const [closing, setClosing] = useState(false);
  const [opener] = useState(() => (typeof document === 'undefined' ? null : (document.activeElement as HTMLElement | null)));
  const back = useRef(shouldReturnFocus);
  back.current = shouldReturnFocus;

  useLayoutEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
    const root = document.documentElement;
    const overflow = root.style.overflow;
    root.style.overflow = 'hidden';
    return () => {
      root.style.overflow = overflow;
      dialog?.close();
      const to = back.current;
      if (to === false) return;
      const target = typeof to === 'object' ? to.current : opener?.isConnected ? opener : document.querySelector<HTMLElement>('h1');
      target?.focus();
    };
  }, [opener]);

  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  /** Plays the exit, then calls done. */
  const leave = (done: () => void) => {
    const dialog = ref.current;
    const ms = dialog ? parseFloat(getComputedStyle(dialog).getPropertyValue('--gw-modal-duration-out')) || 0 : 0;
    setClosing(true);
    timer.current = window.setTimeout(() => { setClosing(false); done(); }, ms);
  };

  return { ref, closing, leave };
}
