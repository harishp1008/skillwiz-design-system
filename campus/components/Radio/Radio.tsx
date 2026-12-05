import {
  createContext, useCallback, useContext, useEffect, useId, useRef, useState,
  type ChangeEvent, type InputHTMLAttributes, type ReactNode,
} from 'react';
import { Icon } from '../Icon';
import s from './Radio.module.css';

type RadioSize = 'md' | 'sm';

interface GroupContext {
  name: string;
  value: string | undefined;
  select: (value: string, event?: ChangeEvent<HTMLInputElement>) => void;
  size: RadioSize;
  disabled: boolean;
  error: boolean;
  register: (key: string, value: string, disabled: boolean) => () => void;
}
const Group = createContext<GroupContext | null>(null);

export interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size' | 'onChange' | 'children' | 'value'> {
  /** Names the option, not the action: “Proctored exam”, not “Choose proctored”. Leave out only when `aria-label` names it. */
  label?: ReactNode;
  /** One line under the label with the consequence. When the option is disabled, say why. */
  description?: ReactNode;
  /** The value this option stands for. Required inside a RadioGroup. */
  value?: string;
  /** M 20 for forms and settings, S 16 for sort menus and dense filters. Follows the group when there is one. */
  size?: RadioSize;
  /** `card` is an option card: the whole card is the hit area. Use it for exam answers and options that need a line of detail. */
  variant?: 'default' | 'card';
  /** Card only: the key letter before the answer, “A”. With `shortcuts` on the group, pressing the key picks the option. */
  marker?: string;
  /** Outside a group: every ring in a group with an error is red, so set this on a lone radio only for the figures. */
  error?: boolean;
  /** Called with the new state (always true: a radio cannot be cleared by clicking). Inside a group, use the group’s onChange. */
  onChange?: (checked: boolean, event: ChangeEvent<HTMLInputElement>) => void;
  /** Documentation only: hold a state for the figures. */
  forceState?: 'hover' | 'focus';
}

export function Radio({
  label, description, value, size, variant = 'default', marker, error, onChange, forceState,
  disabled, className, id, checked, defaultChecked, 'aria-describedby': describedBy, ...input
}: RadioProps) {
  const ctx = useContext(Group);
  const uid = useId();
  const inputId = id ?? `${uid}-input`;
  const descId = description ? `${uid}-desc` : undefined;
  const isDisabled = Boolean(disabled || ctx?.disabled);
  const reg = ctx?.register;

  useEffect(() => {
    if (!reg || !marker || value === undefined) return undefined;
    return reg(marker, value, isDisabled);
  }, [reg, marker, value, isDisabled]);

  const groupProps = ctx
    ? { name: ctx.name, checked: ctx.value === value, onChange: (e: ChangeEvent<HTMLInputElement>) => ctx.select(value ?? '', e) }
    : { name: input.name, checked, defaultChecked, onChange: (e: ChangeEvent<HTMLInputElement>) => onChange?.(e.target.checked, e) };
  const sz = size ?? ctx?.size ?? 'md';

  return (
    <label
      className={`${s.root} ${className ?? ''}`}
      htmlFor={inputId}
      data-size={sz}
      data-variant={variant}
      data-disabled={isDisabled || undefined}
      data-error={(error ?? ctx?.error) ? '' : undefined}
      data-force={forceState}
    >
      <span className={s.control}>
        <input
          {...input}
          id={inputId}
          type="radio"
          value={value}
          className={s.input}
          disabled={isDisabled}
          aria-describedby={[descId, describedBy].filter(Boolean).join(' ') || undefined}
          {...groupProps}
        />
        <span className={s.ring} aria-hidden="true">
          <span className={s.dot} />
        </span>
      </span>
      {marker ? <span className={s.marker} aria-hidden="true">{marker}</span> : null}
      {label || description ? (
        <span className={s.text}>
          {label ? <span className={s.label}>{label}</span> : null}
          {description ? <span id={descId} className={s.description}>{description}</span> : null}
        </span>
      ) : null}
    </label>
  );
}

export interface RadioGroupProps {
  /** The group’s name for screen readers and the visible heading, “Assessment type”. */
  legend: ReactNode;
  /** Controlled value. */
  value?: string;
  /** Uncontrolled starting value. Preselect the safest option in forms; leave empty in exam questions. */
  defaultValue?: string;
  /** Called with the chosen option’s value. */
  onChange?: (value: string) => void;
  /** `stacked` is the default; `inline` puts two or three short options on one line. */
  layout?: 'stacked' | 'inline';
  /** M 20 or S 16 for every option in the group. */
  size?: RadioSize;
  /** One message under the group that says what to do. Turns every ring red and sets aria-invalid. */
  error?: string;
  disabled?: boolean;
  /** Exam questions: pressing the key letter of an option (A to D) picks it when focus is not in a text field. */
  shortcuts?: boolean;
  /** Hide the legend visually when a question already names the group. It stays for screen readers. */
  hideLegend?: boolean;
  /** Input name shared by the options. Generated when left out. */
  name?: string;
  children: ReactNode;
  className?: string;
}

/** Radios that stand for one choice. A fieldset with a legend; native radios, so Tab enters once and the arrow keys move and select. */
export function RadioGroup({
  legend, value, defaultValue, onChange, layout = 'stacked', size = 'md', error, disabled = false, shortcuts = false, hideLegend, name, children, className,
}: RadioGroupProps) {
  const uid = useId();
  const [inner, setInner] = useState(defaultValue);
  const current = value !== undefined ? value : inner;
  const markers = useRef(new Map<string, { value: string; disabled: boolean }>());
  const errId = error ? `${uid}-err` : undefined;

  const select = useCallback((v: string) => {
    if (value === undefined) setInner(v);
    onChange?.(v);
  }, [value, onChange]);

  const register = useCallback((key: string, v: string, off: boolean) => {
    const k = key.toUpperCase();
    markers.current.set(k, { value: v, disabled: off });
    return () => { markers.current.delete(k); };
  }, []);

  useEffect(() => {
    if (!shortcuts || disabled) return undefined;
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) && (t as HTMLInputElement).type !== 'radio') return;
      const hit = markers.current.get(e.key.toUpperCase());
      if (hit && !hit.disabled) select(hit.value);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [shortcuts, disabled, select]);

  const ctx: GroupContext = { name: name ?? `${uid}-group`, value: current, select, size, disabled, error: Boolean(error), register };

  return (
    <Group.Provider value={ctx}>
      <fieldset
        className={`${s.group} ${className ?? ''}`}
        aria-invalid={error ? true : undefined}
        aria-describedby={errId}
        data-layout={layout}
      >
        <legend className={s.legend} data-hidden={hideLegend || undefined}>{legend}</legend>
        <div className={s.items}>{children}</div>
        {error ? (
          <p id={errId} className={s.error}>
            <Icon name="circle-alert" size="sm" className={s.errorIcon} />
            {error}
          </p>
        ) : null}
      </fieldset>
    </Group.Provider>
  );
}
