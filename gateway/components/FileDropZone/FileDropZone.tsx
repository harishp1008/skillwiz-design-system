import { useEffect, useId, useRef, useState, type DragEvent, type ReactNode } from 'react';
import { Icon } from '../Icon';
import s from './FileDropZone.module.css';

export type FileDropZoneSize = 'sm' | 'lg';
export type FileRowStatus = 'ready' | 'uploading' | 'done' | 'error';
export type FileRejection = { file: File; reason: 'type' | 'size' };

export interface FileTemplate { label: string; href: string }

export interface FileDropZoneProps {
  /** L when the file is the point of the screen, S when it is one field in a form. */
  size?: FileDropZoneSize;
  /** The types the system picker allows, as the `accept` attribute: “.xls,.xlsx,.docx”. Still checked after picking. */
  accept?: string;
  /** Largest file in bytes. A bigger file is handed back as a rejection with reason “size”. */
  maxSize?: number;
  /** A zone that takes several files lists one file row each under it. */
  multiple?: boolean;
  /** What the zone says. A closing word “browse” becomes the purple link. */
  title?: string;
  /** Formats and maximum size, in the words people use. When disabled, says why. */
  helper?: string;
  /** Optional links for uploads that must follow a format. Large zone only. */
  templates?: FileTemplate[];
  /** Says why in the helper. */
  disabled?: boolean;
  /** Called with the files that passed the type check, and those refused with the reason. */
  onFiles?: (files: File[], rejected: FileRejection[]) => void;
  /** Documentation only: draw a state without a pointer, keyboard or file. */
  forceState?: 'hover' | 'focus' | 'drag' | 'reject';
  /** Documentation only: the file name shown while a file is dragged over. */
  dragFileName?: string;
  /** Documentation only: what is allowed, shown for a wrong file. Defaults to the accept list. */
  rejectHelper?: string;
  className?: string;
}

const extOf = (name: string) => (name.includes('.') ? name.split('.').pop()!.toLowerCase() : '');

/** Type and size check, run the moment a file is dropped or picked and before any upload. */
export function checkFile(file: Pick<File, 'name' | 'type' | 'size'>, accept?: string, maxSize?: number): 'type' | 'size' | null {
  if (accept) {
    const list = accept.split(',').map((a) => a.trim().toLowerCase()).filter(Boolean);
    const ok = list.some((a) => (a.startsWith('.') ? extOf(file.name) === a.slice(1) : a.endsWith('/*') ? file.type.startsWith(a.slice(0, -1)) : file.type === a));
    if (!ok) return 'type';
  }
  if (maxSize !== undefined && file.size > maxSize) return 'size';
  return null;
}

const acceptWords = (accept?: string) => (accept ?? '').split(',').map((a) => a.trim().replace(/^\./, '')).filter(Boolean);

function Title({ text }: { text: string }) {
  const m = /^(.*?)\s*\bbrowse$/.exec(text);
  if (!m) return <>{text}</>;
  return <>{m[1]} <span className={s.link}>browse</span></>;
}

