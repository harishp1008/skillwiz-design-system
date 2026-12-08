import { useEffect, useId, useRef, useState, type ChangeEvent, type FocusEvent, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react';
import { tokenValues } from '../../tokens/tokens.generated';
import { Icon } from '../Icon';
import s from './NumberStepper.module.css';

export type NumberStepperSize = 'sm' | 'md' | 'lg';

const ms = (name: string) => parseFloat(String((tokenValues as Record<string, string>)[name]));
const REPEAT_DELAY = ms('number-stepper.repeat-delay');
const REPEAT_INTERVAL = ms('number-stepper.repeat-interval');

export interface NumberStepperProps {
  /** Visible label above the control: “Custom minutes”. Always give it. */
  label: ReactNode;
  /** The current value. Use with `onChange`. */
  value?: number;
  /** Starting value when uncontrolled. Start on the most common value, not on 0. */
  defaultValue?: number;
  onChange?: (value: number) => void;
  /** Lowest allowed value. The − button greys out here. */
  min: number;
  /** Highest allowed value. The + button greys out here. */
  max: number;
  /** What the buttons change by. Arrow keys always change by 1; Page Up / Down by this step. */
  step?: number;
  /** Suffix inside the field (min, marks, attempts) so people type only the number. */
  unit?: string;
  /** The unit as it is spoken, for screen readers and the button names: “minutes”. */
  unitLabel?: string;
  size?: NumberStepperSize;
  /** Helper under the control. Say the limits here. */
  helper?: ReactNode;
  /** Error message under the control. Shown when it is given or when the typed number is past the cap. */
  error?: ReactNode;
  disabled?: boolean;
  id?: string;
  name?: string;
  /** Documentation only: hold a state for the figures. */
  forceState?: 'hover' | 'focus' | 'pressed-minus' | 'pressed-plus';
}

const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

/** A number field with − and + buttons for small whole numbers changed in steps. */
export function NumberStepper({
  label, value: controlled, defaultValue, onChange, min, max, step = 1, unit, unitLabel, size = 'md', helper, error,
  disabled, id, name, forceState,
}: NumberStepperProps) {
  const uid = useId();
  const inputId = id ?? `${uid}-value`;
  const helperId = `${uid}-helper`;
  const errorId = `${uid}-error`;

  const [inner, setInner] = useState(defaultValue ?? min);
  const value = controlled ?? inner;
  const [draft, setDraft] = useState<string | null>(null); // what is typed, while the field has focus
  const shown = draft ?? String(value);
  const typed = draft === null || draft === '' ? value : Number(draft);
  const pastMax = typed > max;
  const showError = error != null && error !== false ? true : pastMax;

  const commit = (n: number) => {
    if (controlled === undefined) setInner(n);
    onChange?.(n);
  };
  const stepBy = (delta: number) => {
    const next = clamp(value + delta, min, max);
    setDraft(null);
    if (next !== value) commit(next);
  };

  /* Hold a button: nothing for the delay, then every interval. A held press must not also fire the click. */
  const timers = useRef<{ wait?: number; tick?: number; held: boolean }>({ held: false });
  const latest = useRef({ value, min, max, step });
  latest.current = { value, min, max, step };
  const stop = () => { window.clearTimeout(timers.current.wait); window.clearInterval(timers.current.tick); };
  useEffect(() => stop, []);
  const hold = (dir: 1 | -1) => (e: PointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0 || disabled) return;
    timers.current.held = false;
    stop();
    timers.current.wait = window.setTimeout(() => {
      timers.current.held = true;
      timers.current.tick = window.setInterval(() => {
        const l = latest.current;
        const next = clamp(l.value + dir * l.step, l.min, l.max);
        if (next === l.value) { stop(); return; }
        latest.current = { ...l, value: next };
        setDraft(null);
        commit(next);
      }, REPEAT_INTERVAL);
    }, REPEAT_DELAY);
  };
  const press = (dir: 1 | -1) => () => {
    if (timers.current.held) { timers.current.held = false; return; }
    stepBy(dir * step);
  };

  const onType = (e: ChangeEvent<HTMLInputElement>) => {
    const digits = e.target.value.replace(/\D/g, ''); // whole numbers only; other characters are ignored
    setDraft(digits);
    if (digits !== '') {
      const n = Number(digits);
      if (n <= max && n >= min) commit(n);
    }
  };
  const onBlur = (e: FocusEvent<HTMLInputElement>) => {
    const text = e.currentTarget.value.replace(/\D/g, '');
    if (text === '' || Number(text) < min) { setDraft(null); return; } // back to the last valid value
    if (Number(text) > max) { setDraft(text); return; }                 // keep what was typed; the error shows
    setDraft(null);
  };
  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    const keys: Partial<Record<string, () => void>> = {
      ArrowUp: () => stepBy(1), ArrowDown: () => stepBy(-1),
      PageUp: () => stepBy(step), PageDown: () => stepBy(-step),
      Home: () => { setDraft(null); commit(min); }, End: () => { setDraft(null); commit(max); },
    };
    const act = keys[e.key];
    if (act) { e.preventDefault(); act(); }
  };

  const atMin = value <= min && !pastMax;
  const atMax = value >= max;
  const spoken = unitLabel ?? unit ?? '';
  const valuetext = `${value}${spoken ? ` ${spoken}` : ''}${atMin ? ', minimum' : atMax ? ', maximum' : ''}`;
  const describedBy = [helper ? helperId : undefined, showError && error ? errorId : undefined].filter(Boolean).join(' ') || undefined;
  const inputEl = useRef<HTMLInputElement>(null);

  const button = (dir: 1 | -1, limit: boolean) => (
    <button
      type="button"
      className={s.btn}
      data-dir={dir === 1 ? 'plus' : 'minus'}
      data-pressed={forceState === (dir === 1 ? 'pressed-plus' : 'pressed-minus') || undefined}
      tabIndex={-1}
      disabled={disabled}
      aria-disabled={limit || undefined}
      aria-label={`${dir === 1 ? 'Increase' : 'Decrease'} by ${step}${spoken ? ` ${spoken}` : ''}`}
      onPointerDown={limit ? undefined : hold(dir)}
      onPointerUp={stop}
      onPointerLeave={stop}
      onPointerCancel={stop}
      onClick={limit ? undefined : press(dir)}
    >
      <Icon name={dir === 1 ? 'plus' : 'minus'} size="sm" />
    </button>
  );

  return (
    <div className={s.root} data-size={size} data-disabled={disabled || undefined}>
      <label className={s.label} htmlFor={inputId}>{label}</label>
      <div className={s.box} data-error={showError || undefined} data-force={forceState === 'hover' || forceState === 'focus' ? forceState : undefined}>
        {button(-1, atMin)}
        <span className={s.field} onClick={() => inputEl.current?.focus()}>
          <input
            ref={inputEl}
            id={inputId}
            name={name}
            className={s.value}
            style={{ width: `${Math.max(shown.length, 1)}ch` }}
            type="text"
            inputMode="numeric"
            role="spinbutton"
            autoComplete="off"
            value={shown}
            disabled={disabled}
            aria-valuenow={value}
            aria-valuemin={min}
            aria-valuemax={max}
            aria-valuetext={valuetext}
            aria-invalid={showError || undefined}
            aria-describedby={describedBy}
            onChange={onType}
            onBlur={onBlur}
            onKeyDown={onKey}
            onFocus={(e) => e.currentTarget.select()}
          />
          {unit ? <span className={s.unit}>{unit}</span> : null}
        </span>
        {button(1, atMax)}
      </div>
      {showError && error ? (
        <p id={errorId} className={s.error}><Icon name="circle-alert" size="sm" /><span>{error}</span></p>
      ) : null}
      {helper ? <p id={helperId} className={s.helper}>{helper}</p> : null}
    </div>
  );
}
