import { useId } from 'react';
import { Icon } from '../Icon';
import { Select, type SelectOption } from '../Select';
import s from './LocationPicker.module.css';

export interface LocationOption extends SelectOption {
  /** The subject’s two-letter code. */
  code?: string;
}

export interface LocationLevel {
  /** Subject, Unit, Topic. */
  label: string;
  options: LocationOption[];
  value?: string;
}

export interface LocationPickerProps {
  /** Each becomes a Select. */
  levels: LocationLevel[];
  /** Shown before the first one. */
  label?: string;
  /** Gives back the full path. Picking a level clears the ones after it. */
  onChange: (path: string[]) => void;
  /** Documentation only: the level whose menu is open. */
  forceOpen?: number;
}

/** Says where something will be saved, and lets them change it. Not navigation. */
export function LocationPicker({ levels, label = 'Saving to', onChange, forceOpen }: LocationPickerProps) {
  const id = useId();
  return (
    <div className={s.root} role="group" aria-labelledby={id}>
      <span className={s.label} id={id}>{label}</span>
      {levels.map((level, i) => {
        const code = level.options.find((o) => o.value === level.value)?.code;
        return (
          <span key={level.label} className={s.step}>
            {i > 0 ? <span className={s.sep} aria-hidden="true"><Icon name="chevron-right" size="md" /></span> : null}
            <Select
              label={level.label}
              options={level.options}
              value={level.value ?? ''}
              placeholder={i === 0 ? `Choose ${level.label.toLowerCase()}` : level.label}
              leading={code ? <span className={s.code}>{code}</span> : undefined}
              disabled={i > 0 && !levels[i - 1]?.value}
              open={forceOpen === i ? true : undefined}
              onChange={(v) => onChange([...levels.slice(0, i).map((l) => l.value ?? ''), v])}
            />
          </span>
        );
      })}
    </div>
  );
}
