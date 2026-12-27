import { useId, useLayoutEffect, useRef, type ChangeEvent, type InputHTMLAttributes, type ReactNode } from 'react';
import s from './Checkbox.module.css';

export type CheckboxDensity = 'default' | 'dense' | 'touch';

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size' | 'onChange' | 'children'> {
  /** Says what is true when it is checked: “Show explanations to students”. Leave out only when `aria-label` names the box (table rows). */
  label?: ReactNode;
  /** Helper text under the label, for what happens on Save. Indented to line up with the label. */
  description?: ReactNode;
  /** Only some children are on. Shows a bar, sets the native indeterminate state. Only on a parent that controls other checkboxes. */
  indeterminate?: boolean;
  /** What to do, in words. Shown under the label with an icon and linked with aria-describedby. Colour alone is never the signal. */
  error?: string;
  /** Row padding for the context. The box is always the same size. Default: forms. Dense: table cell. Touch: student screens. */
  density?: CheckboxDensity;
  onChange?: (checked: boolean, event: ChangeEvent<HTMLInputElement>) => void;
  /** Documentation only: hold a state for the figures. */
  forceState?: 'hover' | 'focus';
}

export function Checkbox({
  label, description, indeterminate = false, error, density = 'default', onChange, forceState,
  disabled, className, id, 'aria-describedby': describedBy, ...input
}: CheckboxProps) {
  const uid = useId();
  const inputId = id ?? `${uid}-input`;
  const descId = description ? `${uid}-desc` : undefined;
  const errId = error ? `${uid}-err` : undefined;
  const ref = useRef<HTMLInputElement>(null);
  // Before the first paint, so a parent that loads as mixed does not animate in.
  useLayoutEffect(() => {
    if (ref.current) ref.current.indeterminate = indeterminate;
  }, [indeterminate, input.checked]);

  return (
    <div className={`${s.wrap} ${className ?? ''}`}>
      <label className={s.root} htmlFor={inputId} data-density={density} data-disabled={disabled || undefined} data-error={error ? '' : undefined} data-force={forceState}>
        <span className={s.control}>
          <input
            ref={ref}
            id={inputId}
            type="checkbox"
            className={s.input}
            disabled={disabled}
            aria-invalid={error ? true : undefined}
            aria-describedby={[descId, errId, describedBy].filter(Boolean).join(' ') || undefined}
            onChange={(e) => onChange?.(e.target.checked, e)}
            {...input}
          />
          <span className={s.box} aria-hidden="true">
            <svg className={s.glyph} viewBox="0 0 20 20" fill="none">
              <path className={s.check} pathLength="1" d="M6 10 8.8 12.75 14 7.25" strokeLinecap="round" strokeLinejoin="round" />
              <rect className={s.bar} x="5" y="9" width="10" height="2" rx="1" fill="currentColor" />
            </svg>
          </span>
        </span>
        {label || description ? (
          <span className={s.text}>
            {label ? <span className={s.label}>{label}</span> : null}
            {description ? <span id={descId} className={s.helper}>{description}</span> : null}
          </span>
        ) : null}
      </label>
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
    </div>
  );
}

export interface CheckboxGroupProps {
  /** The group’s name for screen readers and the visible heading. */
  legend: ReactNode;
  /** Stack (default) or a row. Rows only for two or three one- or two-word labels. */
  layout?: 'stack' | 'inline';
  /** Helper text under the options. */
  helper?: ReactNode;
  /** One message for the whole group, at the bottom. */
  error?: string;
  children: ReactNode;
  className?: string;
}

/** Several independent choices under one visible legend. A fieldset. */
export function CheckboxGroup({ legend, layout = 'stack', helper, error, children, className }: CheckboxGroupProps) {
  const uid = useId();
  const errId = error ? `${uid}-err` : undefined;
  return (
    <fieldset className={`${s.group} ${className ?? ''}`} aria-describedby={errId}>
      <legend className={s.legend}>{legend}</legend>
      <div className={s.items} data-layout={layout}>{children}</div>
      {helper ? <p className={s.groupHelper}>{helper}</p> : null}
      {error ? <p id={errId} className={s.error}>{error}</p> : null}
    </fieldset>
  );
}

/** Children of a select-all line. Indented by the box plus the gap so they line up with the parent’s label. */
export function CheckboxChildren({ children }: { children: ReactNode }) {
  return <div className={s.children}>{children}</div>;
}
