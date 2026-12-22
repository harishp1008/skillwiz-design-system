import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { Avatar, type AvatarTone } from '../../components/Avatar';
import { Button } from '../../components/Button';
import { Checkbox } from '../../components/Checkbox';
import { Icon } from '../../components/Icon';
import { StatusPill, type StatusTone } from '../../components/StatusPill';
import { Switch } from '../../components/Switch';
import s from './TableCell.module.css';

export type CellType =
  | 'identity' | 'text' | 'two-line' | 'preview' | 'number' | 'metric' | 'fraction' | 'progress' | 'datetime' | 'duration'
  | 'status' | 'level' | 'boolean' | 'tags' | 'warning' | 'people' | 'file' | 'id'
  | 'text-input' | 'number-input' | 'select' | 'date-input' | 'switch' | 'checkbox' | 'edit-on-click'
  | 'action' | 'button' | 'icons' | 'menu' | 'expand' | 'drag';

export type CellAlign = 'left' | 'right';
export type CellEditState = 'read' | 'hover' | 'editing' | 'saving' | 'saved' | 'error';

/** Each type has a fixed alignment, so a column reads the same in every table. */
export const cellAlign = (type: CellType): CellAlign =>
  ['number', 'metric', 'fraction', 'duration', 'number-input', 'edit-on-click', 'action', 'button', 'icons', 'menu'].includes(type) ? 'right' : 'left';

export interface CellIconAction {
  icon: 'eye' | 'pencil';
  label: string;
  onClick?: () => void;
}

export interface TableCellProps {
  type: CellType;
  /** The value shown. Numbers get a thousands separator; empty shows “—”. */
  value?: string | number | boolean | null;
  /** The second line: identity detail, two-line detail, date after a relative time. */
  meta?: string;
  /** Accessible name from the column and row: “Result for Priya R.”. */
  label?: string;
  /** Identity: avatar for people, logo square for companies. */
  media?: 'person' | 'company';
  avatarTone?: AvatarTone;
  /** Status and level. */
  tone?: StatusTone;
  /** Tags: the first two show, then “+N”. */
  tags?: string[];
  /** People: three avatars, then “+N”. */
  people?: { name: string; tone?: AvatarTone }[];
  href?: string;
  /** Select options. */
  options?: string[];
  /** Number inputs. */
  min?: number;
  max?: number;
  /** Error reason shown under an editable cell. */
  error?: string;
  onRetry?: () => void;
  /** Return a promise to show Saving… and, if it rejects, the error state with Retry. */
  onCellChange?: (value: string | number | boolean) => unknown;
  onAction?: () => void;
  /** Icon buttons: at most two. */
  icons?: CellIconAction[];
  expanded?: boolean;
  /** Edit on click and saving. */
  state?: CellEditState;
}

const format = (v: TableCellProps['value']) => (typeof v === 'number' ? new Intl.NumberFormat('en-US').format(v) : String(v ?? ''));
const isEmpty = (v: TableCellProps['value']) => v === null || v === undefined || v === '' || v === '—';

/** Long file names keep their start and their extension. */
export function truncateMiddle(name: string, max = 28) {
  if (name.length <= max) return name;
  const tail = name.slice(-Math.floor(max / 2));
  return `${name.slice(0, max - tail.length - 1)}…${tail}`;
}

const isPromise = (r: unknown): r is Promise<unknown> => typeof (r as Promise<unknown> | undefined)?.then === 'function';
const reason = (e: unknown) => (e instanceof Error && e.message ? e.message : 'Not saved');

const Empty = () => <span className={s.empty}>—</span>;

