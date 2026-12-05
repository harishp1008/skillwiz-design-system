import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { Icon } from '../Icon';
import { TextInput, type TextInputProps } from '../TextInput';
import { usePopover } from '../Dropdown/usePopover';
import { Calendar } from './Calendar';
import { DATE_FORMAT_HINT, clamp, formatDateWords, inRange, todayIso, type IsoDate } from './dateTime';
import { useDateText } from './useDateText';
import s from './DateTimeInput.module.css';

export type DateFieldProps = Pick<TextInputProps, 'label' | 'optional' | 'size' | 'disabled' | 'readOnly' | 'className' | 'id' | 'placeholder' | 'forceState'> & {
  /** Under the field. Defaults to the format, “DD MMM YYYY”: the format is never only in the placeholder. */
  helper?: TextInputProps['helper'];
  /** Replaces the field's own message, for a rule only the form knows. */
  error?: string;
  /** The earliest and latest day, 'YYYY-MM-DD'. Days outside stay visible in the calendar, greyed out. */
  min?: IsoDate;
  max?: IsoDate;
  /** Today, 'YYYY-MM-DD'. Leave out to use this computer's date. */
  today?: IsoDate;
  /** Documentation only: hold the calendar open for the figures. */
  forceOpen?: boolean;
  /** Documentation only: draw the keyboard focus ring on the focus day. */
  showFocusRing?: boolean;
  /** Documentation only: the month and day the open calendar starts on, when it is not the selected day. */
  forceFocusDay?: IsoDate;
  /** Documentation only: start with this text instead of the value, to show an error on something typed. */
  initialText?: string;
};

export interface DateInputProps extends DateFieldProps {
  /** The picked day as 'YYYY-MM-DD', or null. */
  value?: IsoDate | null;
  defaultValue?: IsoDate | null;
  onChange?: (value: IsoDate | null) => void;
  /** Adds Clear to the calendar footer, for optional fields. */
  clearable?: boolean;
}

/** A date you can type or pick. One format shown back, whatever was typed. */
export function DateInput({
  label, optional, size, disabled, readOnly, className, id, placeholder = DATE_FORMAT_HINT, forceState, helper = DATE_FORMAT_HINT, error,
  min, max, today: todayProp, forceOpen, showFocusRing, forceFocusDay, initialText, value, defaultValue, onChange, clearable,
}: DateInputProps) {
  const today = todayProp ?? todayIso();
  const panelId = useId();
  const input = useRef<HTMLInputElement>(null);
  const [inner, setInner] = useState<IsoDate | null>(defaultValue ?? null);
  const current = value !== undefined ? value : inner;
  const popover = usePopover(forceOpen);
  const [focusDay, setFocusDay] = useState<IsoDate>(forceFocusDay ?? clamp(current ?? today, min, max));
  const text = useDateText({ current, min, max, today, initialText, set: (v) => { if (value === undefined) setInner(v); onChange?.(v); } });

  useEffect(() => { if (current && !forceFocusDay) setFocusDay(current); }, [current, forceFocusDay]);

  const open = () => { setFocusDay(clamp(current ?? today, min, max)); popover.setOpen(true); };
  const close = (refocus: boolean) => { popover.setOpen(false); if (refocus) input.current?.focus(); };
  const pick = (day: IsoDate | null) => { text.pick(day); close(true); };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && popover.open) { e.stopPropagation(); close(true); }
  };
  const onFieldKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.altKey && e.key === 'ArrowDown') { e.preventDefault(); open(); }
    else if (e.key === 'Enter') text.commit(e.currentTarget.value);
  };

  return (
    <div ref={popover.wrap} className={s.root} onKeyDown={onKeyDown}>
      <TextInput
        id={id}
        className={className}
        inputRef={input}
        label={label}
        optional={optional}
        size={size}
        disabled={disabled}
        readOnly={readOnly}
        placeholder={placeholder}
        helper={helper}
        error={error ?? text.problem}
        forceState={popover.open ? 'focus' : forceState}
        value={text.draft}
        onChange={text.change}
        onKeyDown={onFieldKeyDown}
        onBlur={(e) => { if (!popover.wrap.current?.contains(e.relatedTarget as Node | null)) text.commit(e.currentTarget.value); }}
        trailing={readOnly ? null : (
          <button
            type="button"
            className={s.trigger}
            disabled={disabled}
            aria-label={current ? `Choose date, ${formatDateWords(current)}` : 'Choose date'}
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
        <div id={panelId} role="dialog" aria-label="Choose date" className={`${s.panel} ${s.calendarPanel}`} data-placement={popover.placement}>
          <Calendar
            id={panelId}
            focusDay={focusDay}
            onFocusDay={setFocusDay}
            selected={current}
            today={today}
            min={min}
            max={max}
            autoFocus={forceOpen === undefined}
            showFocusRing={showFocusRing}
            onPick={pick}
            onToday={() => { if (inRange(today, min, max)) pick(today); }}
            onClear={clearable ? () => pick(null) : undefined}
          />
        </div>
      ) : null}
    </div>
  );
}
