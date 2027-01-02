import { Children, cloneElement, useCallback, useEffect, useRef, useState, type ReactElement, type ReactNode } from 'react';
import { Icon, type IconName } from '../Icon';
import { cssMs } from '../shared/cssMs';
import type { SnackbarProps } from '../Snackbar';
import s from './Toast.module.css';

export type ToastTone = 'success' | 'info' | 'warning' | 'error';
export interface ToastAction { label: string; onClick?: () => void }

export interface ToastProps {
  /** Success, info, warning or error. The icon shape carries the meaning, not the colour alone. Default success. */
  tone?: ToastTone;
  /** What happened, in past tense. */
  title: ReactNode;
  /** Optional second line for the count or the one thing to know. */
  detail?: ReactNode;
  /** One text button: View details, Review, Retry. Never two. */
  action?: ToastAction;
  /** Adds an Undo action and the timer bar. Only when the system changed something on its own (background jobs). */
  onUndo?: () => void;
  /** PRS reward: the gain, as the icon (for example “+4”). Student only, after a check. */
  reward?: string;
  /** Milliseconds before it leaves. Default 5s, 8s with an action or Undo, and errors stay. null: stays until dismissed. */
  duration?: number | null;
  /** The dismiss button. Always there by default, so no toast traps attention. */
  dismissible?: boolean;
  /** Called when it has finished leaving, by timeout, dismiss or Esc. */
  onDismiss?: () => void;
  /** Documentation only: a fixed share of the time left (0 to 1) on the timer bar, with no clock running. */
  progress?: number;
  /** Documentation only: draw one moment of its life without the pointer or keyboard. */
  forceState?: 'entering' | 'hover' | 'action-focus' | 'exiting';
  className?: string;
}

const ICONS: Record<ToastTone, IconName> = { success: 'check', info: 'info', warning: 'triangle-alert', error: 'circle-alert' };

/** The time-based message: a light card that reports what the system did and leaves on a timer. */
export function Toast({
  tone = 'success', title, detail, action, onUndo, reward, duration, dismissible = true, onDismiss, progress, forceState, className,
}: ToastProps) {
  const root = useRef<HTMLDivElement>(null);
  const [leaving, setLeaving] = useState(false);
  const [paused, setPaused] = useState(false);
  const [total, setTotal] = useState(0);
  const left = useRef(0);
  const started = useRef(0);
  const timer = useRef<number | undefined>(undefined);
  const hasAction = Boolean(action || onUndo);
  const stays = duration === null || (duration === undefined && tone === 'error') || forceState !== undefined || progress !== undefined;

  const leave = useCallback(() => {
    const el = root.current; if (!el) return;
    setLeaving(true);
    window.setTimeout(() => onDismiss?.(), cssMs(el, '--gw-toast-exit'));
  }, [onDismiss]);

  /* The clock: 5s, 8s with an action. It stops while the pointer is over the toast, focus is inside it, or the tab is hidden. */
  useEffect(() => {
    const el = root.current; if (!el || stays) return;
    const ms = duration ?? cssMs(el, hasAction ? '--gw-toast-duration-with-action' : '--gw-toast-duration');
    setTotal(ms); left.current = ms;
    const run = () => { started.current = Date.now(); timer.current = window.setTimeout(leave, left.current); };
    const stop = () => { window.clearTimeout(timer.current); left.current -= Date.now() - started.current; };
    let hover = false; let focus = false;
    const sync = () => {
      const should = hover || focus || document.hidden;
      setPaused((was) => { if (should && !was) stop(); if (!should && was) run(); return should; });
    };
    const over = () => { hover = true; sync(); }; const out = () => { hover = false; sync(); };
    const fin = () => { focus = true; sync(); };
    const fout = (e: FocusEvent) => { if (!el.contains(e.relatedTarget as Node | null)) { focus = false; sync(); } };
    el.addEventListener('pointerenter', over); el.addEventListener('pointerleave', out);
    el.addEventListener('focusin', fin); el.addEventListener('focusout', fout);
    document.addEventListener('visibilitychange', sync);
    if (document.hidden) { setPaused(true); } else run();
    return () => {
      window.clearTimeout(timer.current);
      el.removeEventListener('pointerenter', over); el.removeEventListener('pointerleave', out);
      el.removeEventListener('focusin', fin); el.removeEventListener('focusout', fout);
      document.removeEventListener('visibilitychange', sync);
    };
  }, [stays, duration, hasAction, leave]);

  const shown = tone === 'error' ? 'alert' : 'status';
  const act = onUndo ? { label: 'Undo', onClick: onUndo, undo: true } : action ? { ...action, undo: false } : null;
  const timerOn = Boolean(onUndo);
  return (
    <div
      ref={root}
      className={`${s.toast} ${className ?? ''}`}
      role={shown}
      tabIndex={-1}
      data-toast=""
      data-tone={tone}
      data-state={leaving ? 'exiting' : forceState}
      data-paused={paused || forceState === 'hover' || forceState === 'action-focus' || undefined}
      onKeyDown={(e) => { if (e.key === 'Escape' && dismissible) { e.stopPropagation(); leave(); } }}
    >
      <span className={s.icon} data-reward={reward ? '' : undefined} aria-hidden="true">
        {reward ?? <Icon name={ICONS[tone]} size="md" />}
      </span>
      <span className={s.body}>
        <span className={s.title}>{title}</span>
        {detail ? <span className={s.detail}>{detail}</span> : null}
      </span>
      {act ? (
        <button type="button" className={s.action} data-focus={forceState === 'action-focus' ? '' : undefined} onClick={act.onClick}>
          {act.undo ? <Icon name="undo-2" size="sm" /> : null}{act.label}
        </button>
      ) : null}
      {dismissible ? (
        <button type="button" className={s.dismiss} aria-label="Dismiss" onClick={leave}><Icon name="x" size="sm" /></button>
      ) : null}
      {timerOn ? (
        <span
          className={s.timer}
          aria-hidden="true"
          data-fixed={progress !== undefined ? '' : undefined}
          style={progress !== undefined ? { width: `${progress * 100}%` } : total ? { animationDuration: `${total}ms` } : undefined}
        />
      ) : null}
    </div>
  );
}

