import { useId, useLayoutEffect, useRef, useState, type ChangeEvent, type TextareaHTMLAttributes } from 'react';
import { Icon } from '../Icon';
import s from './Textarea.module.css';

export type TextareaCountBy = 'characters' | 'words';

export interface TextareaProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'rows' | 'maxLength'> {
  /** Always visible above the field: never only a placeholder. */
  label: string;
  /** Lines at the start. Default 3 (84). */
  rows?: number;
  /** Lines before it scrolls inside. Default 8 (184). */
  maxRows?: number;
  /** Shows a counter only when there is a real limit. Never cuts the text: over the limit it errors. */
  limit?: number;
  /** Count characters (short fields with a storage limit) or words (answers marked by length). */
  countBy?: TextareaCountBy;
  /** Help under the field: where the text shows. The placeholder gives an example, never the instruction. */
  helper?: string;
  /** Replaces the helper, with an icon. */
  error?: string;
  /** Keeps the label for screen readers but hides it, where the question above already names the field. */
  hideLabel?: boolean;
  /** Adds “(optional)” to the label. Mark the optional ones, not the required ones. */
  optional?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  /** Documentation only: draw hover or focus without the pointer or keyboard. */
  forceState?: 'hover' | 'focus';
  className?: string;
}

const countOf = (t: string, by: TextareaCountBy) => (by === 'words' ? (t.trim() === '' ? 0 : t.trim().split(/\s+/).length) : t.length);

/** Several lines of plain text that grows with what is typed, up to a limit. */
export function Textarea({
  label, rows = 3, maxRows = 8, limit, countBy = 'characters', helper, error, optional, disabled, readOnly, forceState, hideLabel, className,
  id, value, defaultValue, onChange, ...rest
}: TextareaProps) {
  const uid = useId();
  const fieldId = id ?? `${uid}-field`;
  const descId = `${uid}-desc`;
  const ref = useRef<HTMLTextAreaElement>(null);
  const controlled = value !== undefined;
  const [inner, setInner] = useState(String(defaultValue ?? ''));
  const text = controlled ? String(value) : inner;
  const [live, setLive] = useState('');
  const stage = useRef(0);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = 'auto';
    const border = el.offsetHeight - el.clientHeight;
    el.style.height = `${el.scrollHeight + border}px`;
  }, [text, rows, maxRows]);

  const handle = (e: ChangeEvent<HTMLTextAreaElement>) => {
    if (!controlled) setInner(e.target.value);
    onChange?.(e);
    if (limit) {
      const c = countOf(e.target.value, countBy);
      const st = c > limit ? 3 : c === limit ? 2 : c >= limit * 0.8 ? 1 : 0;
      if (st !== stage.current) {
        stage.current = st;
        setLive(st === 3 ? `Over the limit by ${c - limit} ${countBy}` : st === 2 ? `Limit reached, ${limit} ${countBy}` : st === 1 ? `${limit - c} ${countBy} left` : '');
      }
    }
  };

  const count = countOf(text, countBy);
  const over = limit !== undefined && count > limit;
  const msg = error ?? (over ? `Shorten to ${limit} ${countBy}` : undefined);
  const hasHelp = !!(msg || helper);
  const counter = limit !== undefined ? `${count} / ${limit}${countBy === 'words' ? ' words' : ''}` : null;

  return (
    <div
      className={`${s.root} ${className ?? ''}`}
      data-disabled={disabled || undefined}
      data-readonly={readOnly || undefined}
      style={{ ['--ta-rows' as string]: rows, ['--ta-max-rows' as string]: maxRows }}
    >
      <label className={`${s.label} ${hideLabel ? s.srOnly : ''}`} htmlFor={fieldId}>
        {label}
        {optional ? <span className={s.optional}> (optional)</span> : null}
      </label>
      <textarea
        {...rest}
        ref={ref}
        id={fieldId}
        className={s.area}
        data-error={msg ? '' : undefined}
        data-force={forceState}
        data-rows={rows !== 3 ? '' : undefined}
        data-max-rows={maxRows !== 8 ? '' : undefined}
        rows={1}
        value={controlled ? value : inner}
        onChange={handle}
        disabled={disabled}
        readOnly={readOnly}
        aria-invalid={msg ? true : undefined}
        aria-describedby={hasHelp ? descId : undefined}
      />
      {hasHelp || counter ? (
        <div className={s.foot}>
          <p id={descId} className={s.help} data-error={msg ? '' : undefined}>
            {msg ? <span className={s.errIcon} aria-hidden="true"><Icon name="circle-alert" size="sm" /></span> : null}
            {msg ?? helper}
          </p>
          {counter ? <span className={s.count} data-over={over || undefined}>{counter}</span> : null}
        </div>
      ) : null}
      <span className={s.srOnly} aria-live="polite">{live}</span>
    </div>
  );
}
