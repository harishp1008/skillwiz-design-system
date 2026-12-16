import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { Button } from '../Button';
import { FileDropZone } from '../FileDropZone';
import { Icon, type IconName } from '../Icon';
import s from './RichTextEditor.module.css';

export type RichTextSize = 'full' | 'compact';
export type RichTextTool = 'bold' | 'italic' | 'list' | 'maths' | 'code' | 'image' | 'table';
export type ToolState = 'rest' | 'hover' | 'on' | 'focus' | 'off';

const ALL_TOOLS: RichTextTool[] = ['bold', 'italic', 'list', 'maths', 'code', 'image', 'table'];
const COMPACT_TOOLS: RichTextTool[] = ['bold', 'italic', 'list', 'maths', 'code'];
const GROUPS: RichTextTool[][] = [['bold', 'italic'], ['list'], ['maths', 'code', 'image', 'table']];

export const toolMeta: Record<RichTextTool, { icon: IconName; name: string; shortcut: string; key: string }> = {
  bold: { icon: 'bold', name: 'Bold', shortcut: 'Ctrl/⌘ B', key: 'Control+B Meta+B' },
  italic: { icon: 'italic', name: 'Italic', shortcut: 'Ctrl/⌘ I', key: 'Control+I Meta+I' },
  list: { icon: 'list', name: 'Bulleted list', shortcut: 'Ctrl/⌘ Shift 8', key: 'Control+Shift+8 Meta+Shift+8' },
  maths: { icon: 'sigma', name: 'Maths', shortcut: 'Ctrl/⌘ M', key: 'Control+M Meta+M' },
  code: { icon: 'code', name: 'Code', shortcut: 'Ctrl/⌘ E', key: 'Control+E Meta+E' },
  image: { icon: 'image', name: 'Image', shortcut: '', key: '' },
  table: { icon: 'table', name: 'Table', shortcut: '', key: '' },
};

/** The maths chip. LaTeX is turned into plain superscripts here; the student screen renders it with KaTeX. */
export function renderLatex(src: string): string {
  const sup: Record<string, string> = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
  return src.replace(/\^\{?(\d+)\}?/g, (_, d: string) => d.replace(/\d/g, (c) => sup[c] ?? c)).replace(/\*/g, '×');
}
export function MathChip({ latex }: { latex: string }) {
  return <span className={s.math} data-latex={latex}>{renderLatex(latex)}</span>;
}

export interface ToolButtonProps {
  tool: RichTextTool;
  /** The live state comes from the editor; the others are for drawing the page. */
  state?: ToolState;
  compact?: boolean;
  onPress?: () => void;
  expanded?: boolean;
  /** One tab stop for the whole toolbar: the editor passes tabIndex 0 to one tool and -1 to the rest. */
  tabIndex?: number;
  onFocus?: () => void;
}
/** One tool button: 32 square, radius 8, 18 icon. On is violet, unavailable is slate 300. */
export function ToolButton({ tool, state = 'rest', compact, onPress, expanded, tabIndex = -1, onFocus }: ToolButtonProps) {
  const m = toolMeta[tool];
  return (
    <button
      type="button"
      className={s.tool}
      data-state={state}
      data-compact={compact || undefined}
      title={m.shortcut ? `${m.name} (${m.shortcut})` : m.name}
      aria-label={m.name}
      aria-pressed={tool === 'bold' || tool === 'italic' || tool === 'list' || tool === 'code' ? state === 'on' : undefined}
      aria-haspopup={tool === 'maths' || tool === 'image' || tool === 'table' ? 'dialog' : undefined}
      aria-expanded={expanded}
      aria-keyshortcuts={m.key || undefined}
      aria-disabled={state === 'off' || undefined}
      tabIndex={tabIndex}
      data-roving=""
      onFocus={onFocus}
      onMouseDown={(e) => e.preventDefault()}
      onClick={state === 'off' ? undefined : onPress}
    >
      <Icon name={m.icon} size="md" />
    </button>
  );
}

