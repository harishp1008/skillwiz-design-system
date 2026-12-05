import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { Icon } from '../Icon';
import { TextInput, type TextInputProps } from '../TextInput';
import { usePopover } from '../Dropdown/usePopover';
import { clockMinutes, formatTime, parseTime, timeOptions, type Clock } from './dateTime';
import s from './DateTimeInput.module.css';

const FORMAT_EXAMPLE = '10:00 AM';

export interface TimeInputProps extends Pick<TextInputProps, 'label' | 'optional' | 'size' | 'disabled' | 'readOnly' | 'className' | 'id' | 'forceState'> {
  /** The time as 'HH:mm' on the 24 hour clock, or null. Shown as 10:00 AM. */
  value?: Clock | null;
  defaultValue?: Clock | null;
  onChange?: (value: Clock | null) => void;
  /** Minutes between the times in the list. People can still type any time. */
  step?: number;
  /** First and last time in the list, 'HH:mm'. */
  from?: Clock;
  to?: Clock;
  /** Times before this are shown greyed out and cannot be picked: for a date that is today, the time that has passed. */
  disabledBefore?: Clock;
  /** The proctor's time zone, “IST (UTC+5:30)”. Shown under the field; say it for anything scheduled. */
  zone?: string;
  /** Replaces the zone line. */
  helper?: TextInputProps['helper'];
  /** Replaces the field's own message. */
  error?: string;
  placeholder?: string;
  /** Documentation only: hold the list open for the figures. */
  forceOpen?: boolean;
  /** Documentation only: draw the keyboard focus ring on the active time. */
  showFocusRing?: boolean;
}

