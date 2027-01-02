import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { Icon } from '../Icon';
import { cssMs } from '../shared/cssMs';
import s from './Snackbar.module.css';

export interface SnackbarAction { label: ReactNode; onClick?: () => void }

export interface SnackbarProps {
  /** What the person did, past tense. One line. */
  message: ReactNode;
  /** A second line, only for where or how many. */
  detail?: ReactNode;
  /** The one next step: View drafts, Copy link. Never two. */
  action?: SnackbarAction;
  /** The Undo action. Also Ctrl/⌘ Z while the bar shows. */
  onUndo?: () => void;
  /** What the bar says after Undo, for example “Question restored”. */
  undoneMessage?: ReactNode;
  /** The check, only when the message alone could read as a question. */
  icon?: boolean;
  /** The close button. Leave it off only when the action ends the bar anyway. */
  dismissible?: boolean;
  /** Called when it has left: action used, closed, Esc, or after Undo. */
  onDismiss?: () => void;
  /** Documentation only: draw one moment of its life without input. */
  forceState?: 'entering' | 'action-focus' | 'exiting' | 'undone';
  /** Set by ToastRegion when this bar takes the place of another. */
  replacing?: boolean;
  className?: string;
}

const typing = (el: EventTarget | null) => el instanceof HTMLElement && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName));

/** The action-bound message: a dark bar that answers what the person just did. It has no timer. */
export function Snackbar({
  message, detail, action, onUndo, undoneMessage = 'Restored', icon = false, dismissible = true, onDismiss, forceState, replacing, className,
}: SnackbarProps) {
  const root = useRef<HTMLDivElement>(null);
  const cameFrom = useRef<HTMLElement | null>(null);
  const [leaving, setLeaving] = useState(false);
  const [undone, setUndone] = useState(false);
  const restored = undone || forceState === 'undone';
  /* Kept in a ref so a new function from the parent never restarts the clock after Undo. */
  const dismissed = useRef(onDismiss);
  useEffect(() => { dismissed.current = onDismiss; });

  const leave = useCallback(() => {
    const el = root.current; if (!el) return;
    setLeaving(true);
    window.setTimeout(() => dismissed.current?.(), cssMs(el, '--gw-snackbar-exit'));
  }, []);

  const undo = useCallback(() => {
    onUndo?.();
    if (root.current?.contains(document.activeElement)) root.current.focus();
    setUndone(true);
  }, [onUndo]);

  /* Ctrl/⌘ Z while the bar shows. A text field keeps its own undo. */
  useEffect(() => {
    if (!onUndo || undone || forceState) return;
    const key = (e: KeyboardEvent) => {
      if (!(e.ctrlKey || e.metaKey) || e.shiftKey || e.key.toLowerCase() !== 'z' || typing(e.target)) return;
      e.preventDefault();
      undo();
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [onUndo, undone, forceState, undo]);

  /* The only clock: after Undo it confirms, then leaves. */
  useEffect(() => {
    const el = root.current; if (!el || !undone) return;
    const timer = window.setTimeout(leave, cssMs(el, '--gw-snackbar-undone-duration'));
    return () => window.clearTimeout(timer);
  }, [undone, leave]);

  return (
    <div
      ref={root}
      className={`${s.bar} ${className ?? ''}`}
      role="status"
      tabIndex={-1}
      data-snackbar=""
      data-state={leaving ? 'exiting' : forceState}
      data-replacing={replacing || undefined}
      onFocus={(e) => { if (e.relatedTarget instanceof HTMLElement && !e.currentTarget.contains(e.relatedTarget)) cameFrom.current = e.relatedTarget; }}
      onKeyDown={(e) => {
        if (e.key !== 'Escape') return;
        e.stopPropagation();
        cameFrom.current?.focus();
        leave();
      }}
    >
      {icon && !restored ? <Icon name="check" size="sm" className={s.icon} /> : null}
      <span className={s.body}>
        <span className={s.message}>{restored ? undoneMessage : message}</span>
        {detail && !restored ? <span className={s.detail}>{detail}</span> : null}
      </span>
      {!restored && onUndo ? (
        <button type="button" className={s.action} data-focus={forceState === 'action-focus' ? '' : undefined} onClick={undo}>
          <Icon name="undo-2" size="sm" />Undo
        </button>
      ) : null}
      {!restored && !onUndo && action ? (
        <button type="button" className={s.action} data-focus={forceState === 'action-focus' ? '' : undefined} onClick={() => { action.onClick?.(); leave(); }}>
          {action.label}
        </button>
      ) : null}
      {dismissible ? (
        <button type="button" className={s.close} aria-label="Close" onClick={leave}><Icon name="x" size="sm" /></button>
      ) : null}
    </div>
  );
}
