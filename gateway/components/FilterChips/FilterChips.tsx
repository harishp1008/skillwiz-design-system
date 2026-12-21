import { useEffect, useRef, type KeyboardEvent } from 'react';
import { Icon } from '../Icon';
import s from './FilterChips.module.css';

export interface FilterChipOption {
  value: string;
  label: string;
  /** How many items the chip keeps, given the other filters. Large counts keep the comma. */
  count?: number;
}
export type FilterChipsSize = 'sm' | 'md';
/** Documentation only: draw hover or focus without the pointer or keyboard. */
export type FilterChipForcedState = 'hover' | 'focus';

export interface FilterChipsProps {
  options: FilterChipOption[];
  /** Single-select: the one chip on (“All” first). Multi-select: the chips that are on; none on means no filter. */
  value: string | string[];
  /** Single-select gives the chosen value; multi-select gives the chips that are on. */
  onChange: (value: string | string[]) => void;
  /** Any number on, each with a tick. Default is single-select: something is always on. */
  multiple?: boolean;
  /** M (36) on pages; S (28) inside panels, dialogs and the Genie rail. Default md. */
  size?: FilterChipsSize;
  /** Show each count. Leave counts out only when they would cost a slow query or never change the decision (date ranges). Default true. */
  showCounts?: boolean;
  /** Names the group for screen readers: “Filter by type”. */
  'aria-label': string;
  /** Multi-select: shows “Clear” once a chip is on. */
  onClear?: () => void;
  /** Only while the list is loading the first time. */
  disabled?: boolean;
  className?: string;
}

export interface FilterChipProps {
  label: string;
  count?: number;
  on?: boolean;
  /** Multi-select chips show a tick when on. */
  tick?: boolean;
  size?: FilterChipsSize;
  disabled?: boolean;
  onClick?: () => void;
  /** Documentation only. */
  forceState?: FilterChipForcedState;
}

const nf = new Intl.NumberFormat('en-US');

/** One chip. The whole pill is the target; the count is part of the label, not a separate button. */
export function FilterChip({ label, count, on = false, tick = false, size = 'md', disabled, onClick, forceState }: FilterChipProps) {
  return (
    <button
      type="button"
      className={s.chip}
      data-size={size}
      data-on={on || undefined}
      data-force={forceState}
      aria-pressed={on}
      disabled={disabled}
      onClick={onClick}
    >
      {tick && on ? <Icon name="check" size="sm" className={s.tick} /> : null}
      <span className={s.label}>{label}</span>
      {count !== undefined ? <span className={s.count}>{nf.format(count)}</span> : null}
    </button>
  );
}

export function FilterChips({ options, value, onChange, multiple = false, size = 'md', showCounts = true, 'aria-label': ariaLabel, onClear, disabled, className }: FilterChipsProps) {
  const groupRef = useRef<HTMLDivElement>(null);
  const selected = Array.isArray(value) ? value : [value];
  const key = selected.join('|');

  /* On a narrow screen the row scrolls sideways: bring the chip that is on into view. */
  useEffect(() => {
    const group = groupRef.current;
    if (!group || group.scrollWidth <= group.clientWidth) return;
    group.querySelector<HTMLElement>('[aria-pressed="true"]')?.scrollIntoView({ inline: 'nearest', block: 'nearest' });
  }, [key]);

  const toggle = (v: string) => {
    if (multiple) onChange(selected.includes(v) ? selected.filter((x) => x !== v) : [...selected, v]);
    else if (selected[0] !== v) onChange(v);
  };

  /* Single-select rows may use the arrow keys; Tab still reaches every chip. */
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (multiple || (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft')) return;
    const chips = Array.from(e.currentTarget.querySelectorAll<HTMLButtonElement>('button[aria-pressed]'));
    const i = chips.indexOf(document.activeElement as HTMLButtonElement);
    if (i < 0) return;
    e.preventDefault();
    chips[(i + (e.key === 'ArrowRight' ? 1 : chips.length - 1)) % chips.length]?.focus();
  };

  return (
    <div className={`${s.row} ${className ?? ''}`} data-size={size}>
      <div ref={groupRef} className={s.group} role="group" aria-label={ariaLabel} onKeyDown={onKeyDown}>
        {options.map((o) => (
          <FilterChip
            key={o.value}
            label={o.label}
            count={showCounts ? o.count : undefined}
            on={selected.includes(o.value)}
            tick={multiple}
            size={size}
            disabled={disabled}
            onClick={() => toggle(o.value)}
          />
        ))}
        {multiple && onClear && selected.length > 0 ? (
          <button type="button" className={s.clear} data-size={size} onClick={onClear}>Clear</button>
        ) : null}
      </div>
    </div>
  );
}
