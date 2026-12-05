import { useEffect, useRef, type KeyboardEvent } from 'react';
import { Icon } from '../Icon';
import { addDays, addMonths, clamp, daysInMonth, formatDateLong, formatMonth, fromIso, inRange, monthGrid, WEEKDAYS_LONG, WEEKDAYS_SHORT, weekdayIndex, type IsoDate } from './dateTime';
import s from './DateTimeInput.module.css';

export interface CalendarProps {
  /** The day keyboard focus sits on. Its month is the month shown. */
  focusDay: IsoDate;
  onFocusDay: (day: IsoDate) => void;
  /** A single selected day. */
  selected?: IsoDate | null;
  /** The two ends of a range. Days between are tinted. */
  rangeFrom?: IsoDate | null;
  rangeTo?: IsoDate | null;
  today: IsoDate;
  min?: IsoDate;
  max?: IsoDate;
  onPick: (day: IsoDate) => void;
  /** Shows the Today link. It jumps to today and picks it. */
  onToday?: () => void;
  /** Shows the Clear link, for optional fields. */
  onClear?: () => void;
  /** Move focus to the day when the calendar opens. */
  autoFocus?: boolean;
  /** Documentation only: draw the keyboard focus ring on the focus day. */
  showFocusRing?: boolean;
  id: string;
}

const KEYS: Record<string, (day: IsoDate, shift: boolean) => IsoDate> = {
  ArrowLeft: (d) => addDays(d, -1),
  ArrowRight: (d) => addDays(d, 1),
  ArrowUp: (d) => addDays(d, -7),
  ArrowDown: (d) => addDays(d, 7),
  Home: (d) => addDays(d, -weekdayIndex(d)),
  End: (d) => addDays(d, 6 - weekdayIndex(d)),
  PageUp: (d, shift) => addMonths(d, shift ? -12 : -1),
  PageDown: (d, shift) => addMonths(d, shift ? 12 : 1),
};

/** A month of days, Monday first. Days outside min and max stay visible and cannot be picked. */
export function Calendar({ focusDay, onFocusDay, selected, rangeFrom, rangeTo, today, min, max, onPick, onToday, onClear, autoFocus, showFocusRing, id }: CalendarProps) {
  const grid = useRef<HTMLDivElement>(null);
  const moveFocus = useRef(Boolean(autoFocus));
  const ymd = fromIso(focusDay) ?? { y: 2026, m: 1, d: 1 };
  const weeks = monthGrid(ymd.y, ymd.m);
  const first = addDays(focusDay, 1 - ymd.d);
  const previous = clamp(addMonths(focusDay, -1), min, max);
  const next = clamp(addMonths(focusDay, 1), min, max);
  const canPrev = !min || addDays(first, -1) >= min;
  const canNext = !max || addDays(first, daysInMonth(ymd.y, ymd.m)) <= max;
  const headingId = `${id}-month`;

  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    grid.current?.querySelector<HTMLElement>(`[data-day="${focusDay}"]`)?.focus();
  }, [focusDay]);

  const go = (day: IsoDate, focus: boolean) => {
    moveFocus.current = focus;
    onFocusDay(day);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const move = KEYS[e.key];
    if (!move || e.altKey || e.ctrlKey || e.metaKey) return;
    e.preventDefault();
    go(clamp(move(focusDay, e.shiftKey), min, max), true);
  };

  const rangeState = (day: IsoDate) => {
    if (!rangeFrom) return undefined;
    if (day === rangeFrom && (!rangeTo || rangeTo === rangeFrom)) return 'only';
    if (day === rangeFrom) return 'start';
    if (rangeTo && day === rangeTo) return 'end';
    return rangeTo && day > rangeFrom && day < rangeTo ? 'between' : undefined;
  };

  return (
    <div className={s.calendar}>
      <div className={s.header}>
        <button type="button" className={s.nav} aria-label="Previous month" disabled={!canPrev} onClick={() => go(previous, false)}>
          <Icon name="chevron-left" size="sm" />
        </button>
        {/* A polite live region, so the new month is read when paging. */}
        <h2 id={headingId} className={s.month} aria-live="polite">{formatMonth(ymd.y, ymd.m)}</h2>
        <button type="button" className={s.nav} aria-label="Next month" disabled={!canNext} onClick={() => go(next, false)}>
          <Icon name="chevron-right" size="sm" />
        </button>
      </div>
      <div ref={grid} role="grid" aria-labelledby={headingId} onKeyDown={onKeyDown}>
        <div role="row" className={`${s.week} ${s.weekdays}`}>
          {WEEKDAYS_SHORT.map((w, i) => (
            <span key={w} role="columnheader" className={s.weekday} aria-label={WEEKDAYS_LONG[i]}>{w}</span>
          ))}
        </div>
        {weeks.map((week, wi) => (
          <div role="row" className={s.week} key={wi}>
            {week.map((day, di) => {
              if (!day) return <span role="gridcell" className={s.cell} key={di} />;
              const off = !inRange(day, min, max);
              const range = rangeState(day);
              const isSelected = day === selected || day === rangeFrom || day === rangeTo;
              return (
                <span role="gridcell" className={s.cell} key={day} aria-selected={isSelected || range === 'between'}>
                  <button
                    type="button"
                    className={s.day}
                    data-day={day}
                    data-today={day === today ? '' : undefined}
                    data-selected={isSelected ? '' : undefined}
                    data-range={range === 'only' ? undefined : range}
                    data-focus={showFocusRing && day === focusDay ? '' : undefined}
                    tabIndex={day === focusDay ? 0 : -1}
                    aria-label={formatDateLong(day)}
                    aria-current={day === today ? 'date' : undefined}
                    aria-disabled={off || undefined}
                    onClick={() => { if (!off) onPick(day); }}
                    onFocus={() => { if (day !== focusDay) onFocusDay(day); }}
                  >
                    {fromIso(day)?.d}
                  </button>
                </span>
              );
            })}
          </div>
        ))}
      </div>
      {onToday || onClear ? (
        <div className={s.footer}>
          {onToday ? <button type="button" className={s.footerButton} disabled={!inRange(today, min, max)} onClick={onToday}>Today</button> : <span />}
          {onClear ? <button type="button" className={s.footerButton} data-quiet onClick={onClear}>Clear</button> : null}
        </div>
      ) : null}
    </div>
  );
}