/* ---------- The three insert popovers ---------- */
const Pop = ({ title, children }: { title: string; children: ReactNode }) => (
  <div className={s.pop} role="dialog" aria-label={title}>
    <h3 className={s.popTitle}>{title}</h3>
    {children}
  </div>
);
const PopActions = ({ onCancel, onInsert, disabled }: { onCancel?: () => void; onInsert?: () => void; disabled?: boolean }) => (
  <div className={s.popActions}>
    <Button variant="secondary" size="sm" label="Cancel" onClick={onCancel} />
    <Button variant="primary" size="sm" label="Insert" onClick={onInsert} disabledReason={disabled ? 'Add alt text first' : undefined} />
  </div>
);

export function InsertMaths({ latex, onLatex, onCancel, onInsert, forceFocus }: { latex: string; onLatex?: (v: string) => void; onCancel?: () => void; onInsert?: () => void; forceFocus?: boolean }) {
  return (
    <Pop title="Insert maths">
      <input className={s.popInput} data-force={forceFocus ? 'focus' : undefined} data-mono="" value={latex} onChange={(e) => onLatex?.(e.target.value)} aria-label="LaTeX" autoFocus={!forceFocus} readOnly={!onLatex} />
      <p className={s.popHint}>LaTeX · preview</p>
      <div className={s.preview}><span className={s.math}>{renderLatex(latex)}</span></div>
      <PopActions onCancel={onCancel} onInsert={onInsert} />
    </Pop>
  );
}
export function InsertImage({ alt, onAlt, onCancel, onInsert, onFile, forceFocus }: { alt: string; onAlt?: (v: string) => void; onCancel?: () => void; onInsert?: () => void; onFile?: (f: File) => void; forceFocus?: boolean }) {
  return (
    <Pop title="Insert image">
      <FileDropZone size="sm" title="Drop an image, or browse" accept=".png,.jpg,.jpeg,.svg" maxSize={2 * 1024 * 1024} helper="png, jpg or svg · up to 2 MB" onFiles={(f) => f[0] && onFile?.(f[0])} />
      <label className={s.popLabel} htmlFor="rte-alt">Alt text</label>
      <input id="rte-alt" className={s.popInput} data-force={forceFocus ? 'focus' : undefined} value={alt} onChange={(e) => onAlt?.(e.target.value)} readOnly={!onAlt} />
      <PopActions onCancel={onCancel} onInsert={onInsert} disabled={!alt.trim()} />
    </Pop>
  );
}
const MAX_ROWS = 8;
const MAX_COLS = 6;
export function InsertTable({ rows, cols, onPick }: { rows: number; cols: number; onPick?: (r: number, c: number, commit: boolean) => void }) {
  return (
    <Pop title="Insert table">
      <div className={s.grid} role="grid" aria-label="Table size">
        {Array.from({ length: MAX_ROWS * MAX_COLS }, (_, i) => {
          const r = Math.floor(i / MAX_COLS) + 1;
          const c = (i % MAX_COLS) + 1;
          return (
            <button key={i} type="button" className={s.cell} data-on={r <= rows && c <= cols ? '' : undefined} aria-label={`${r} rows by ${c} columns`}
              onMouseEnter={() => onPick?.(r, c, false)} onClick={() => onPick?.(r, c, true)} tabIndex={-1} />
          );
        })}
      </div>
      <p className={s.popHint}>{rows} rows × {cols} columns · header row on</p>
    </Pop>
  );
}

const MORE_ITEMS: { label: string; cmd: string; arg?: string }[] = [
  { label: 'Numbered list', cmd: 'insertOrderedList' },
  { label: 'Indent', cmd: 'indent' },
  { label: 'Outdent', cmd: 'outdent' },
  { label: 'Align left', cmd: 'justifyLeft' },
  { label: 'Align centre', cmd: 'justifyCenter' },
  { label: 'Align right', cmd: 'justifyRight' },
  { label: 'Superscript', cmd: 'superscript' },
  { label: 'Subscript', cmd: 'subscript' },
  { label: 'Link', cmd: 'createLink' },
  { label: 'Clear formatting', cmd: 'removeFormat' },
];

