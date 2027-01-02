import { useEffect, useId, useRef, type KeyboardEvent } from 'react';
import { Icon } from '../Icon';
import { MONTHS, WEEKDAYS, addDays, addMonths, daysIn, formatDate, isoOf, partsOf, weekdayOf } from './dates';
import s from './DateTimeField.module.css';

export interface CalendarProps {
  /** Any day of the month on show. */
  month: string;
  /** The day that has the tab stop. */
  focus: string;
  selected?: string;
  today: string;
  /** The other end of the pair: marked in light purple, with a band up to the chosen day. */
  rangeStart?: string;
  /** 0 is Sunday; 1, Monday, by default. */
  weekStartDay?: number;
  /** Why a day can't be picked, or null. */
  blocked: (iso: string) => string | null;
  canPrevious: boolean;
  canNext: boolean;
  onMonth: (month: string) => void;
  onFocusDay: (iso: string) => void;
  onPick: (iso: string) => void;
  /** Shows the Clear link: only when the field is optional. */
  onClear?: () => void;
  /** Move focus to the focused day when it changes. */
  takeFocus?: boolean;
}

/** One month at a time. Six rows always, other months' days left blank. */
export function Calendar({ month, focus, selected, today, rangeStart, weekStartDay = 1, blocked, canPrevious, canNext, onMonth, onFocusDay, onPick, onClear, takeFocus }: CalendarProps) {
  const title = useId();
  const grid = useRef<HTMLDivElement>(null);
  const { y, m } = partsOf(month);
  const lead = (weekdayOf(isoOf(y, m, 1)) - weekStartDay + 7) % 7;
  const cells = Array.from({ length: 42 }, (_, i) => (i >= lead && i - lead < daysIn(y, m) ? isoOf(y, m, i - lead + 1) : null));

  const byKey = useRef(false);
  const focusDayButton = () => grid.current?.querySelector<HTMLButtonElement>(`[data-day="${focus}"]`)?.focus({ preventScroll: true });
  useEffect(() => { if (takeFocus) focusDayButton(); }, [takeFocus]); // eslint-disable-line react-hooks/exhaustive-deps
  /* Keys move the focus with the day; the arrow buttons keep it where it is. */
  useEffect(() => { if (byKey.current) { byKey.current = false; focusDayButton(); } }, [focus, month]); // eslint-disable-line react-hooks/exhaustive-deps

  const go = (iso: string) => { byKey.current = true; onFocusDay(iso); if (iso.slice(0, 7) !== month.slice(0, 7)) onMonth(iso); };
  const turn = (n: number) => { const next = addMonths(isoOf(y, m, 1), n); onMonth(next); onFocusDay(next); };

  const onKeyDown = (e: KeyboardEvent) => {
    const column = (weekdayOf(focus) - weekStartDay + 7) % 7;
    const moves: Record<string, () => string> = {
      ArrowLeft: () => addDays(focus, -1),
      ArrowRight: () => addDays(focus, 1),
      ArrowUp: () => addDays(focus, -7),
      ArrowDown: () => addDays(focus, 7),
      Home: () => addDays(focus, -column),
      End: () => addDays(focus, 6 - column),
      PageUp: () => addMonths(focus, e.shiftKey ? -12 : -1),
      PageDown: () => addMonths(focus, e.shiftKey ? 12 : 1),
    };
    const move = moves[e.key];
    if (!move) return;
    e.preventDefault();
    go(move());
  };

  return (
    <div className={s.calendar}>
      <div className={s.monthRow}>
        <span id={title} className={s.monthName} aria-live="polite">{MONTHS[m - 1]} {y}</span>
        <span className={s.arrows}>
          <button type="button" className={s.arrow} aria-label="Previous month" disabled={!canPrevious} onClick={() => turn(-1)}><Icon name="chevron-left" size="sm" /></button>
          <button type="button" className={s.arrow} aria-label="Next month" disabled={!canNext} onClick={() => turn(1)}><Icon name="chevron-right" size="sm" /></button>
        </span>
      </div>
      <div ref={grid} role="grid" aria-labelledby={title} className={s.grid} onKeyDown={onKeyDown}>
        <div role="row" className={s.week}>
          {Array.from({ length: 7 }, (_, i) => {
            const name = WEEKDAYS[(i + weekStartDay) % 7] ?? '';
            return <span key={name} role="columnheader" aria-label={name} className={s.weekday}>{name.charAt(0)}</span>;
          })}
        </div>
        {Array.from({ length: 6 }, (_, row) => (
          <div key={row} role="row" className={s.week}>
            {cells.slice(row * 7, row * 7 + 7).map((iso, i) => {
              if (!iso) return <span key={i} role="gridcell" className={s.cell} />;
              const why = blocked(iso);
              const chosen = iso === selected;
              const from = iso === rangeStart && !chosen;
              const band = rangeStart && selected && rangeStart < selected && iso >= rangeStart && iso <= selected
                ? iso === rangeStart ? 'start' : iso === selected ? 'end' : 'middle'
                : undefined;
              const name = [formatDate(iso, 'dddd D MMMM YYYY'), chosen ? 'chosen' : '', why ?? ''].filter(Boolean).join(', ');
              return (
                <span key={iso} role="gridcell" aria-selected={chosen || undefined} className={s.cell} data-band={band}>
                  <button
                    type="button"
                    className={s.day}
                    data-day={iso}
                    data-chosen={chosen || undefined}
                    data-from={from || undefined}
                    data-today={iso === today || undefined}
                    aria-current={iso === today ? 'date' : undefined}
                    aria-label={name}
                    aria-disabled={why ? true : undefined}
                    tabIndex={iso === focus ? 0 : -1}
                    onClick={() => { if (!why) onPick(iso); }}
                  >
                    {partsOf(iso).d}
                  </button>
                </span>
              );
            })}
          </div>
        ))}
      </div>
      {onClear ? <button type="button" className={s.clear} onClick={onClear}>Clear</button> : null}
    </div>
  );
}
