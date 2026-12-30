import { cloneElement, isValidElement, useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type FocusEvent, type PointerEvent, type ReactElement, type ReactNode } from 'react';
import { tokenValues } from '../../tokens/tokens.generated';
import s from './Tooltip.module.css';

export type TooltipPlacement = 'top' | 'bottom' | 'right' | 'left';

const ms = (name: string) => parseFloat(String((tokenValues as Record<string, string>)[name]));
const SHOW_DELAY = ms('tooltip.show-delay');
const HIDE_DELAY = ms('tooltip.hide-delay');

/** Only one tooltip is open at a time: showing a new one closes the old one at once. */
let closeCurrent: (() => void) | null = null;

export interface TooltipProps {
  /** The label. One idea, at most three lines. Plain text only: no links, buttons or icons. */
  content: ReactNode;
  /** A second line, regular weight: what is inside. */
  description?: string;
  /** Above by default. It flips below, then right or left, to stay on screen. */
  placement?: TooltipPlacement;
  /** Above or below only: centred, or lined up with the trigger’s start or end edge. */
  align?: 'start' | 'center' | 'end';
  /** The element it describes. It gets aria-describedby; an icon-only button also needs its own aria-label with the same words. */
  children: ReactElement<{ 'aria-describedby'?: string }>;
  /** Documentation only: shows or hides it without a pointer or keyboard, and does not flip. */
  open?: boolean;
}

/** A small dark label that appears on hover or focus to name an icon, explain why something is disabled, or show text that was cut off. */
export function Tooltip({ content, description, placement = 'top', align = 'center', children, open }: TooltipProps) {
  const id = useId();
  const [shown, setShown] = useState(false);
  const [used, setUsed] = useState<TooltipPlacement>(placement);
  const tip = useRef<HTMLSpanElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const forced = open !== undefined;
  const visible = forced ? open : shown;

  const hide = useCallback(() => {
    clearTimeout(timer.current);
    setShown(false);
    if (closeCurrent === hide) closeCurrent = null;
  }, []);
  const show = useCallback(() => {
    clearTimeout(timer.current);
    if (closeCurrent && closeCurrent !== hide) closeCurrent();
    closeCurrent = hide;
    setShown(true);
  }, [hide]);

  // Flip to stay fully on screen: top, then bottom, then right or left.
  useLayoutEffect(() => {
    const el = tip.current;
    if (!visible || forced || !el) { setUsed(placement); return; }
    const order = [placement, 'bottom', 'right', 'left', 'top'].filter((p, i, a) => a.indexOf(p) === i) as TooltipPlacement[];
    let chosen = placement;
    for (const p of order) {
      el.dataset.placement = p;
      const r = el.getBoundingClientRect();
      if (r.top >= 0 && r.left >= 0 && r.bottom <= window.innerHeight && r.right <= window.innerWidth) { chosen = p; break; }
    }
    el.dataset.placement = chosen;
    setUsed(chosen);
  }, [visible, forced, placement, content, description]);

  // Esc hides it without moving focus, and without closing the dialog or panel it sits in.
  useEffect(() => {
    if (!visible || forced) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { e.stopPropagation(); hide(); } };
    document.addEventListener('keydown', onKey, true);
    return () => document.removeEventListener('keydown', onKey, true);
  }, [visible, forced, hide]);

  useEffect(() => () => { clearTimeout(timer.current); if (closeCurrent === hide) closeCurrent = null; }, [hide]);

  const enter = (e: PointerEvent) => {
    if (forced || e.pointerType !== 'mouse') return;
    clearTimeout(timer.current);
    if (shown) return;
    timer.current = setTimeout(show, SHOW_DELAY);
  };
  const leave = (e: PointerEvent) => {
    if (forced || e.pointerType !== 'mouse') return;
    clearTimeout(timer.current);
    timer.current = setTimeout(hide, HIDE_DELAY);
  };
  const focus = (e: FocusEvent) => {
    if (forced) return;
    let keyboard = true;
    try { keyboard = e.target.matches(':focus-visible'); } catch { /* older engines: treat as keyboard */ }
    if (keyboard) show();
  };
  const blur = (e: FocusEvent) => {
    if (forced) return;
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) hide();
  };

  const trigger = isValidElement(children) ? cloneElement(children, { 'aria-describedby': id }) : children;

  return (
    <span className={s.wrap} onPointerEnter={enter} onPointerLeave={leave} onFocus={focus} onBlur={blur}>
      {trigger}
      <span ref={tip} id={id} role="tooltip" className={s.tip} data-placement={forced ? placement : used} data-align={align === 'center' ? undefined : align} data-open={visible || undefined}>
        <span className={s.label}>{content}</span>
        {description ? <span className={s.meta}>{description}</span> : null}
      </span>
    </span>
  );
}
