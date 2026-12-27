import { useState } from 'react';
import s from './CountBadge.module.css';

export type CountBadgeTone = 'danger' | 'neutral' | 'info';

export interface CountBadgeProps {
  count: number;
  /** Red for unread on an icon, grey next to a label or tab. Blue is the top navigation bar as drawn. */
  tone?: CountBadgeTone;
  /** `icon`: 18px with a white ring, sits on an icon. `label`: 20px, sits next to a label or tab. */
  placement?: 'icon' | 'label';
  className?: string;
}

/** Round, number only. Hidden at 0 and “99+” above 99. Keep it mounted and pass 0, so it can fade out. Not read on its own: put the count in the button’s accessible name (“Messages, 3 unread”). */
export function CountBadge({ count, tone = 'danger', placement = 'icon', className }: CountBadgeProps) {
  const hidden = !count || count < 1;
  // The last number stays on screen while the badge fades out.
  const [last, setLast] = useState<number | null>(hidden ? null : count);
  if (!hidden && last !== count) setLast(count);
  // A badge that loads with a number shows at once. It only fades when the count comes or goes later.
  const [wasHidden, setWasHidden] = useState(hidden);
  const [arrived, setArrived] = useState(false);
  if (wasHidden !== hidden) {
    setWasHidden(hidden);
    if (!hidden) setArrived(true);
  }
  if (hidden && last === null) return null;
  const shown = hidden ? (last ?? 0) : count;
  return (
    <span
      className={[s.root, className].filter(Boolean).join(' ')} data-tone={tone} data-placement={placement} aria-hidden="true"
      data-arrived={arrived || undefined} data-leaving={hidden || undefined}
      onAnimationEnd={() => { if (hidden) setLast(null); }}
    >
      {shown > 99 ? '99+' : shown}
    </span>
  );
}