export interface ToastRegionProps {
  /** The toasts, oldest first. At most 3 show; a fourth pushes the oldest out. */
  children?: ReactNode;
  /** The one snackbar, at the bottom centre. Give each new one its own key: it cross-fades over the old one. */
  snackbar?: ReactElement<SnackbarProps> | null;
  /** Fixed: bottom right of the page area (full width on a narrow screen). Static: in the flow, for documentation. */
  position?: 'fixed' | 'static';
  className?: string;
}

/** Keeps the outgoing snackbar for the length of its fade, so a new one cross-fades over it. */
function useCrossFade(current: ReactElement<SnackbarProps> | null | undefined, region: { current: HTMLDivElement | null }) {
  const [shown, setShown] = useState<{ now: ReactElement<SnackbarProps> | null; old: ReactElement<SnackbarProps> | null; swapped: boolean }>({ now: current ?? null, old: null, swapped: false });
  if ((current ?? null) !== shown.now) {
    const now = current ?? null;
    const changed = now?.key !== shown.now?.key;
    const replaced = Boolean(changed && now && shown.now);
    setShown({ now, old: changed ? (replaced ? shown.now : null) : shown.old, swapped: changed ? replaced : shown.swapped });
  }
  useEffect(() => {
    if (!shown.old) return;
    const ms = region.current ? cssMs(region.current, '--gw-snackbar-exit') : 0;
    const timer = window.setTimeout(() => setShown((s) => ({ ...s, old: null })), ms);
    return () => window.clearTimeout(timer);
  }, [shown.old, region]);
  return [
    shown.old ? cloneElement(shown.old, { forceState: 'exiting' }) : null,
    shown.now ? cloneElement(shown.now, { replacing: shown.swapped }) : null,
  ];
}

/** Holds every toast in one polite live region named “Notifications”. F6 (or Alt/Option T) moves focus to the snackbar, or else the newest toast. */
export function ToastRegion({ children, snackbar, position = 'fixed', className }: ToastRegionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const bars = useCrossFade(snackbar, ref);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'F6' && !(e.altKey && e.code === 'KeyT')) return;
      const all = ref.current?.querySelectorAll<HTMLElement>('[data-toast]');
      const bar = ref.current?.querySelectorAll<HTMLElement>('[data-snackbar]:not([data-state="exiting"])');
      const last = bar?.[bar.length - 1] ?? all?.[all.length - 1];
      if (last) { e.preventDefault(); last.focus(); }
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, []);
  const items = Children.toArray(children).slice(-3);
  return <div ref={ref} className={`${s.region} ${className ?? ''}`} data-position={position} role="region" aria-live="polite" aria-label="Notifications">{items}{bars.map((bar) => (bar ? <div key={bar.key ?? 'snackbar'} className={s.snackbarSlot} data-position={position}>{bar}</div> : null))}</div>;
}