/** Where a trainer adds a file: drag it in or browse. */
export function FileDropZone({
  size = 'lg', accept, maxSize, multiple, title = 'Drag and drop your file, or browse', helper, templates, disabled, onFiles,
  forceState, dragFileName, rejectHelper, className,
}: FileDropZoneProps) {
  const uid = useId();
  const input = useRef<HTMLInputElement>(null);
  const [over, setOver] = useState<'drag' | 'reject' | null>(null);
  const [touch, setTouch] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia?.('(pointer: coarse)');
    if (!mq) return;
    const on = () => setTouch(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);

  const state = disabled ? 'disabled' : forceState ?? over ?? 'idle';
  const hasTemplates = size === 'lg' && !!templates?.length;

  const handle = (list: FileList | File[] | null) => {
    if (!list || disabled) return;
    const files: File[] = [];
    const rejected: FileRejection[] = [];
    for (const file of Array.from(list)) {
      const r = checkFile(file, accept, maxSize);
      if (r === 'type') continue; // dropping a wrong file does nothing
      if (r === 'size') rejected.push({ file, reason: 'size' });
      else files.push(file);
    }
    const kept = multiple ? files : files.slice(0, 1);
    if (kept.length || rejected.length) onFiles?.(kept, rejected);
  };

  const probe = (e: DragEvent) => {
    const items = Array.from(e.dataTransfer?.items ?? []).filter((i) => i.kind === 'file');
    if (!items.length) return 'drag' as const;
    const bad = accept && items.some((i) => {
      const words = accept.split(',').map((a) => a.trim().toLowerCase());
      return !!i.type && !words.some((a) => (a.startsWith('.') ? false : a.endsWith('/*') ? i.type.startsWith(a.slice(0, -1)) : i.type === a)) && !words.some((a) => a.startsWith('.'));
    });
    return bad ? ('reject' as const) : ('drag' as const);
  };

  const heading = state === 'drag' ? 'Drop to upload' : state === 'reject' ? 'This file type can’t be added' : touch ? 'Choose a file' : title;
  const second =
    state === 'drag' ? dragFileName
    : state === 'reject' ? rejectHelper ?? (acceptWords(accept).length ? `Use ${acceptWords(accept).join(', ').replace(/, ([^,]*)$/, ' or $1')}` : undefined)
    : helper;
  const glyph = size === 'lg' ? 'md' : 'sm';

  return (
    <div
      className={`${s.root} ${className ?? ''}`}
      data-size={size}
      data-state={state}
      onDragEnter={(e) => { if (disabled) return; e.preventDefault(); setOver(probe(e)); }}
      onDragOver={(e) => { if (disabled) return; e.preventDefault(); e.dataTransfer.dropEffect = probe(e) === 'reject' ? 'none' : 'copy'; setOver(probe(e)); }}
      onDragLeave={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setOver(null); }}
      onDrop={(e) => { e.preventDefault(); setOver(null); handle(e.dataTransfer.files); }}
    >
      <input
        ref={input}
        id={`${uid}-file`}
        className={s.input}
        type="file"
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        tabIndex={-1}
        aria-hidden="true"
        onChange={(e) => { handle(e.target.files); e.target.value = ''; }}
      />
      <button type="button" className={s.hit} disabled={disabled} aria-describedby={second ? `${uid}-d` : undefined} onClick={() => input.current?.click()}>
        <span className={s.icon} aria-hidden="true"><Icon name={state === 'reject' ? 'ban' : 'upload'} size={glyph} /></span>
        <span className={s.text}>
          <span className={s.title}><Title text={heading} /></span>
          {second ? <span id={`${uid}-d`} className={s.limits}>{second}</span> : null}
        </span>
      </button>
      {hasTemplates ? (
        <p className={s.templates}>
          Start from a template:{' '}
          {templates!.map((t, i): ReactNode => (
            <span key={t.label}>{i ? ' · ' : ''}<a className={s.tlink} href={t.href}>{t.label}</a></span>
          ))}
        </p>
      ) : null}
    </div>
  );
}

export interface FileRowProps {
  /** File name, 14/20 medium. The type badge comes from its extension. */
  name: string;
  /** ready: picked, not yet sent. uploading: shows the bar. done: uploaded. error: red border, icon and reason. */
  status: FileRowStatus;
  /** Size, with the audio length when there is one: “48 KB”, “1.2 MB · 0:42”. */
  size?: string;
  /** 0 to 100, while uploading. */
  progress?: number;
  /** The reason, naming the limit when it is the limit. Shown in error. */
  error?: string;
  /** Leaves off the status words after the size: audio shows “1.2 MB · 0:42” only. */
  hideStatus?: boolean;
  /** Opens the picker again. */
  onReplace?: () => void;
  /** Goes back to the zone. Called once the row has faded out. */
  onRemove?: () => void;
  /** Stops an upload and returns to the zone. */
  onCancel?: () => void;
  /** Failed upload: keeps the file. Without it, an error row offers Replace. */
  onRetry?: () => void;
  className?: string;
}

