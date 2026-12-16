import { useId, useRef, useState, type KeyboardEvent } from 'react';
import { Icon } from '../Icon';
import s from './NumberField.module.css';

export type NumberFieldVariant = 'stepper' | 'unit' | 'prefix' | 'chip';
export type NumberFieldSize = 'sm' | 'md' | 'lg';

export interface NumberFieldProps {
  /** Always visible above the field. The unit is part of the accessible name. */
  label: string;
  /** Stepper for small whole numbers, unit for values with a unit, prefix for paired fields, chip for dense rows. */
  variant?: NumberFieldVariant;
  /** Small 36, medium 44 (default), large 52 (every number field under 768 px). */
  size?: NumberFieldSize;
  value?: number | null;
  defaultValue?: number | null;
  onChange?: (value: number | null) => void;
  min?: number;
  max?: number;
  /** What the buttons and ↑ ↓ move by. Shift moves by ten steps. */
  step?: number;
  /** Suffix after the value (min, %, sec, MB). In the chip variant, the singular word (mark). */
  unit?: string;
  /** Short label joined inside the left edge of the field (Neg.). */
  prefix?: string;
  /** Empty means not set. Default true; set false for required fields. */
  allowEmpty?: boolean;
  helper?: string;
  /** Replaces the helper. Out of range values raise their own error on blur. */
  error?: string;
  optional?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  /** Documentation only: draw hover, focus or the chip's edit mode without input. */
  forceState?: 'hover' | 'focus' | 'edit';
  className?: string;
}

const decimals = (n: number) => (String(n).split('.')[1] ?? '').length;
const fmt = (n: number | null | undefined) => (n === null || n === undefined || Number.isNaN(n) ? '' : String(n));
const parse = (t: string) => {
  if (t === '' || t === '-' || t === '.' || t === '-.') return null;
  const n = Number(t);
  return Number.isNaN(n) ? null : n;
};