/** A time you can type or pick from a list in 15 minute steps. */
export function TimeInput({
  label, optional, size, disabled, readOnly, className, id, forceState, value, defaultValue, onChange, step = 15, from, to, disabledBefore, zone,
  helper, error, placeholder = 'HH:MM AM', forceOpen, showFocusRing,
}: TimeInputProps) {
  const listId = useId();
  const input = useRef<HTMLInputElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const [inner, setInner] = useState<Clock | null>(defaultValue ?? null);
  const current = value !== undefined ? value : inner;
  const popover = usePopover(forceOpen);
  const options = useMemo(() => timeOptions(step, from, to), [step, from, to]);
  const isOff = (t: Clock) => disabledBefore !== undefined && t < disabledBefore;
  const [draft, setDraft] = useState(current ? formatTime(current) : '');
  const [problem, setProblem] = useState<string | undefined>();
  const [active, setActive] = useState<Clock | null>(null);
  const emitted = useRef<Clock | null | undefined>(undefined);

  useEffect(() => {
    if (emitted.current !== undefined && emitted.current === current) return;
    emitted.current = undefined;
    setDraft(current ? formatTime(current) : '');
    setProblem(undefined);
  }, [current]);

  const set = (v: Clock | null) => { if (value === undefined) setInner(v); onChange?.(v); };
  const check = (text: string): { value: Clock | null; problem?: string } => {
    const r = parseTime(text);
    if (!r.ok) {
      if (r.reason === 'empty') return { value: null };
      return { value: null, problem: r.reason === 'nonexistent' ? `That time doesn’t exist. Use a time like ${FORMAT_EXAMPLE}.` : `Use a time like ${FORMAT_EXAMPLE} or 2pm.` };
    }
    if (isOff(r.value)) return { value: null, problem: `That time has passed. Pick a time from ${formatTime(disabledBefore ?? '')}.` };
    return { value: r.value };
  };
  const commit = (text: string) => {
    const r = check(text);
    setProblem(r.problem);
    emitted.current = r.value;
    setDraft(r.value ? formatTime(r.value) : text.trim());
    set(r.value);
  };
  const pick = (t: Clock) => {
    if (isOff(t)) return;
    setProblem(undefined);
    emitted.current = undefined;
    setDraft(formatTime(t));
    set(t);
    popover.setOpen(false);
    input.current?.focus();
  };

  const open = () => {
    setActive(current && options.includes(current) ? current : options.find((t) => !isOff(t)) ?? null);
    popover.setOpen(true);
  };
  const close = (refocus: boolean) => { popover.setOpen(false); if (refocus) input.current?.focus(); };

  /* Opens on the chosen time, scrolled into view, and takes focus so the arrow keys work. */
  useEffect(() => {
    if (!popover.open) return;
    const box = scroller.current;
    const target = list.current?.querySelector<HTMLElement>('[aria-selected="true"]') ?? list.current?.querySelector<HTMLElement>(':not([aria-disabled="true"])');
    if (box && target) {
      /* Scroll only as far as needed to show the chosen time, in whole options, so no option is cut at the edge. */
      const top = target.getBoundingClientRect().top - box.getBoundingClientRect().top + box.scrollTop;
      const room = box.clientHeight - target.offsetHeight;
      if (top > room) box.scrollTop = top - room + (box.clientHeight - Math.floor(box.clientHeight / target.offsetHeight) * target.offsetHeight) / 2;
    }
    if (forceOpen === undefined) list.current?.focus({ preventScroll: true });
  }, [popover.open, forceOpen]);
  useEffect(() => {
    list.current?.querySelector<HTMLElement>(`[data-time="${active}"]`)?.scrollIntoView?.({ block: 'nearest' });
  }, [active]);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && popover.open) { e.stopPropagation(); close(true); }
  };
  const onFieldKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.altKey && e.key === 'ArrowDown') { e.preventDefault(); open(); }
    else if (e.key === 'Enter') commit(e.currentTarget.value);
  };
  const onListKeyDown = (e: KeyboardEvent) => {
    const enabled = options.filter((t) => !isOff(t));
    const at = active ? enabled.indexOf(active) : -1;
    const go = (i: number) => { e.preventDefault(); setActive(enabled[Math.max(0, Math.min(enabled.length - 1, i))] ?? null); };
    if (e.key === 'ArrowDown') go(at + 1);
    else if (e.key === 'ArrowUp') go(at - 1);
    else if (e.key === 'Home') go(0);
    else if (e.key === 'End') go(enabled.length - 1);
    else if (e.key === 'PageDown') go(at + 8);
    else if (e.key === 'PageUp') go(at - 8);
    else if ((e.key === 'Enter' || e.key === ' ') && active) { e.preventDefault(); pick(active); }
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
        helper={helper ?? zone}
        error={error ?? problem}
        forceState={popover.open ? 'focus' : forceState}
        value={draft}
        onChange={(text) => { setDraft(text); if (problem) setProblem(check(text).problem); }}
        onKeyDown={onFieldKeyDown}
        onBlur={(e) => { if (!popover.wrap.current?.contains(e.relatedTarget as Node | null)) commit(e.currentTarget.value); }}
        trailing={readOnly ? null : (
          <button
            type="button"
            className={s.trigger}
            disabled={disabled}
            aria-label={current ? `Choose time, ${formatTime(current)}` : 'Choose time'}
            aria-haspopup="listbox"
            aria-expanded={popover.open}
            aria-controls={popover.open ? listId : undefined}
            onClick={() => (popover.open ? close(false) : open())}
          >
            <Icon name="clock" size="sm" />
          </button>
        )}
      />
      {popover.open ? (
        <div ref={scroller} className={`${s.panel} ${s.timePanel}`} data-placement={popover.placement}>
          <ul
            ref={list}
            id={listId}
            className={s.timeList}
            role="listbox"
            aria-label="Choose time"
            tabIndex={-1}
            aria-activedescendant={active ? `${listId}-${active.replace(':', '')}` : undefined}
            onKeyDown={onListKeyDown}
          >
            {options.map((t) => {
              const selected = t === current;
              const off = isOff(t);
              return (
                <li
                  key={t}
                  id={`${listId}-${t.replace(':', '')}`}
                  role="option"
                  className={s.time}
                  data-time={t}
                  data-active={t === active && !selected ? '' : undefined}
                  data-focus={showFocusRing && t === active ? '' : undefined}
                  aria-selected={selected}
                  aria-disabled={off || undefined}
                  onClick={() => pick(t)}
                >
                  <span>{formatTime(t)}</span>
                  {selected ? <Icon name="check" size="sm" className={s.check} /> : null}
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

/** Whole minutes from midnight, for callers that compare times. */
export const timeMinutes = clockMinutes;