const kindOf = (name: string) => {
  const e = extOf(name);
  if (e === 'xls' || e === 'xlsx') return 'xlsx';
  if (e === 'doc' || e === 'docx') return 'docx';
  if (e === 'mp3' || e === 'wav' || e === 'm4a') return 'mp3';
  return 'zip';
};

/** Takes the place of the zone once a file is picked. */
export function FileRow({ name, status, size, progress = 0, error, onReplace, onRemove, onCancel, onRetry, hideStatus, className }: FileRowProps) {
  const ext = extOf(name).toUpperCase() || 'FILE';
  const pct = Math.max(0, Math.min(100, Math.round(progress)));

  // The bar stays mounted after the first upload, so it can finish and fold away. A new attempt gets a new fill, so it never runs backwards.
  const uploading = status === 'uploading';
  const [wasUploading, setWasUploading] = useState(uploading);
  const [attempt, setAttempt] = useState(uploading ? 1 : 0);
  if (wasUploading !== uploading) {
    setWasUploading(uploading);
    if (uploading) setAttempt(attempt + 1);
  }
  const [lastPct, setLastPct] = useState(pct);
  if (uploading && lastPct !== pct) setLastPct(pct);
  const shownPct = status === 'done' ? 100 : uploading ? pct : lastPct;

  const [leaving, setLeaving] = useState(false);
  const remove = () => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) onRemove?.();
    else setLeaving(true);
  };
  return (
    <div
      className={`${s.row} ${className ?? ''}`}
      data-status={status}
      data-leaving={leaving || undefined}
      onAnimationEnd={(e) => { if (leaving && e.target === e.currentTarget) { setLeaving(false); onRemove?.(); } }}
    >
      <span className={s.badge} data-kind={kindOf(name)} aria-hidden="true">{ext}</span>
      <div className={s.body}>
        <span className={s.name}>{name}</span>
        <span className={s.meta} data-status={status} aria-live="polite">
          {status === 'error' ? <><span className={s.metaIcon}><Icon name="circle-alert" size="sm" /></span>{error}</> : null}
          {status === 'ready' ? (hideStatus ? <>{size}</> : <>{size ? `${size} · ` : ''}ready to upload</>) : null}
          {status === 'uploading' ? <>Uploading · {pct}%</> : null}
          {status === 'done' ? <>{size ? `${size} · ` : ''}uploaded</> : null}
        </span>
        <span className={s.fold} data-open={uploading || undefined}>
          {attempt ? (
            <span className={s.foldBody}>
              <span className={s.bar} {...(uploading ? { role: 'progressbar', 'aria-label': `Uploading ${name}`, 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-valuenow': pct } : { 'aria-hidden': true })}>
                <span key={attempt} className={s.fill} style={{ translate: `${shownPct - 100}% 0` }} />
              </span>
            </span>
          ) : null}
        </span>
      </div>
      <div className={s.actions}>
        {status === 'ready' || (status === 'error' && !onRetry && onReplace) ? <button type="button" className={s.act} onClick={onReplace}>Replace</button> : null}
        {status === 'uploading' ? <button type="button" className={`${s.act} ${s.quiet}`} onClick={onCancel}>Cancel</button> : null}
        {status === 'done' ? (
          <span className={s.check} data-draw={attempt > 0 || undefined} aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path pathLength="1" d="M4 12l5 5L20 6" /></svg>
          </span>
        ) : null}
        {status === 'error' && onRetry ? (
          <button type="button" className={s.act} onClick={onRetry}><Icon name="refresh-cw" size="sm" />Try again</button>
        ) : null}
        {status !== 'uploading' ? <button type="button" className={s.remove} aria-label={`Remove ${name}`} onClick={remove}><Icon name="x" size="sm" /></button> : null}
      </div>
    </div>
  );
}
