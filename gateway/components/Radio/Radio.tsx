import { createContext, useContext, useId, useState, type ChangeEvent, type InputHTMLAttributes, type ReactNode } from 'react';
import s from './Radio.module.css';

export type RadioDensity = 'default' | 'touch';
export type RadioVariant = 'plain' | 'card';

interface GroupContext {
  name: string;
  value: string | undefined;
  onSelect: (value: string) => void;
  error: boolean;
  disabled: boolean;
}
const Group = createContext<GroupContext | null>(null);

export interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size' | 'onChange' | 'children' | 'value'> {
  /** What this option is: “Timed test”. Always give it; the whole label is the target. */
  label: ReactNode;
  /** The option’s value inside a group. */
  value: string;
  /** Helper under the label, for the option it explains. Indented to line up with the label. */
  description?: ReactNode;
  /** `card` for options that need a second line. The whole card is the label. Never mix cards and plain radios in one group. */
  variant?: RadioVariant;
  /** Row padding for the context. The ring is always the same size. Touch: student screens. */
  density?: RadioDensity;
  onChange?: (value: string, event: ChangeEvent<HTMLInputElement>) => void;
  /** Documentation only: hold a state for the figures. */
  forceState?: 'hover' | 'focus';
  /** Documentation only: show the red ring without a group error. */
  invalid?: boolean;
}

export function Radio({
  label, value, description, variant = 'plain', density = 'default', onChange, forceState, invalid,
  disabled, className, id, checked, defaultChecked, name, 'aria-describedby': describedBy, ...input
}: RadioProps) {
  const uid = useId();
  const inputId = id ?? `${uid}-input`;
  const descId = description ? `${uid}-desc` : undefined;
  const group = useContext(Group);
  const isDisabled = disabled || group?.disabled;
  const isError = invalid || group?.error;
  const groupProps = group
    ? { name: group.name, checked: group.value === value, onChange: (e: ChangeEvent<HTMLInputElement>) => { group.onSelect(value); onChange?.(value, e); } }
    : { name, checked, defaultChecked, onChange: (e: ChangeEvent<HTMLInputElement>) => onChange?.(value, e) };

  return (
    <label className={`${s.root} ${className ?? ''}`} htmlFor={inputId} data-variant={variant} data-density={density} data-disabled={isDisabled || undefined} data-error={isError || undefined} data-force={forceState}>
      <span className={s.control}>
        <input id={inputId} type="radio" className={s.input} value={value} disabled={isDisabled} aria-describedby={[descId, describedBy].filter(Boolean).join(' ') || undefined} {...groupProps} {...input} />
        <span className={s.ring} aria-hidden="true"><span className={s.dot} /></span>
      </span>
      <span className={s.text}>
        <span className={s.label}>{label}</span>
        {description ? <span id={descId} className={s.helper}>{description}</span> : null}
      </span>
    </label>
  );
}

export interface RadioGroupProps {
  /** The question, read with every option. Always visible. */
  legend: ReactNode;
  /** Shared by every option; makes them one group for the keyboard. */
  name?: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Stack (default) or a row. Rows only for two or three one- or two-word options. */
  layout?: 'stack' | 'inline';
  /** Helper under the options. */
  helper?: ReactNode;
  /** One message under the group, saying what to do. Every ring turns red. */
  error?: string;
  disabled?: boolean;
  children: ReactNode;
  className?: string;
}

/** Two or more options, exactly one choice. A fieldset with a visible legend. */
export function RadioGroup({ legend, name, value, defaultValue, onValueChange, layout = 'stack', helper, error, disabled = false, children, className }: RadioGroupProps) {
  const uid = useId();
  const [inner, setInner] = useState(defaultValue);
  const current = value ?? inner;
  const errId = error ? `${uid}-err` : undefined;
  const helperId = helper ? `${uid}-help` : undefined;
  const ctx: GroupContext = {
    name: name ?? uid,
    value: current,
    onSelect: (v) => { setInner(v); onValueChange?.(v); },
    error: Boolean(error),
    disabled,
  };
  return (
    <Group.Provider value={ctx}>
      <fieldset className={`${s.group} ${className ?? ''}`} role="radiogroup" aria-invalid={error ? true : undefined} aria-describedby={[helperId, errId].filter(Boolean).join(' ') || undefined} disabled={disabled}>
        <legend className={s.legend}>{legend}</legend>
        <div className={s.items} data-layout={layout}>{children}</div>
        {helper ? <p id={helperId} className={s.groupHelper}>{helper}</p> : null}
        {error ? (
          <p id={errId} className={s.error}>
            <svg className={s.errorIcon} viewBox="0 0 16 16" aria-hidden="true">
              <circle cx="8" cy="8" r="8" fill="currentColor" />
              <path d="M8 4.2v4.4" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
              <circle cx="8" cy="11.4" r="1" fill="#fff" />
            </svg>
            {error}
          </p>
        ) : null}
      </fieldset>
    </Group.Provider>
  );
}