/** A field that only takes numbers. Values outside the range are flagged, never changed. */
export function NumberField({
  label, variant = 'stepper', size = 'md', value, defaultValue = null, onChange, min, max, step = 1, unit, prefix, allowEmpty = true,
  helper, error, optional, disabled, readOnly, forceState, className,
}: NumberFieldProps) {
  const uid = useId();
  const inputId = `${uid}-input`;
  const descId = `${uid}-desc`;
  const controlled = value !== undefined;
  const [inner, setInner] = useState(fmt(controlled ? value : defaultValue));
  const [text, setText] = useState(inner);
  const [blurred, setBlurred] = useState(false);
  const [editing, setEditing] = useState(false);
  const saved = useRef(text);
  const ref = useRef<HTMLInputElement>(null);

  const shown = controlled && parse(text) !== value && !(value === null && text === '') ? fmt(value) : text;
  const num = parse(shown);
  const allowNeg = min === undefined || min < 0;
  const out = num !== null && ((min !== undefined && num < min) || (max !== undefined && num > max));
  const rangeMsg = min !== undefined && max !== undefined ? `Use ${min} to ${max}` : min !== undefined ? `Use ${min} or more` : max !== undefined ? `Use ${max} or less` : 'Use a number';
  const invalid = out || (shown !== '' && num === null) || (shown === '' && !allowEmpty);
  const msg = error ?? (blurred && invalid ? (shown === '' && !allowEmpty ? 'Enter a number' : rangeMsg) : undefined);
  const hasHelp = !!(msg || helper);

  const commit = (t: string) => {
    setText(t);
    if (!controlled) setInner(t);
    onChange?.(parse(t));
  };
  const clean = (raw: string) => {
    let r = raw.replace(allowNeg ? /[^0-9.-]/g : /[^0-9.]/g, '');
    const neg = allowNeg && r.startsWith('-');
    r = r.replace(/-/g, '');
    const i = r.indexOf('.');
    if (i >= 0) r = r.slice(0, i + 1) + r.slice(i + 1).replace(/\./g, '');
    return (neg ? '-' : '') + r;
  };
  const move = (dir: 1 | -1, mult = 1) => {
    if (disabled || readOnly) return;
    const base = num ?? (min !== undefined && min > 0 ? min - step * dir : 0);
    let n = base + dir * step * mult;
    if (min !== undefined) n = Math.max(min, n);
    if (max !== undefined) n = Math.min(max, n);
    n = Number(n.toFixed(Math.max(decimals(step), decimals(base))));
    setBlurred(false);
    commit(String(n));
  };
  const atMin = min !== undefined && num !== null && num <= min;
  const atMax = max !== undefined && num !== null && num >= max;

  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') { e.preventDefault(); if (!atMax) move(1, e.shiftKey ? 10 : 1); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); if (!atMin) move(-1, e.shiftKey ? 10 : 1); }
    else if (variant === 'chip' && e.key === 'Enter') { e.preventDefault(); if (!invalid) { setEditing(false); } else setBlurred(true); }
    else if (variant === 'chip' && e.key === 'Escape') { e.preventDefault(); commit(saved.current); setEditing(false); setBlurred(false); }
  };

  const labelName = unit && variant !== 'chip' ? `${label}, ${unit}` : label;
  const input = (
    <input
      ref={ref}
      id={inputId}
      className={s.input}
      type="text"
      inputMode="decimal"
      role="spinbutton"
      aria-label={variant === 'chip' ? `${label}, ${unit ?? ''}`.replace(/, $/, '') : unit && variant === 'unit' ? labelName : undefined}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={num ?? undefined}
      aria-invalid={msg ? true : undefined}
      aria-describedby={hasHelp ? descId : undefined}
      value={shown}
      disabled={disabled}
      readOnly={readOnly}
      onChange={(e) => commit(clean(e.target.value))}
      onKeyDown={onKey}
      onBlur={() => { setBlurred(true); if (variant === 'chip' && !invalid) setEditing(false); }}
    />
  );

  const label$ = (
    <label className={s.label} htmlFor={inputId}>
      {label}
      {optional ? <span className={s.optional}> (optional)</span> : null}
    </label>
  );
  const help = hasHelp ? (
    <p id={descId} className={s.help} data-error={msg ? '' : undefined}>
      {msg ? <span className={s.errIcon} aria-hidden="true"><Icon name="circle-alert" size="sm" /></span> : null}
      {msg ?? helper}
    </p>
  ) : null;

  if (variant === 'chip') {
    const isEdit = editing || forceState === 'edit';
    const word = unit ? (num === 1 || num === -1 ? unit : `${unit}s`) : '';
    const sign = num !== null && num > 0 ? '+' : '';
    return (
      <div className={`${s.root} ${className ?? ''}`} data-size={size} data-disabled={disabled || undefined}>
        <span className={s.srOnly}>{label$}</span>
        {isEdit ? (
          <div className={s.chipEdit} data-error={msg ? '' : undefined} data-force="focus">
            <span className={s.chipSign} aria-hidden="true">{num !== null && num < 0 ? '' : '+'}</span>
            {input}
            {unit ? <span className={s.chipUnit}>{unit}</span> : null}
          </div>
        ) : (
          <button
            type="button"
            className={s.chip}
            disabled={disabled || readOnly}
            aria-label={`${label}: ${sign}${shown || 0} ${word}. Edit`.trim()}
            onClick={() => { saved.current = shown; setEditing(true); setTimeout(() => ref.current?.focus(), 0); }}
          >
            <span>{sign}{shown === '' ? 0 : shown} {word}</span>
            <span className={s.chipIcon} aria-hidden="true"><Icon name="pencil" size="sm" /></span>
          </button>
        )}
        {help}
      </div>
    );
  }

  const stepper = variant === 'stepper';
  return (
    <div className={`${s.root} ${className ?? ''}`} data-size={size} data-disabled={disabled || undefined} data-readonly={readOnly || undefined}>
      {label$}
      <div className={s.box} data-variant={variant} data-error={msg ? '' : undefined} data-force={forceState === 'edit' ? undefined : forceState}>
        {variant === 'prefix' && prefix ? <span className={s.prefix}>{prefix}</span> : null}
        {stepper && !readOnly ? (
          <button type="button" className={s.step} data-side="start" tabIndex={-1} aria-label={`Decrease ${label}`} aria-disabled={disabled || atMin || undefined} onClick={() => !atMin && move(-1)} disabled={disabled}>
            <Icon name="minus" size="sm" />
          </button>
        ) : null}
        <div className={s.inner} data-center={stepper ? '' : undefined}>
          {input}
          {(variant === 'unit' || (stepper && readOnly)) && unit ? <span className={s.suffix}>{unit}</span> : null}
        </div>
        {stepper && !readOnly ? (
          <button type="button" className={s.step} data-side="end" tabIndex={-1} aria-label={`Increase ${label}`} aria-disabled={disabled || atMax || undefined} onClick={() => !atMax && move(1)} disabled={disabled}>
            <Icon name="plus" size="sm" />
          </button>
        ) : null}
      </div>
      {help}
    </div>
  );
}
