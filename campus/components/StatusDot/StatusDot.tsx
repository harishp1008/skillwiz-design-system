import s from './StatusDot.module.css';

export type StatusDotStatus =
  | 'active'
  | 'idle'
  | 'reconnecting'
  | 'offline'
  | 'submitted'
  | 'not-joined'
  | 'error'
  | 'warning'
  | 'info'
  | 'live'
  | 'unread';

export type StatusDotSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

interface Base {
  /** Presence: active, idle, reconnecting, offline, submitted, not-joined. Severity: error, warning, info. Also live and unread. */
  status: StatusDotStatus;
  /** xs beside 12px text, sm beside 14px text (default), md / lg / xl on avatars. */
  size?: StatusDotSize;
  /** A 2px ring in the surface colour. For dots on avatars and icons only. */
  ring?: boolean;
  className?: string;
}
export type StatusDotProps = Base &
  (
    | { /** The word the dot stands for. Always shown beside the dot. */ label: string; tooltip?: string }
    | { label?: undefined; /** A dot without a visible label (on an avatar) needs its state as a tooltip and accessible name. */ tooltip: string }
  );

/** A small circle that shows a state at a glance. It always stands for a word: a visible label, or a tooltip and accessible name. Never use one on its own. */
export function StatusDot({ status, size = 'sm', ring, label, tooltip, className }: StatusDotProps) {
  const dot =
    status === 'not-joined' ? null : (
      <span
        className={[s.dot, label ? '' : className].filter(Boolean).join(' ')}
        data-status={status}
        data-size={size}
        data-ring={ring || undefined}
        {...(label ? { 'aria-hidden': true } : { role: 'img', 'aria-label': tooltip, title: tooltip })}
      >
        {status === 'submitted' ? (
          <svg className={s.tick} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
            <path d="M20 6 9 17l-5-5" />
          </svg>
        ) : null}
      </span>
    );
  if (!label) return dot;
  return (
    <span className={[s.root, className].filter(Boolean).join(' ')} data-size={size === 'xs' ? 'xs' : undefined} title={tooltip}>
      {dot}
      <span>{label}</span>
    </span>
  );
}
