import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { Icon } from '../Icon';
import { Calendar } from './Calendar';
import { addDays, clockOf, daysIn, formatDate, formatTime, inZone, isoOf, minutesOf, offsetOf, partsOf, zoneName } from './dates';
import s from './DateTimeField.module.css';
import { readDate, readTime } from './parse';
import { TimeList } from './TimeList';

export type DateTimeFieldType = 'datetime' | 'date' | 'time';
export type DateTimeFieldSpacing = 'default' | 'compact';
type Half = 'date' | 'time';

export interface DatePickerProps {
  /** “YYYY-MM-DD”. Default today: days before it can't be picked or typed. */
  minDate?: string;
  maxDate?: string;
  /** Return true for a day off, such as a holiday. */
  disabledDateFilter?: (date: string) => boolean;
  /** 0 is Sunday. Default 1, Monday. */
  weekStartDay?: number;
  /** Default “ddd, D MMM YYYY”. */
  dateFormat?: string;
  /** The other end of the pair, as a value. This field is then the later one: it must come after. */
  rangeWith?: string;
  isInvalid?: boolean;
}
export interface TimePickerProps {
  /** “HH:mm” values for the list. Default every 30 minutes, ending with 23:59. */
  times?: string[];
  /** Default “h:mm A”. */
  timeFormat?: string;
  /** Lets them type any minute. Default true. */
  timeIsEditable?: boolean;
  isInvalid?: boolean;
}

export interface DateTimeFieldProps {
  /** Which boxes show. */
  type?: DateTimeFieldType;
  /** What the moment means: Opens, Closes. */
  label: string;
  /** ISO with the offset, “2026-11-05T10:00+05:30”; “2026-11-05” for a date; “10:00” for a time. */
  value?: string;
  defaultValue?: string;
  /** Runs when a full, real value is set, and with "" when it is cleared. */
  onChange?: (value: string) => void;
  isRequired?: boolean;
  isDisabled?: boolean;
  isInvalid?: boolean;
  isReadOnly?: boolean;
  /** Replaces the time zone under the field. "" shows nothing. */
  helperText?: string;
  /** Takes the helper's place. */
  errorMessage?: string;
  /** IANA name. Default Asia/Kolkata. */
  timeZone?: string;
  /** 44 or 36 high. */
  spacing?: DateTimeFieldSpacing;
  datePickerProps?: DatePickerProps;
  timePickerProps?: TimePickerProps;
  /** The clock used for “today” and passed times. Default: the moment it renders. */
  now?: Date;
  /** Documentation only: draw one moment without the pointer or keyboard. */
  forceState?: 'hover' | 'focus-date' | 'focus-time';
  /** Documentation only: show a panel open, in place. */
  defaultOpen?: Half;
  /** Documentation only: text in a box as typed, before they leave it. */
  drawText?: { date?: string; time?: string };
  /** Documentation only: the time row drawn under the pointer, or null for none. */
  drawActiveTime?: string | null;
  className?: string;
}

const EVERY_HALF_HOUR = [...Array.from({ length: 48 }, (_, i) => clockOf(i * 30)), '23:59'];

