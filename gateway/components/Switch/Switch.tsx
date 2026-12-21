import { useId, useState, type ReactNode } from 'react';
import s from './Switch.module.css';

export type SwitchSize = 'sm' | 'md';
export type SwitchLabelPosition = 'start' | 'end';

export interface SwitchProps {
  /** Names the setting, not the action: “Shuffle questions”, not “Turn on shuffle”. */
  label: ReactNode;
  /** Optional line under the label that says what happens when it is on. */
  description?: ReactNode;
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  /** M 36 × 20 by default; S 28 × 16 inside dense rows. */
  size?: SwitchSize;
  /** Start puts the label first, in settings lists (default). End puts the switch first, in short inline rows. */
  labelPosition?: SwitchLabelPosition;
  /** Adds “On / Off” where colour and position alone are a risk (projected screens, very long lists). */
  showStateText?: boolean;
  /** While a remote save runs: spinner in the thumb, row inert, aria-busy. */
  saving?: boolean;
  /** Disabled rows say why in the description. */
  disabled?: boolean;
  /** Documentation only: draw hover or focus without the pointer or keyboard. */
  forceState?: 'hover' | 'focus';
  className?: string;
}

/** Turns one setting on or off, and the change takes effect straight away. The whole row is the click target. */
export function Switch({
  label, description, checked, defaultChecked = false, onChange, size = 'md', labelPosition = 'start', showStateText, saving, disabled, forceState, className,
}: SwitchProps) {
  const uid = useId();
  const labelId = `${uid}-label`;
  const descId = `${uid}-desc`;
  const controlled = checked !== undefined;
  const [inner, setInner] = useState(defaultChecked);
  const on = controlled ? checked : inner;
  const inert = disabled || saving;

  const toggle = () => {
    if (inert) return;
    if (!controlled) setInner(!on);
    onChange?.(!on);
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-labelledby={labelId}
      aria-describedby={description ? descId : undefined}
      aria-busy={saving || undefined}
      aria-disabled={inert || undefined}
      disabled={disabled}
      className={`${s.root} ${className ?? ''}`}
      data-size={size}
      data-on={on || undefined}
      data-saving={saving || undefined}
      data-desc={description ? '' : undefined}
      data-start={labelPosition === 'start' || undefined}
      data-force={forceState}
      onClick={toggle}
    >
      <span className={s.text}>
        <span id={labelId} className={s.label}>{label}</span>
        {description ? <span id={descId} className={s.desc}>{description}</span> : null}
      </span>
      {showStateText ? <span className={s.state} aria-hidden="true">{on ? 'On' : 'Off'}</span> : null}
      <span className={s.track} aria-hidden="true">
        <span className={s.thumb}>{saving ? <span className={s.spin} /> : null}</span>
      </span>
    </button>
  );
}