function EditOnClick({ value, max, min, label, state: forced, error, onRetry, onCellChange }: TableCellProps) {
  const [inner, setInner] = useState<CellEditState>('read');
  const [draft, setDraft] = useState(String(value ?? ''));
  const [shown, setShown] = useState(String(value ?? ''));
  const state = forced ?? inner;
  const [failed, setFailed] = useState<string>();
  const ref = useRef<HTMLInputElement>(null);
  const id = useId();
  const unit = max !== undefined ? ` / ${max}` : '';
  useEffect(() => { if (inner === 'editing') ref.current?.select(); }, [inner]);
  useEffect(() => {
    if (inner !== 'saved') return;
    const t = window.setTimeout(() => setInner('read'), 1000);
    return () => window.clearTimeout(t);
  }, [inner]);
  const name = label ?? 'Value';
  const bad = (t: string) => t !== '' && max !== undefined && (Number(t) > max || Number(t) < (min ?? 0));
  const save = () => {
    if (bad(draft)) { setInner('error'); return; }
    setFailed(undefined);
    const done = () => { setShown(draft); setInner('saved'); };
    const result = onCellChange?.(Number(draft));
    if (!isPromise(result)) { done(); return; }
    setInner('saving');
    result.then(done, (e) => { setFailed(reason(e)); setInner('error'); });
  };
  const keys = (e: KeyboardEvent) => {
    if (e.key === 'Enter') { e.preventDefault(); save(); }
    if (e.key === 'Escape') { e.preventDefault(); setDraft(shown); setInner('read'); }
  };
  let body: ReactNode;
  if (state === 'editing' || state === 'error') {
    body = (
      <span className={s.editWrap}>
        <input
          ref={ref} className={`${s.control} ${s.numberW}`} inputMode="numeric" aria-label={name} data-cell-control
          aria-invalid={state === 'error' || undefined} aria-describedby={state === 'error' ? id : undefined}
          value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={keys}
          onBlur={() => { if (inner === 'editing') save(); }}
        />
        {state === 'error' ? (
          <span id={id} className={s.error}>{error ?? failed ?? `Max ${max}`} · <button type="button" className={s.retry} onClick={() => (onRetry ? onRetry() : save())}>Retry</button></span>
        ) : null}
      </span>
    );
  } else if (state === 'saving') {
    body = <span className={s.saving}>Saving…</span>;
  } else {
    body = (
      <button type="button" className={s.read} data-force={state === 'hover' || undefined} data-cell-control aria-label={`${name}: ${shown}${unit}. Edit`} onClick={() => { setDraft(shown); setInner('editing'); }}>
        <span className={s.num}>{shown}{unit}</span>
        {state === 'saved' ? <Icon name="check" size="sm" className={s.savedTick} /> : <Icon name="pencil" size="sm" className={s.pencil} />}
      </button>
    );
  }
  return (
    <>
      {body}
      <span className={s.srOnly} aria-live="polite">{inner === 'saved' ? `${name} saved` : inner === 'error' ? `${name} not saved, max ${max}` : ''}</span>
    </>
  );
}

const toDate = (v: string) => { const d = new Date(v); return Number.isNaN(d.getTime()) ? undefined : d; };
const pad = (n: number) => String(n).padStart(2, '0');

/** Not a dropdown: a calendar icon, and it opens the date picker. */
function DateField({ value, label, invalid, onPick }: { value: string; label?: string; invalid?: boolean; onPick: (v: string) => void }) {
  const picker = useRef<HTMLInputElement>(null);
  const date = toDate(value);
  const shown = date ? new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }).format(date) : value;
  return (
    <span className={s.pick}>
      <button type="button" className={`${s.control} ${s.date}`} aria-label={label ? `${label}: ${shown}` : undefined} aria-haspopup="dialog" aria-invalid={invalid || undefined} data-cell-control onClick={() => picker.current?.showPicker()}>
        {shown}<Icon name="calendar" size="sm" />
      </button>
      <input ref={picker} type="date" className={s.picker} tabIndex={-1} aria-hidden="true" value={date ? `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}` : ''} onChange={(e) => { if (e.target.value) onPick(`${e.target.value}T00:00`); }} />
    </span>
  );
}

