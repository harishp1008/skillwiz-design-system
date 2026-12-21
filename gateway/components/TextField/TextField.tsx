import { useId, useRef, useState, type ChangeEvent, type InputHTMLAttributes } from 'react';
import { Icon, type IconName } from '../Icon';
import s from './TextField.module.css';

export type TextFieldSize = 'sm' | 'md' | 'lg';
export type TextFieldTrailing = 'clear' | 'reveal' | 'none';

export interface TextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'prefix' | 'maxLength'> {
  /** Always visible above the field: never only a placeholder. */
  label: string;
  /** Small 36 (dense forms, table cells), medium 44 (default), large 52 (sign in, and every field under 768 px). */
  size?: TextFieldSize;
  /** Help under the container. Put the format here, not in the placeholder. */
  helper?: string;
  /** What to do, in the field’s words. Replaces the helper, with an icon. */
  error?: string;
  /** Optional icon on the left that says what kind of value goes in (mail, user). Not decoration. */
  leadingIcon?: IconName;
  /** Clear appears once there is text; reveal shows and hides a password. One trailing element at a time. */
  trailing?: TextFieldTrailing;
  /** A fixed label joined to the left of the field: “Marks”. */
  prefix?: string;
  /** A fixed unit on the right of the value: “min”, “%”. */
  suffix?: string;
  /** Shows a counter right of the helper, and turns it red when over. */
  maxLength?: number;
  /** Adds “(optional)” to the label. Mark the optional ones, not the required ones. */
  optional?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  /** Documentation only: a static trailing icon (help, valid check). */
  trailingIcon?: IconName;
  /** Documentation only: draw hover or focus without the pointer or keyboard. */
  forceState?: 'hover' | 'focus';
  className?: string;
}

/** One line of typed text with a label above and help or an error below. */
export function TextField({
  label, size = 'md', helper, error, leadingIcon, trailing = 'none', prefix, suffix, maxLength, optional, disabled, readOnly,
  trailingIcon, forceState, className, id, value, defaultValue, onChange, type = 'text', ...rest
}: TextFieldProps) {
  const uid = useId();
  const inputId = id ?? `${uid}-input`;
  const descId = `${uid}-desc`;
  const ref = useRef<HTMLInputElement>(null);
  const controlled = value !== undefined;
  const [inner, setInner] = useState(String(defaultValue ?? ''));
  const text = controlled ? String(value) : inner;
  const [revealed, setRevealed] = useState(false);

  const handle = (e: ChangeEvent<HTMLInputElement>) => {
    if (!controlled) setInner(e.target.value);
    onChange?.(e);
  };
  const clear = () => {
    if (controlled) {
      const el = ref.current;
      if (el) {
        const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
        setter?.call(el, '');
        el.dispatchEvent(new Event('input', { bubbles: true }));
      }
    } else {
      setInner('');
    }
    ref.current?.focus();
  };

  const over = maxLength !== undefined && text.length > maxLength;
  const showHelp = !!(error || helper);
  const showClear = trailing === 'clear' && text.length > 0 && !disabled && !readOnly;
  const showReveal = trailing === 'reveal' && !disabled && !readOnly;

  return (
    <div className={`${s.root} ${className ?? ''}`} data-size={size} data-disabled={disabled || undefined} data-readonly={readOnly || undefined}>
      <label className={s.label} htmlFor={inputId}>
        {label}
        {optional ? <span className={s.optional}> (optional)</span> : null}
      </label>
      <div className={s.box} data-error={error ? '' : undefined} data-force={forceState} data-prefixed={prefix ? '' : undefined}>
        {prefix ? <span className={s.prefix}>{prefix}</span> : null}
        <div className={s.inner}>
          {leadingIcon ? <span className={s.icon} aria-hidden="true"><Icon name={leadingIcon} size="sm" /></span> : null}
          <input
            {...rest}
            ref={ref}
            id={inputId}
            className={s.input}
            type={trailing === 'reveal' && !revealed ? 'password' : trailing === 'reveal' ? 'text' : type}
            value={controlled ? value : inner}
            onChange={handle}
            disabled={disabled}
            readOnly={readOnly}
            aria-invalid={error ? true : undefined}
            aria-describedby={showHelp ? descId : undefined}
          />
          {suffix ? <span className={s.suffix}>{suffix}</span> : null}
          {showClear ? (
            <button type="button" className={s.action} aria-label="Clear" onClick={clear}><Icon name="x" size="sm" /></button>
          ) : null}
          {showReveal ? (
            <button type="button" className={s.action} aria-label={revealed ? 'Hide password' : 'Show password'} aria-pressed={revealed} onClick={() => setRevealed((r) => !r)}>
              <Icon name={revealed ? 'eye-off' : 'eye'} size="sm" />
            </button>
          ) : null}
          {readOnly ? <span className={s.icon} aria-hidden="true"><Icon name="lock" size="sm" /></span> : null}
          {!readOnly && !showClear && !showReveal && trailingIcon ? <span className={s.icon} aria-hidden="true"><Icon name={trailingIcon} size="sm" /></span> : null}
        </div>
      </div>
      {showHelp || maxLength !== undefined ? (
        <div className={s.foot}>
          <p id={descId} className={s.help} data-error={error ? '' : undefined}>
            {error ? <span className={s.errIcon} aria-hidden="true"><Icon name="circle-alert" size="sm" /></span> : null}
            {error ?? helper}
          </p>
          {maxLength !== undefined ? <span className={s.count} data-over={over || undefined}>{text.length} / {maxLength}</span> : null}
        </div>
      ) : null}
    </div>
  );
}
