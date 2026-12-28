import { useId, type CSSProperties } from 'react';
import { Icon } from '../Icon';
import s from './ProgressBar.module.css';

export type ProgressAppearance = 'default' | 'success' | 'neutral' | 'warning' | 'inverse';

export interface ProgressBarProps {
  /** From 0 to 1. */
  value?: number;
  /** What kind of amount it is. Default turns into success at 1. */
  appearance?: ProgressAppearance;
  /** The total isn’t known. */
  isIndeterminate?: boolean;
  /** The name, when no label is shown. */
  ariaLabel?: string;
  /** For tests. */
  testId?: string;
  /** 6 or 8. */
  size?: 'small' | 'medium';
  /** Shown above the bar. */
  label?: string;
  /** The words for the number, like “32 / 75” or “22%”. Round down before passing it. */
  valueText: string;
  /** Use hidden only when the value is already on screen. */
  valuePlacement?: 'above' | 'beside' | 'hidden';
  /** One line below. */
  helperText?: string;
  /** From 0 to 1. Draws the line. */
  target?: number;
  /** From 0 to 1. Turns on Before and after. */
  previousValue?: number;
}

const clamp = (n: number) => Math.min(1, Math.max(0, n || 0));
const pct = (n: number) => `${clamp(n) * 100}%`;

/** How much of something is done or used, against a known total. Only for reading. */
export function ProgressBar({
  value = 0, appearance = 'default', isIndeterminate = false, ariaLabel, testId, size = 'small',
  label, valueText, valuePlacement = 'above', helperText, target, previousValue,
}: ProgressBarProps) {
  const id = useId();
  const v = clamp(value);
  // A score that went down is shown as a plain bar.
  const compare = !isIndeterminate && previousValue !== undefined && clamp(previousValue) <= v;
  const done = !isIndeterminate && v === 1;
  const tone = done && appearance === 'default' ? 'success' : appearance;
  const above = valuePlacement === 'above';
  const showLabel = above && Boolean(label);
  const number = (
    <span className={s.value}>
      {done && tone === 'success' ? <Icon name="check" size="sm" /> : null}
      {valueText}
    </span>
  );
  return (
    <div className={s.root} data-appearance={tone} data-size={size} data-placement={valuePlacement} data-testid={testId}>
      {above ? (
        <div className={s.head}>
          {label ? <span className={s.label} id={id}>{label}</span> : <span />}
          {number}
        </div>
      ) : null}
      <div className={s.line}>
        <div
          className={s.bar}
          role={appearance === 'neutral' ? 'meter' : 'progressbar'}
          aria-labelledby={showLabel ? id : undefined}
          aria-label={showLabel ? undefined : ariaLabel ?? label}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={isIndeterminate ? undefined : Math.floor(v * 100)}
          aria-valuetext={helperText ? `${valueText}, ${helperText}` : valueText}
        >
          <span className={s.track}>
            {isIndeterminate ? (
              <span className={s.pass}><span className={s.short} /></span>
            ) : (
              <>
                <span className={s.fill} data-added={compare || undefined} data-empty={v === 0 || undefined} style={{ '--value': pct(v) } as CSSProperties} />
                {compare ? <span className={s.before} data-empty={!previousValue || undefined} style={{ '--value': pct(previousValue) } as CSSProperties} /> : null}
              </>
            )}
          </span>
          {target !== undefined && !isIndeterminate ? <span className={s.target} style={{ insetInlineStart: pct(target) }} /> : null}
        </div>
        {valuePlacement === 'beside' ? number : null}
      </div>
      {helperText ? <p className={s.helper}>{helperText}</p> : null}
    </div>
  );
}
