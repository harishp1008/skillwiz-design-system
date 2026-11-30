import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { Icon } from '../Icon';
import { TextInput } from '../TextInput';
import { usePopover } from '../Dropdown/usePopover';
import { Calendar } from './Calendar';
import { DATE_FORMAT_HINT, clamp, formatDateWords, todayIso, type IsoDate } from './dateTime';
import { useDateText } from './useDateText';
import type { DateFieldProps } from './DateInput';
import s from './DateTimeInput.module.css';

export interface DateRange { from: IsoDate | null; to: IsoDate | null }

export interface DateRangeInputProps extends Pick<DateFieldProps, 'size' | 'disabled' | 'readOnly' | 'className' | 'min' | 'max' | 'today' | 'forceOpen' | 'showFocusRing'> {
  value?: DateRange;
  defaultValue?: DateRange;
  onChange?: (value: DateRange) => void;
  fromLabel?: string;
  toLabel?: string;
  /** Adds Clear to the calendar footer. */
  clearable?: boolean;
}

/** Two dates picked in one calendar: the first click sets From, the second sets To. Each field can also be typed. */
export function DateRangeInput({
  value, defaultValue, onChange, fromLabel = 'From', toLabel = 'To', size, disabled, readOnly, className, min, max, today: todayProp, forceOpen, showFocusRing, clearable,
}: DateRangeInputProps) {
  const today = todayProp ?? todayIso();
  const panelId = useId();
  const fromInput = useRef<HTMLInputElement>(null);
  const toInput = useRef<HTMLInputElement>(null);
  const [inner, setInner] = useState<DateRange>(defaultValue ?? { from: null, to: null });
  const current = value ?? inner;
  const popover = usePopover(forceOpen);
  const phase = useRef<'from' | 'to'>('from');
  const [focusDay, setFocusDay] = useState<IsoDate>(clamp(current.from ?? today, min, max));

  const report = (next: DateRange) => { if (value === undefined) setInner(next); onChange?.(next); };
  const from = useDateText({ current: current.from, min, max, today, set: (v) => report({ from: v, to: v && current.to && current.to < v ? null : current.to }) });
  const to = useDateText({ current: current.to, min: current.from && (!min || current.from > min) ? current.from : min, max, today, set: (v) => report({ ...current, to: v }) });

  useEffect(() => { const d = current.to ?? current.from; if (d) setFocusDay(d); }, [current.from, current.to]);

  const open = (which: 'from' | 'to') => {
    phase.current = which === 'to' && current.from ? 'to' : 'from';
    setFocusDay(clamp((which === 'to' ? current.to : current.from) ?? current.from ?? today, min, max));
    popover.setOpen(true);
  };
  const close = (refocus: boolean) => { popover.setOpen(false); if (refocus) (phase.current === 'to' ? toInput : fromInput).current?.focus(); };

  const pick = (day: IsoDate) => {
    if (phase.current === 'from' || !current.from || day < current.from) {
      from.pick(day);
      to.pick(null);
      report({ from: day, to: null });
      phase.current = 'to';
      return; // A range stays open after the first click.
    }
    to.pick(day);
    report({ from: current.from, to: day });
    phase.current = 'from';
    close(true);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && popover.open) { e.stopPropagation(); close(true); }
  };
  const trigger = (which: 'from' | 'to') => readOnly ? null : (
    <button
      type="button"
      className={s.trigger}
      disabled={disabled}
      aria-label={`Choose ${which === 'from' ? 'start' : 'end'} date${current[which] ? `, ${formatDateWords(current[which] as IsoDate)}` : ''}`}
      aria-haspopup="dialog"
      aria-expanded={popover.open}
      aria-controls={popover.open ? panelId : undefined}
      onClick={() => (popover.open ? close(false) : open(which))}
    >
      <Icon name="calendar" size="sm" />
    </button>
  );
  const field = (which: 'from' | 'to', label: string, text: typeof from, ref: typeof fromInput) => (
    <TextInput
      inputRef={ref}
      label={label}
      size={size}
      disabled={disabled}
      readOnly={readOnly}
      placeholder={DATE_FORMAT_HINT}
      error={text.problem}
      forceState={popover.open && phase.current === which ? 'focus' : undefined}
      value={text.draft}
      onChange={text.change}
      onFocus={() => { phase.current = which === 'to' && current.from ? 'to' : 'from'; }}
      onKeyDown={(e) => {
        if (e.altKey && e.key === 'ArrowDown') { e.preventDefault(); open(which); }
        else if (e.key === 'Enter') text.commit(e.currentTarget.value);
      }}
      onBlur={(e) => { if (!popover.wrap.current?.contains(e.relatedTarget as Node | null)) text.commit(e.currentTarget.value); }}
      trailing={trigger(which)}
    />
  );

  return (
    <div ref={popover.wrap} className={`${s.root} ${className ?? ''}`} onKeyDown={onKeyDown}>
      <div className={s.rangeWrap}>
        <div className={s.row}>
          {field('from', fromLabel, from, fromInput)}
          <span className={s.dash} aria-hidden="true">–</span>
          {field('to', toLabel, to, toInput)}
        </div>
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
              onClear={clearable ? () => { from.pick(null); to.pick(null); report({ from: null, to: null }); phase.current = 'from'; close(true); } : undefined}
            />
          </div>
        ) : null}
      </div>
    </div>
  );
}
