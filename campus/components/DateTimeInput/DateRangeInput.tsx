import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { Icon } from '../Icon';
import { TextInput } from '../TextInput';
import { usePopover } from '../Dropdown/usePopover';
import { Calendar } from './Calendar';
import { DATE_FORMAT_HINT, addDays, clamp, formatDate, formatDateWords, inRange, parseDate, todayIso, type IsoDate } from './dateTime';
import { rangeMessage } from './useDateText';
import type { DateFieldProps } from './DateInput';
import s from './DateTimeInput.module.css';

export interface DateRange { from: IsoDate | null; to: IsoDate | null }

export interface DateRangeInputProps extends Pick<DateFieldProps, 'label' | 'optional' | 'size' | 'disabled' | 'readOnly' | 'className' | 'id' | 'helper' | 'error' | 'min' | 'max' | 'today' | 'forceOpen' | 'showFocusRing'> {
  value?: DateRange;
  defaultValue?: DateRange;
  onChange?: (value: DateRange) => void;
  /** Adds Clear to the calendar footer. */
  clearable?: boolean;
}

const RANGE_FORMAT_HINT = `${DATE_FORMAT_HINT} – ${DATE_FORMAT_HINT}`;
const SEPARATOR = /\s*(?:–|—)\s*|\s+-\s+|\s+to\s+/i;

const show = ({ from, to }: DateRange) => (from ? `${formatDate(from)} –${to ? ` ${formatDate(to)}` : ''}` : '');

/** Two dates in one field and one calendar: the first click sets the start, the second sets the end. Typing “19 oct – 25 oct” works too. */
export function DateRangeInput({
  label, optional, size, disabled, readOnly, className, id, helper = RANGE_FORMAT_HINT, error, min, max, today: todayProp, forceOpen, showFocusRing,
  value, defaultValue, onChange, clearable,
}: DateRangeInputProps) {
  const today = todayProp ?? todayIso();
  const panelId = useId();
  const input = useRef<HTMLInputElement>(null);
  const [inner, setInner] = useState<DateRange>(defaultValue ?? { from: null, to: null });
  const current = value ?? inner;
  const popover = usePopover(forceOpen);
  const picking = useRef<'from' | 'to'>('from');
  const [focusDay, setFocusDay] = useState<IsoDate>(clamp(current.from ?? today, min, max));
  const [draft, setDraft] = useState(show(current));
  const [problem, setProblem] = useState<string | undefined>();
  const emitted = useRef<DateRange | undefined>(undefined);
  const first = useRef(true);

  const report = (next: DateRange) => { emitted.current = next; if (value === undefined) setInner(next); onChange?.(next); };

  /* A range that came from outside replaces the text. One we just reported ourselves does not, so a typo stays on screen. */
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (emitted.current && emitted.current.from === current.from && emitted.current.to === current.to) return;
    emitted.current = undefined;
    setDraft(show(current));
    setProblem(undefined);
  }, [current]);
  useEffect(() => { const d = current.to ?? current.from; if (d) setFocusDay(d); }, [current.from, current.to]);

  const check = (text: string): { range: DateRange; problem?: string } => {
    const none = { from: null, to: null };
    if (!text.trim()) return { range: none };
    const parts = text.trim().split(SEPARATOR).filter(Boolean);
    if (parts.length !== 2) return { range: none, problem: `Enter two dates, like ${formatDate(today)} – ${formatDate(addDays(today, 6))}.` };
    const a = parseDate(parts[0] ?? '', today);
    const b = parseDate(parts[1] ?? '', today);
    for (const r of [a, b]) {
      if (!r.ok) return { range: none, problem: r.reason === 'nonexistent' ? `That date doesn’t exist. Use ${DATE_FORMAT_HINT}.` : `Use ${DATE_FORMAT_HINT}, like ${formatDate(today)}.` };
      if (!inRange(r.value, min, max)) return { range: none, problem: rangeMessage(min, max) };
    }
    if (a.ok && b.ok && b.value < a.value) return { range: none, problem: 'The end date is before the start date.' };
    return { range: { from: a.ok ? a.value : null, to: b.ok ? b.value : null } };
  };
  const commit = (text: string) => {
    const r = check(text);
    setProblem(r.problem);
    setDraft(r.problem ? text.trim() : show(r.range));
    report(r.range);
  };

  const open = () => {
    picking.current = 'from';
    setFocusDay(clamp(current.from ?? today, min, max));
    popover.setOpen(true);
  };
  const close = (refocus: boolean) => { popover.setOpen(false); if (refocus) input.current?.focus(); };

  const pick = (day: IsoDate) => {
    setProblem(undefined);
    if (picking.current === 'from' || !current.from || day < current.from) {
      const next = { from: day, to: null };
      setDraft(show(next));
      report(next);
      picking.current = 'to';
      return; // A range stays open after the first click.
    }
    const next = { from: current.from, to: day };
    setDraft(show(next));
    report(next);
    picking.current = 'from';
    close(true);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && popover.open) { e.stopPropagation(); close(true); }
  };
  const words = current.from && current.to ? `, ${formatDateWords(current.from)} to ${formatDateWords(current.to)}` : '';

  return (
    <div ref={popover.wrap} className={`${s.root} ${className ?? ''}`} onKeyDown={onKeyDown}>
      <TextInput
        id={id}
        inputRef={input}
        label={label}
        optional={optional}
        size={size}
        disabled={disabled}
        readOnly={readOnly}
        placeholder={RANGE_FORMAT_HINT}
        helper={helper}
        error={error ?? problem}
        forceState={popover.open ? 'focus' : undefined}
        value={draft}
        onChange={(text) => { setDraft(text); if (problem) setProblem(check(text).problem); }}
        onKeyDown={(e) => {
          if (e.altKey && e.key === 'ArrowDown') { e.preventDefault(); open(); }
          else if (e.key === 'Enter') commit(e.currentTarget.value);
        }}
        onBlur={(e) => { if (!popover.wrap.current?.contains(e.relatedTarget as Node | null)) commit(e.currentTarget.value); }}
        trailing={readOnly ? null : (
          <button
            type="button"
            className={s.trigger}
            disabled={disabled}
            aria-label={`Choose dates${words}`}
            aria-haspopup="dialog"
            aria-expanded={popover.open}
            aria-controls={popover.open ? panelId : undefined}
            onClick={() => (popover.open ? close(false) : open())}
          >
            <Icon name="calendar" size="sm" />
          </button>
        )}
      />
      {popover.open ? (
        <div id={panelId} role="dialog" aria-label="Choose dates" className={`${s.panel} ${s.calendarPanel}`} data-placement={popover.placement}>
          <Calendar
            id={panelId}
            focusDay={focusDay}
            onFocusDay={setFocusDay}
            rangeFrom={current.from}
            rangeTo={current.to}
            today={today}
            min={min}
            max={max}
            autoFocus={forceOpen === undefined}
            showFocusRing={showFocusRing}
            onPick={pick}
            onClear={clearable ? () => { setDraft(''); setProblem(undefined); report({ from: null, to: null }); close(true); } : undefined}
          />
        </div>
      ) : null}
    </div>
  );
}