/** What goes inside one cell of a Data table. */
export function TableCell(props: TableCellProps) {
  const { type, value, meta, label, media = 'person', avatarTone = 'violet', tone, tags = [], people = [], href, options = [], min, max, state, onCellChange, onAction, icons = [], expanded } = props;
  const [own, setOwn] = useState(value);
  useEffect(() => { setOwn(value); }, [value]);
  const [save, setSave] = useState<{ status: 'saving' | 'error'; why?: string }>();
  const set = (v: string | number | boolean) => {
    setOwn(v);
    setSave(undefined);
    const result = onCellChange?.(v);
    if (!isPromise(result)) return;
    setSave({ status: 'saving' });
    result.then(() => setSave(undefined), (e) => setSave({ status: 'error', why: reason(e) }));
  };
  const failed = (control: ReactNode) => (save?.status === 'error' ? (
    <span className={s.editWrap}>
      {control}
      <span className={s.error} role="status">{save.why} · <button type="button" className={s.retry} onClick={() => set(own as string)}>Retry</button></span>
    </span>
  ) : control);
  const text = format(value);
  const name = label ?? text;

  if ((state === 'saving' || save?.status === 'saving') && type !== 'edit-on-click') return <span className={s.saving}>Saving…</span>;

  switch (type) {
    case 'identity':
      return (
        <span className={s.identity}>
          {meta !== undefined || media === 'company' ? (
            media === 'company'
              ? <span className={s.logo} aria-hidden="true">{text.charAt(0)}</span>
              : <Avatar name={text} tone={avatarTone} size="sm" decorative className={s.avatar} />
          ) : null}
          <span className={s.lines}>
            <span className={s.name} title={text}>{text}</span>
            {meta ? <span className={s.meta} title={meta}>{meta}</span> : null}
          </span>
        </span>
      );
    case 'text':
      return isEmpty(value) ? <Empty /> : <span className={s.text} title={text}>{text}</span>;
    case 'two-line':
    case 'datetime':
      return (
        <span className={s.lines}>
          <span className={s.text} title={text}>{text}</span>
          {meta ? <span className={s.meta} title={meta}>{meta}</span> : null}
        </span>
      );
    case 'preview':
      return <span className={s.preview} title={text}>{text}</span>;
    case 'number':
    case 'fraction':
    case 'duration':
      return isEmpty(value) ? <Empty /> : <span className={s.num}>{text}</span>;
    case 'metric':
      return isEmpty(value) ? <Empty /> : <span className={`${s.num} ${s.metric}`}>{text}</span>;
    case 'progress': {
      const pct = Math.max(0, Math.min(100, Number(value) || 0));
      return (
        <span className={s.progress} role="img" aria-label={`${name === text ? '' : `${name}: `}${pct}%`}>
          <span className={s.track}><span className={s.fill} style={{ width: `${pct}%` }} /></span>
          <span className={s.num}>{pct}%</span>
        </span>
      );
    }
    case 'status':
    case 'level':
      return isEmpty(value) ? <Empty /> : <StatusPill tone={tone ?? 'brand'} label={text} indicator={false} />;
    case 'boolean':
      return value ? <span className={s.yes}><Icon name="check" size="sm" />{typeof value === 'string' ? value : 'Yes'}</span> : <Empty />;
    case 'tags':
      return (
        <span className={s.tags} title={tags.join(', ')}>
          {tags.slice(0, 2).map((t) => <span key={t} className={s.tag}><Icon name="check" size="sm" />{t}</span>)}
          {tags.length > 2 ? <span className={s.extra}>+{tags.length - 2}</span> : null}
        </span>
      );
    case 'warning':
      return isEmpty(value) ? <Empty /> : <span className={s.warning}><Icon name="triangle-alert" size="sm" />{text}</span>;
    case 'people':
      return (
        <span className={s.people} role="img" aria-label={people.map((p) => p.name).join(', ')} title={people.map((p) => p.name).join(', ')}>
          <span className={s.stack}>{people.slice(0, 3).map((p) => <Avatar key={p.name} name={p.name} tone={p.tone ?? 'violet'} size="xs" decorative />)}</span>
          {people.length > 3 ? <span className={s.extra}>+{people.length - 3}</span> : null}
        </span>
      );
    case 'file':
      return (
        <a className={s.file} href={href ?? '#'} target="_blank" rel="noreferrer" title={text} aria-label={text}>
          <Icon name="file" size="sm" />{truncateMiddle(text)}
        </a>
      );
    case 'id':
      return (
        <span className={s.idWrap}>
          <span className={s.id}>{text}</span>
          <button type="button" className={`${s.iconBtn} ${s.copy}`} aria-label={`Copy ${text}`} onClick={() => void navigator.clipboard?.writeText(text)}><Icon name="copy" size="sm" /></button>
        </span>
      );
    case 'text-input':
    case 'number-input': {
      const n = type === 'number-input';
      const out = n && max !== undefined && (Number(own) > max || Number(own) < (min ?? 0));
      return failed(
        <input
          className={`${s.control} ${n ? s.numberW : s.fieldW}`} aria-label={label} inputMode={n ? 'numeric' : undefined} data-cell-control
          aria-invalid={out || save?.status === 'error' || undefined} title={out ? `Use ${min ?? 0} to ${max}` : undefined}
          value={String(own ?? '')} onChange={(e) => setOwn(e.target.value)}
          onBlur={() => { if (own !== value && !out) set(n ? Number(own) : String(own)); }}
          onKeyDown={(e) => { if (e.key === 'Enter') e.currentTarget.blur(); if (e.key === 'Escape') setOwn(value); }}
        />,
      );
    }
    case 'select':
      return failed(
        <span className={s.pick}>
          <select className={`${s.control} ${s.select}`} aria-label={label} aria-invalid={save?.status === 'error' || undefined} data-cell-control value={String(own ?? '')} onChange={(e) => set(e.target.value)}>
            {(options.length ? options : [String(value ?? '')]).map((o) => <option key={o}>{o}</option>)}
          </select>
          <Icon name="chevron-down" size="sm" className={s.chevron} />
        </span>,
      );
    case 'date-input':
      return failed(<DateField value={String(own ?? '')} label={label} invalid={save?.status === 'error'} onPick={set} />);
    case 'switch':
      return <Switch label={<span className={s.srOnly}>{label}</span>} checked={Boolean(own)} onChange={set} className={s.switch} />;
    case 'checkbox':
      return <Checkbox aria-label={label} checked={Boolean(own)} onChange={set} density="dense" className={s.check} />;
    case 'edit-on-click':
      return <EditOnClick {...props} />;
    case 'action':
      return <button type="button" className={s.action} aria-label={label} onClick={onAction}>{text}</button>;
    case 'button':
      return <Button variant="primary" size="sm" label={text} aria-describedby={undefined} onClick={onAction} className={s.button} />;
    case 'icons':
      return (
        <span className={s.icons}>
          {icons.slice(0, 2).map((i) => <button key={i.label} type="button" className={s.iconBtn} aria-label={i.label} title={i.label} onClick={i.onClick}><Icon name={i.icon} size="sm" /></button>)}
        </span>
      );
    case 'menu':
      return <button type="button" className={s.iconBtn} aria-label={label ?? 'More actions'} aria-haspopup="menu" onClick={onAction}><Icon name="ellipsis" size="sm" /></button>;
    case 'expand':
      return <button type="button" className={`${s.iconBtn} ${s.expand}`} aria-label={label ?? 'Show details'} aria-expanded={Boolean(expanded)} onClick={onAction}><Icon name="chevron-right" size="sm" /></button>;
    case 'drag':
      return <button type="button" className={`${s.iconBtn} ${s.drag}`} aria-label={label ?? 'Reorder'} onClick={onAction}><Icon name="grip" size="sm" /></button>;
  }
}
