import { useState, type ReactNode } from 'react';
import { DateInput } from './DateInput';
import { TimeInput } from './TimeInput';
import { addMinutes, formatDayMonth, formatDuration, formatTime, todayIso, type Clock, type IsoDate } from './dateTime';
import s from './DateTimeInput.module.css';

export interface DateTimeValue { date: IsoDate | null; time: Clock | null }

export interface DateTimeInputProps {
  value?: DateTimeValue;
  defaultValue?: DateTimeValue;
  onChange?: (value: DateTimeValue) => void;
  dateLabel?: string;
  timeLabel?: string;
  /** Earliest and latest day. For a reschedule: from today to the test's end date. */
  min?: IsoDate;
  max?: IsoDate;
  /** Today, 'YYYY-MM-DD', and the time now, 'HH:mm'. Leave out to use this computer's clock. */
  today?: IsoDate;
  now?: Clock;
  /** The proctor's time zone, shown under the time. */
  zone?: string;
  /** How long the test runs. Adds the summary line, “Ends 21 Oct, 1:00 PM · 3h”. */
  durationMinutes?: number;
  /** Replaces the summary line, for example to show a second time zone. */
  summary?: ReactNode;
  /** Documentation only: hold one of the pickers open. */
  forceOpen?: 'date' | 'time';
}

/** Date and time side by side, with a line under them that says the result. Past times are disabled when the date is today. */
export function DateTimeInput({ value, defaultValue, onChange, dateLabel = 'New date', timeLabel = 'Start time', min, max, today: todayProp, now, zone, durationMinutes, summary, forceOpen }: DateTimeInputProps) {
  const today = todayProp ?? todayIso();
  const clock = now ?? (() => { const d = new Date(); return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; })();
  const [inner, setInner] = useState<DateTimeValue>(defaultValue ?? { date: null, time: null });
  const current = value ?? inner;
  const update = (next: DateTimeValue) => { if (value === undefined) setInner(next); onChange?.(next); };
  const end = current.date && current.time && durationMinutes ? addMinutes(current.date, current.time, durationMinutes) : null;
  const line = summary ?? (end && durationMinutes ? `Ends ${formatDayMonth(end.date)}, ${formatTime(end.time)} · ${formatDuration(durationMinutes)}` : null);

  return (
    <div className={s.group}>
      <div className={s.row}>
        <DateInput label={dateLabel} min={min} max={max} today={today} value={current.date} onChange={(date) => update({ ...current, date })} forceOpen={forceOpen === 'date' ? true : undefined} />
        <TimeInput
          label={timeLabel}
          zone={zone}
          value={current.time}
          disabledBefore={current.date === today ? clock : undefined}
          onChange={(time) => update({ ...current, time })}
          forceOpen={forceOpen === 'time' ? true : undefined}
        />
      </div>
      {line ? <p className={s.summary} aria-live="polite">{line}</p> : null}
    </div>
  );
}
