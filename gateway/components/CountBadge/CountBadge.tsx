import { useState } from 'react';
import s from './CountBadge.module.css';

export type CountBadgeAppearance = 'neutral' | 'brand' | 'warning' | 'danger' | 'information';

export interface CountBadgeProps {
  /** The number. Formatted here: comma from 1,000, “+” over max. */
  children: number;
  /** What the number says. */
  appearance?: CountBadgeAppearance;
  /** Defaults by place: 9 on a corner, 99 for new beside a label, off for totals. */
  max?: number | false;
  /** Corner sets the smaller size, the ring and the position on an icon button. */
  placement?: 'inline' | 'corner';
  /** Set by Tabs and Filter chips, not by hand. */
  isSelected?: boolean;
  /** Set by the parent. */
  isDisabled?: boolean;
  /** Defaults to true for brand, false for the rest. */
  shouldHideZero?: boolean;
  testId?: string;
}

const format = (n: number, max: number | false) => (max !== false && n > max ? `${max}+` : n.toLocaleString('en-US'));

/** A small number: new things waiting, or items in a group. It is part of the control it sits on, so it is hidden from screen readers. */
export function CountBadge({
  children, appearance = 'neutral', max, placement = 'inline', isSelected = false, isDisabled = false, shouldHideZero, testId,
}: CountBadgeProps) {
  const hidden = children === 0 && (shouldHideZero ?? appearance === 'brand');
  const limit = max ?? (placement === 'corner' ? 9 : appearance === 'brand' ? 99 : false);
  // The last number stays on screen while the badge fades out.
  const [last, setLast] = useState<number | null>(hidden ? null : children);
  if (!hidden && last !== children) setLast(children);
  // Something new arrived while the page was open. A badge that loads with a number is not news, so it only fades in.
  const [wasHidden, setWasHidden] = useState(hidden);
  const [arrived, setArrived] = useState(false);
  if (wasHidden !== hidden) {
    setWasHidden(hidden);
    if (!hidden) setArrived(true);
  }
  if (hidden && last === null) return null;
  return (
    <span
      className={s.root} aria-hidden="true" data-testid={testId} data-appearance={appearance} data-placement={placement}
      data-selected={isSelected || undefined} data-disabled={isDisabled || undefined} data-leaving={hidden || undefined} data-arrived={arrived || undefined}
      onAnimationEnd={() => { if (hidden) setLast(null); }}
    >
      {format(hidden ? (last ?? 0) : children, limit)}
    </span>
  );
}