/** A day, a time, or both. Type it or pick it. */
export function DateTimeField({
  type = 'datetime', label, value, defaultValue, onChange, isRequired = false, isDisabled = false, isInvalid = false, isReadOnly = false,
  helperText, errorMessage, timeZone = 'Asia/Kolkata', spacing = 'default', datePickerProps = {}, timePickerProps = {}, now, forceState, defaultOpen, drawText, drawActiveTime, className,
}: DateTimeFieldProps) {
  const uid = useId();
  const root = useRef<HTMLDivElement>(null);
  const dateInput = useRef<HTMLInputElement>(null);
  const timeInput = useRef<HTMLInputElement>(null);
  const hasDate = type !== 'time';
  const hasTime = type !== 'date';
  const clock = inZone(now ?? new Date(), timeZone);
  const today = clock.date;
  const { minDate = today, maxDate, disabledDateFilter, weekStartDay = 1, dateFormat, rangeWith } = datePickerProps;
  const { times = EVERY_HALF_HOUR, timeFormat, timeIsEditable = true } = timePickerProps;

  /* A value, read as a day and a time in this zone. */
  const split = (v?: string): { date: string | null; time: number | null } => {
    if (!v) return { date: null, time: null };
    if (type === 'time' && /^\d{2}:\d{2}$/.test(v)) return { date: null, time: minutesOf(v) };
    if (/(Z|[+-]\d{2}:\d{2})$/.test(v)) { const z = inZone(new Date(v), timeZone); return { date: z.date, time: z.minutes }; }
    return { date: v.slice(0, 10), time: v.length > 10 ? minutesOf(v.slice(11, 16)) : null };
  };
  const join = (date: string | null, time: number | null) => {
    if (type === 'date') return date;
    if (type === 'time') return time === null ? null : clockOf(time);
    return date && time !== null ? `${date}T${clockOf(time)}${offsetOf(date, time, timeZone)}` : null;
  };

  const start = split(value ?? defaultValue);
  const showDate = (d: string | null) => (d ? formatDate(d, dateFormat) : '');
  const showTime = (t: number | null) => (t === null ? '' : formatTime(t, timeFormat));
  const [date, setDate] = useState(start.date);
  const [time, setTime] = useState(start.time);
  const [dateText, setDateText] = useState(showDate(start.date));
  const [timeText, setTimeText] = useState(showTime(start.time));
  const [dateError, setDateError] = useState<string>();
  const [timeError, setTimeError] = useState<string>();

  /* A controlled value that changes from outside replaces what is shown. */
  const [seen, setSeen] = useState(value);
  if (value !== seen) {
    setSeen(value);
    const next = split(value);
    if (value !== undefined && value !== join(date, time)) {
      setDate(next.date); setTime(next.time); setDateText(showDate(next.date)); setTimeText(showTime(next.time));
      setDateError(undefined); setTimeError(undefined);
    }
  }

  const [open, setOpen] = useState<Half | null>(defaultOpen ?? null);
  const [takeFocus, setTakeFocus] = useState(false);
  const [month, setMonth] = useState(date ?? today);
  const [focusDay, setFocusDay] = useState(date ?? today);
  const locked = isDisabled || isReadOnly;

  /* The other end of the pair. */
  const other = rangeWith ? split(rangeWith) : { date: null, time: null };

  const blocked = (iso: string) => {
    if (other.date && iso < other.date) return 'before it opens';
    if (iso < minDate) return minDate === today ? 'in the past' : 'not available';
    if ((maxDate && iso > maxDate) || disabledDateFilter?.(iso)) return 'not available';
    return null;
  };
  const dayError = (iso: string) => {
    const why = blocked(iso);
    if (!why || why === 'before it opens') return undefined; /* the order message covers it */
    return why === 'in the past' || iso < minDate ? 'Choose a day from today on' : 'Choose another day';
  };
  const passed = (t: number, day: string | null) => day === today && minDate >= today && t <= clock.minutes;
  const clockError = (t: number, day: string | null) => (passed(t, day) ? `Choose a time after ${formatTime(clock.minutes, timeFormat)}` : undefined);

  const emit = (d: string | null, t: number | null) => {
    if ((d && dayError(d)) || (t !== null && hasDate && clockError(t, d))) return;
    const full = join(d, t);
    if (full) onChange?.(full);
  };

  const commitDate = (text: string) => {
    const typed = text.trim();
    if (date && typed === showDate(date)) return; /* nothing changed */
    if (!typed) { setDate(null); setDateError(undefined); if (date) onChange?.(''); return; }
    const read = readDate(typed, today);
    if ('error' in read) { setDate(null); setDateError(read.error); return; }
    setDate(read.iso); setDateText(showDate(read.iso)); setMonth(read.iso); setFocusDay(read.iso);
    setDateError(dayError(read.iso));
    if (time !== null) setTimeError(clockError(time, read.iso));
    emit(read.iso, time);
  };
  const commitTime = (text: string) => {
    const typed = text.trim();
    if (time !== null && typed === showTime(time)) return;
    if (!typed) { setTime(null); setTimeError(undefined); if (time !== null) onChange?.(''); return; }
    const read = readTime(typed);
    if (read === null) { setTime(null); setTimeError('Type a time like 10:00 AM'); return; }
    setTime(read); setTimeText(showTime(read));
    setTimeError(clockError(read, hasDate ? date : null));
    emit(date, read);
  };

  /* Checked once both are filled. The message sits on the later field and names the other. */
  const early = other.date && date && (date < other.date || (date === other.date && (type === 'date' ? false : time !== null && other.time !== null && time <= other.time)));
  const orderError = early && other.date
    ? `Must be after it opens, ${formatDate(other.date, 'D MMM')}${other.time !== null && type !== 'date' ? `, ${formatTime(other.time, timeFormat)}` : ''}`
    : undefined;

  const error = errorMessage ?? dateError ?? timeError ?? orderError;
  const flagged = datePickerProps.isInvalid || timePickerProps.isInvalid || Boolean(dateError || timeError || orderError);
  const dateInvalid = Boolean(datePickerProps.isInvalid || dateError || orderError || (!flagged && (isInvalid || errorMessage)));
  const timeInvalid = Boolean(timePickerProps.isInvalid || timeError || (!flagged && (isInvalid || (errorMessage && !hasDate))));
  const help = error ?? helperText ?? (hasTime ? zoneName(timeZone) : '');
  const helpId = `${uid}-help`;

  const openPanel = (half: Half, focusPanel: boolean) => {
    if (locked) return;
    if (half === 'date') {
      const at = date ?? (other.date && other.date > today ? other.date : today);
      setMonth(at); setFocusDay(at);
    }
    setTakeFocus(focusPanel); setOpen(half);
  };
  const close = (refocus: boolean) => {
    const half = open;
    setOpen(null); setTakeFocus(false);
    if (refocus && half) (half === 'date' ? dateInput : timeInput).current?.focus();
  };

  useEffect(() => {
    if (!open || defaultOpen) return;
    const down = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(null); };
    document.addEventListener('pointerdown', down);
    return () => document.removeEventListener('pointerdown', down);
  }, [open, defaultOpen]);

  const leaveField = (next: Node | null) => {
    if (next && root.current?.contains(next)) return;
    if (!defaultOpen) setOpen(null);
    if (type !== 'datetime') return;
    if (dateText.trim() && !timeText.trim()) setTimeError((e) => e ?? 'Add a time');
    if (timeText.trim() && !dateText.trim()) setDateError((e) => e ?? 'Add a date');
  };

  /* The time list: passed times, and times not after it opens, can't be picked. */
  const options = times.map((clockText) => {
    const t = minutesOf(clockText);
    const beforeOpen = Boolean(other.date && date === other.date && other.time !== null && t <= other.time);
    return { value: clockText, label: formatTime(t, timeFormat), disabled: passed(t, hasDate ? date : null) || beforeOpen };
  });
  const chosenClock = time === null ? undefined : clockOf(time);
  const near = options.find((o) => !o.disabled && minutesOf(o.value) >= (date === today || !hasDate ? clock.minutes : 9 * 60))?.value;

  const { y, m } = partsOf(month);
  const canPrevious = addDays(isoOf(y, m, 1), -1) >= (other.date && other.date > minDate ? other.date : minDate);
  const canNext = !maxDate || addDays(isoOf(y, m, daysIn(y, m)), 1) <= maxDate;
  const optional = !isRequired;

  const box = (half: Half) => {
    const isDate = half === 'date';
    const solo = type !== 'datetime';
    const text = drawText?.[half] ?? (isDate ? dateText : timeText);
    const setText = isDate ? setDateText : setTimeText;
    const commit = isDate ? commitDate : commitTime;
    const chosen = isDate ? (date ? `${formatDate(date, 'dddd D MMMM YYYY')} chosen` : '') : time === null ? '' : `${showTime(time)} chosen`;
    const id = `${uid}-${half}`;
    const caption = solo ? label : isDate ? label : 'Time';
    const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
      if (e.altKey && e.key === 'ArrowDown') { e.preventDefault(); openPanel(half, true); }
      else if (e.key === 'ArrowDown' && open === half) { e.preventDefault(); setTakeFocus(true); }
      else if (e.key === 'Enter') { e.preventDefault(); commit(e.currentTarget.value); setOpen(null); }
      else if (e.key === 'Escape' && open) { e.preventDefault(); e.stopPropagation(); close(false); }
    };
    return (
      <div className={s.half} data-half={half}>
        <label className={s.label} htmlFor={id}>{caption}</label>
        {/* Focusable, so a click inside the panel never reads as leaving the field. */}
        <div className={s.anchor} tabIndex={-1}>
          <div
            className={s.box}
            data-invalid={(isDate ? dateInvalid : timeInvalid) || undefined}
            data-force={forceState === 'hover' ? 'hover' : forceState === `focus-${half}` || open === half ? 'focus' : undefined}
          >
            <button
              type="button"
              className={s.iconButton}
              aria-label={[isDate ? 'Choose date' : 'Choose time', chosen].filter(Boolean).join(', ')}
              aria-haspopup="dialog"
              aria-expanded={open === half}
              disabled={isDisabled}
              aria-disabled={isReadOnly || undefined}
              onClick={() => (open === half ? close(false) : openPanel(half, true))}
            >
              <Icon name={isDate ? 'calendar' : 'clock'} className={s.icon} />
            </button>
            {/* As wide as what it shows, so a box never cuts its own text. */}
            <span className={s.sizer} data-text={text || (isDate ? 'Choose a date' : 'Choose a time')}>
              <input
                size={1}
                ref={isDate ? dateInput : timeInput}
                id={id}
                className={s.input}
                type="text"
                autoComplete="off"
                value={text}
                placeholder={isDate ? 'Choose a date' : 'Choose a time'}
                aria-label={solo ? undefined : isDate ? 'Date' : 'Time'}
                aria-invalid={(isDate ? dateInvalid : timeInvalid) || undefined}
                aria-describedby={help ? helpId : undefined}
                required={isRequired}
                disabled={isDisabled}
                readOnly={isReadOnly || (!isDate && !timeIsEditable)}
                onClick={() => { if (open !== half) openPanel(half, false); }}
                onChange={(e) => setText(e.target.value)}
                onBlur={(e) => commit(e.currentTarget.value)}
                onKeyDown={onKeyDown}
              />
            </span>
          </div>
          {open === half && !locked ? (
            <Panel title={isDate ? label : `${label}, time`} half={half} still={Boolean(defaultOpen)} onClose={() => close(true)}>
              {isDate ? (
                <Calendar
                  month={month}
                  focus={focusDay}
                  selected={date ?? undefined}
                  today={today}
                  rangeStart={other.date ?? undefined}
                  weekStartDay={weekStartDay}
                  blocked={blocked}
                  canPrevious={canPrevious}
                  canNext={canNext}
                  onMonth={(next) => setMonth(next)}
                  onFocusDay={setFocusDay}
                  onPick={(iso) => { setDate(iso); setDateText(showDate(iso)); setFocusDay(iso); setDateError(undefined); if (time !== null) setTimeError(clockError(time, iso)); emit(iso, time); close(true); }}
                  onClear={optional && date ? () => { setDate(null); setDateText(''); setDateError(undefined); onChange?.(''); close(true); } : undefined}
                  takeFocus={takeFocus}
                />
              ) : (
                <TimeList
                  options={options}
                  value={chosenClock}
                  start={near}
                  label={caption}
                  takeFocus={takeFocus}
                  drawActive={drawActiveTime}
                  onPick={(picked) => { const t = minutesOf(picked); setTime(t); setTimeText(showTime(t)); setTimeError(undefined); emit(date, t); close(true); }}
                />
              )}
            </Panel>
          ) : null}
        </div>
      </div>
    );
  };

  return (
    <div
      ref={root}
      className={`${s.root} ${className ?? ''}`}
      role={type === 'datetime' ? 'group' : undefined}
      aria-labelledby={type === 'datetime' ? `${uid}-group` : undefined}
      data-type={type}
      data-spacing={spacing}
      data-disabled={isDisabled || undefined}
      data-readonly={isReadOnly || undefined}
      onBlur={(e) => leaveField(e.relatedTarget as Node | null)}
    >
      {type === 'datetime' ? <span id={`${uid}-group`} className={s.hidden}>{label}</span> : null}
      <div className={s.row}>
        {hasDate ? box('date') : null}
        {hasTime ? box('time') : null}
      </div>
      {help ? (
        <p id={helpId} className={s.help} data-error={error ? '' : undefined}>
          {error ? <Icon name="circle-alert" size="sm" className={s.errorIcon} /> : null}
          {help}
        </p>
      ) : null}
    </div>
  );
}

/** Below the box on a wide screen, a bottom sheet on a phone. */
function Panel({ title, half, still, onClose, children }: { title: string; half: Half; still: boolean; onClose: () => void; children: ReactNode }) {
  return (
    <>
      {still ? null : <div className={s.scrim} aria-hidden="true" onClick={onClose} />}
      <div
        className={s.panel}
        data-half={half}
        data-still={still || undefined}
        role="dialog"
        aria-label={title}
        onKeyDown={(e) => {
          if (e.key !== 'Escape') return;
          e.preventDefault(); e.stopPropagation(); onClose();
        }}
      >
        <div className={s.sheetHead}>
          <span className={s.sheetTitle}>{title}</span>
          <button type="button" className={s.sheetClose} aria-label="Close" onClick={onClose}><Icon name="x" size="md" /></button>
        </div>
        {children}
      </div>
    </>
  );
}