export interface RichTextEditorProps {
  label: string;
  /** Full: toolbar 44, content min 140, all seven tools. Compact: toolbar 36, content min 64, shows its toolbar only while focused, no image or table. */
  size?: RichTextSize;
  /** Which of the seven tools to show. Compact never shows image or table. */
  tools?: RichTextTool[];
  helper?: string;
  /** What to do, in the field’s words. Shown on save, not while typing. */
  error?: string;
  /** Shows the word count on the right: “16 / 150 words”. */
  wordLimit?: number;
  disabled?: boolean;
  /** No toolbar; the text stays selectable. */
  readOnly?: boolean;
  /** HTML. */
  value?: string;
  placeholder?: string;
  onChange?: (html: string) => void;
  /** Documentation only. */
  forceState?: 'hover' | 'focus';
  /** Documentation only: show the compact toolbar without focus. */
  forceToolbar?: boolean;
  /** Documentation only: draw these tools as on. */
  activeTools?: RichTextTool[];
  /** Documentation only: show the word count without a limit. */
  showCount?: boolean;
  className?: string;
}

const countWords = (t: string) => (t.trim() ? t.trim().split(/\s+/).length : 0);

/** A field with a formatting toolbar, for question text, options, instructions and model answers. */
export function RichTextEditor({
  label, size = 'full', tools, helper, error, wordLimit, disabled, readOnly, value = '', placeholder, onChange,
  forceState, forceToolbar, activeTools, showCount, className,
}: RichTextEditorProps) {
  const uid = useId();
  const labelId = `${uid}-label`;
  const descId = `${uid}-desc`;
  const compact = size === 'compact';
  const shown = (tools ?? (compact ? COMPACT_TOOLS : ALL_TOOLS)).filter((t) => !compact || COMPACT_TOOLS.includes(t));
  const ref = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const saved = useRef<Range | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  const [on, setOn] = useState<Set<RichTextTool>>(new Set(activeTools ?? []));
  const [open, setOpen] = useState<null | 'maths' | 'image' | 'table' | 'more'>(null);
  const [full, setFull] = useState(false);
  const [words, setWords] = useState(() => countWords(value.replace(/<[^>]*>/g, ' ')));
  const [latex, setLatex] = useState('n^2 + 2n');
  const [alt, setAlt] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [grid, setGrid] = useState<[number, number]>([2, 3]);
  const [focusIdx, setFocusIdx] = useState(0);
  const flat = GROUPS.flatMap((g) => g.filter((t) => shown.includes(t)));

  useEffect(() => {
    const el = ref.current;
    if (el && document.activeElement !== el && el.innerHTML !== value) el.innerHTML = value;
  }, [value]);

  const read = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    setWords(countWords(el.textContent ?? ''));
    onChange?.(el.innerHTML);
  }, [onChange]);

  const refreshState = useCallback(() => {
    if (activeTools) return;
    const sel = document.getSelection();
    const el = ref.current;
    if (!el || !sel || !sel.anchorNode || !el.contains(sel.anchorNode)) return;
    const next = new Set<RichTextTool>();
    if (document.queryCommandState('bold')) next.add('bold');
    if (document.queryCommandState('italic')) next.add('italic');
    if (document.queryCommandState('insertUnorderedList')) next.add('list');
    let n: Node | null = sel.anchorNode;
    while (n && n !== el) { if (n.nodeName === 'CODE') next.add('code'); n = n.parentNode; }
    setOn(next);
  }, [activeTools]);
  useEffect(() => {
    document.addEventListener('selectionchange', refreshState);
    return () => document.removeEventListener('selectionchange', refreshState);
  }, [refreshState]);

  const remember = () => {
    const sel = document.getSelection();
    if (sel && sel.rangeCount && ref.current?.contains(sel.anchorNode)) saved.current = sel.getRangeAt(0).cloneRange();
    opener.current = document.activeElement as HTMLElement | null;
  };
  const restore = () => {
    ref.current?.focus();
    const sel = document.getSelection();
    if (sel && saved.current) { sel.removeAllRanges(); sel.addRange(saved.current); }
  };
  const html = (h: string) => { restore(); document.execCommand('insertHTML', false, h); read(); setOpen(null); };
  const esc = (v: string) => v.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c] ?? c);

  const press = (t: RichTextTool) => {
    if (t === 'bold' || t === 'italic') { restore(); document.execCommand(t); read(); refreshState(); return; }
    if (t === 'list') { restore(); document.execCommand('insertUnorderedList'); read(); refreshState(); return; }
    if (t === 'code') {
      restore();
      const txt = document.getSelection()?.toString() ?? '';
      document.execCommand('insertHTML', false, `<code>${esc(txt) || '&#8203;'}</code>`);
      read(); return;
    }
    remember();
    setOpen(open === t ? null : t);
  };
  const more = (m: (typeof MORE_ITEMS)[number]) => {
    restore();
    if (m.cmd === 'createLink') { const u = window.prompt('Link address'); if (u) document.execCommand('createLink', false, u); }
    else document.execCommand(m.cmd, false, m.arg);
    read(); setOpen(null);
  };
  const closePop = () => { setOpen(null); opener.current?.focus(); };

  const insertMaths = () => html(`<span class="${s.math}" data-latex="${esc(latex)}" contenteditable="false" aria-label="${esc(latex)}">${renderLatex(esc(latex))}</span>&nbsp;`);
  const insertImage = () => {
    const src = file ? URL.createObjectURL(file) : '';
    html(`<img src="${src}" alt="${esc(alt)}" />`);
    setAlt(''); setFile(null);
  };
  const insertTable = (r: number, c: number) => {
    const head = `<tr>${'<th></th>'.repeat(c)}</tr>`;
    const body = `<tr>${'<td></td>'.repeat(c)}</tr>`.repeat(Math.max(0, r - 1));
    html(`<table><tbody>${head}${body}</tbody></table><p></p>`);
  };

  const onToolbarKey = (e: React.KeyboardEvent) => {
    const total = flat.length + 2;
    let i = focusIdx;
    if (e.key === 'ArrowRight') i = (i + 1) % total;
    else if (e.key === 'ArrowLeft') i = (i - 1 + total) % total;
    else if (e.key === 'Home') i = 0;
    else if (e.key === 'End') i = total - 1;
    else return;
    e.preventDefault();
    setFocusIdx(i);
    (root.current?.querySelectorAll<HTMLElement>('[data-roving]')[i])?.focus();
  };
  const onContentKey = (e: React.KeyboardEvent) => {
    const mod = e.ctrlKey || e.metaKey;
    if (mod && e.key.toLowerCase() === 'm') { e.preventDefault(); press('maths'); }
    else if (mod && e.key.toLowerCase() === 'e') { e.preventDefault(); press('code'); }
    else if (mod && e.shiftKey && e.key === '8') { e.preventDefault(); press('list'); }
    else if (mod && e.shiftKey && e.key.toLowerCase() === 'f') { e.preventDefault(); setFull(true); }
  };
  useEffect(() => {
    if (!full) return;
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') setFull(false); };
    document.addEventListener('keydown', k);
    return () => document.removeEventListener('keydown', k);
  }, [full]);
  const wasFull = useRef(false);
  useEffect(() => {
    if (wasFull.current && !full) root.current?.querySelector<HTMLElement>('[data-fullbtn]')?.focus();
    wasFull.current = full;
  }, [full]);

  const state = (t: RichTextTool): ToolState => (on.has(t) ? 'on' : 'rest');
  const showBar = !readOnly;
  const counted = wordLimit !== undefined || showCount;
  const over = wordLimit !== undefined && words > wordLimit;
  const described = helper || error || counted;

  const toolbar = showBar ? (
    <div className={s.toolbar} role="toolbar" aria-label={`${label} formatting`} aria-orientation="horizontal" onKeyDown={onToolbarKey}>
      {GROUPS.map((g, gi) => {
        const items = g.filter((t) => shown.includes(t));
        if (!items.length) return null;
        return (
          <div key={gi} className={s.group}>
            {gi > 0 ? <i className={s.divider} aria-hidden="true" /> : null}
            {items.map((t) => (
              <ToolButton key={t} tool={t} compact={compact} state={disabled ? 'off' : state(t)} expanded={open === t} onPress={() => press(t)} tabIndex={focusIdx === flat.indexOf(t) ? 0 : -1} onFocus={() => setFocusIdx(flat.indexOf(t))} />
            ))}
          </div>
        );
      })}
      <div className={s.spacer} />
      <div className={s.moreWrap}>
        <button type="button" className={s.more} data-roving="" disabled={disabled} aria-haspopup="menu" aria-expanded={open === 'more'}
          tabIndex={focusIdx === flat.length ? 0 : -1} onFocus={() => setFocusIdx(flat.length)} onMouseDown={(e) => e.preventDefault()}
          onClick={() => { remember(); setOpen(open === 'more' ? null : 'more'); }}>More</button>
        {open === 'more' ? (
          <ul className={s.menu} role="menu">
            {MORE_ITEMS.map((m) => <li key={m.label} role="none"><button type="button" role="menuitem" className={s.menuItem} onMouseDown={(e) => e.preventDefault()} onClick={() => more(m)}>{m.label}</button></li>)}
          </ul>
        ) : null}
      </div>
      <button type="button" className={s.expand} data-roving="" data-fullbtn="" disabled={disabled} aria-label={full ? 'Leave full screen' : 'Full screen'}
        title={full ? 'Leave full screen (Esc)' : 'Full screen (Ctrl/⌘ Shift F)'} tabIndex={focusIdx === flat.length + 1 ? 0 : -1}
        onFocus={() => setFocusIdx(flat.length + 1)} onMouseDown={(e) => e.preventDefault()} onClick={() => setFull(!full)}>
        <Icon name={full ? 'minimize-2' : 'maximize-2'} size="md" />
      </button>
      {open === 'maths' ? <div className={s.popAt}><InsertMaths latex={latex} onLatex={setLatex} onCancel={closePop} onInsert={insertMaths} /></div> : null}
      {open === 'image' ? <div className={s.popAt}><InsertImage alt={alt} onAlt={setAlt} onFile={setFile} onCancel={closePop} onInsert={() => alt.trim() && insertImage()} /></div> : null}
      {open === 'table' ? <div className={s.popAt}><InsertTable rows={grid[0]} cols={grid[1]} onPick={(r, c, commit) => (commit ? insertTable(r, c) : setGrid([r, c]))} /></div> : null}
    </div>
  ) : null;

  const box = (
    <div className={s.box} data-error={error ? '' : undefined} data-force={forceState} data-disabled={disabled || undefined} data-readonly={readOnly || undefined}>
      {toolbar}
      <div
        ref={ref}
        className={s.content}
        role="textbox"
        aria-multiline="true"
        aria-labelledby={labelId}
        aria-describedby={described ? descId : undefined}
        aria-invalid={error ? true : undefined}
        aria-disabled={disabled || undefined}
        aria-readonly={readOnly || undefined}
        contentEditable={!disabled && !readOnly}
        suppressContentEditableWarning
        data-placeholder={placeholder}
        data-empty={words === 0 && !value ? '' : undefined}
        tabIndex={disabled ? -1 : 0}
        onInput={read}
        onKeyDown={onContentKey}
        dangerouslySetInnerHTML={{ __html: value }}
      />
    </div>
  );

  return (
    <div ref={root} className={`${s.root} ${className ?? ''}`} data-size={size} data-toolbar={forceToolbar || undefined} data-disabled={disabled || undefined} data-readonly={readOnly || undefined} data-full={full || undefined}>
      <span id={labelId} className={s.label}>{label}</span>
      {full ? <div className={s.scrim} /> : null}
      <div className={full ? s.fullDialog : undefined} role={full ? 'dialog' : undefined} aria-modal={full ? true : undefined} aria-label={full ? `${label}, full screen` : undefined}>
        {box}
      </div>
      {described ? (
        <div className={s.foot}>
          <p id={descId} className={s.help} data-error={error ? '' : undefined}>
            {error ? <span className={s.errIcon} aria-hidden="true"><Icon name="circle-alert" size="sm" /></span> : null}
            {error ?? helper}
          </p>
          {counted ? <span className={s.count} data-over={over || undefined}>{wordLimit !== undefined ? `${words} / ${wordLimit} words` : `${words} words`}</span> : null}
        </div>
      ) : null}
    </div>
  );
}
