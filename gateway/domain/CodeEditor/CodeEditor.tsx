import { useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { Button } from '../../components/Button';
import { Icon } from '../../components/Icon';
import { tokenizeLine, type Token } from './highlight';
import s from './CodeEditor.module.css';

export type CodeEditorVariant = 'author' | 'student' | 'readOnly';
export type LanguageResult = 'pass' | 'fail' | 'none';
export interface CodeLanguage {
  id: string;
  label: string;
  /** Author tabs: whether the solution passes (green), fails (red) or is not written (grey). */
  result?: LanguageResult;
}
export interface CodeError { line: number; message: string }

export interface CodeEditorProps {
  /** Author: language tabs and Copy from. Student: language picker, reset and Run code. Read-only: no header. */
  variant?: CodeEditorVariant;
  languages: CodeLanguage[];
  /** The language being edited. Uncontrolled when omitted. */
  language?: string;
  onLanguageChange?: (id: string) => void;
  /** The code of each language, by language id. Each language keeps its own code. */
  value?: Record<string, string>;
  defaultValue?: Record<string, string>;
  onChange?: (language: string, code: string) => void;
  /** What Reset brings back, and what the starter state shows, per language. */
  starter?: Record<string, string>;
  /** Author only: the language whose solution Copy from copies. Default: the first language. */
  copyFrom?: string;
  onRun?: () => void;
  /** Left side of the status bar. Default: Ln, Col and indent, or the language when read-only. */
  statusLeft?: ReactNode;
  /** Shows “Spaces: 4” after Ln and Col. Default true. */
  showIndent?: boolean;
  /** Right side of the status bar: one line about the code (passes, saved, errors). */
  status?: ReactNode;
  /** Errors pinned to their line, with a message under the code. */
  errors?: CodeError[];
  /** Reserved. Off in tests by default; suggestions are not built yet. */
  autocomplete?: boolean;
  disabled?: boolean;
  /** Documentation only: draw the focused frame without the keyboard. */
  forceState?: 'focus';
  /** Documentation only: where the caret sits when nothing is focused. */
  caret?: { line: number; col: number };
  /** Documentation only: a selection on one line, 1-based line and 0-based columns. */
  selection?: { line: number; from: number; to: number };
  /** Documentation only: the number of the first line, to show a few lines from the middle of a file. */
  startLine?: number;
  /** Documentation only: a shorter least height than the default 240. */
  minHeight?: number;
  className?: string;
}

const INDENT = '    ';
const PAIRS: Record<string, string> = { '(': ')', '[': ']', '{': '}', '"': '"', "'": "'" };
const CLOSERS = new Set([')', ']', '}']);

function lineCol(text: string, offset: number) {
  const before = text.slice(0, offset).split('\n');
  return { line: before.length, col: (before[before.length - 1] ?? '').length + 1 };
}
function offsetOf(text: string, line: number, col: number) {
  const lines = text.split('\n');
  let o = 0;
  for (let i = 0; i < line - 1 && i < lines.length; i++) o += (lines[i] ?? '').length + 1;
  return Math.min(o + (lines[line - 1] ?? '').length, o + col - 1);
}
function matchBracket(text: string, caret: number): [number, number] | null {
  const open = '([{'; const close = ')]}';
  for (const at of [caret - 1, caret]) {
    const ch = text[at];
    if (!ch) continue;
    const oi = open.indexOf(ch); const ci = close.indexOf(ch);
    if (oi >= 0) {
      let d = 0;
      for (let i = at; i < text.length; i++) { if (text[i] === ch) d++; else if (text[i] === close[oi]) { d--; if (d === 0) return [at, i]; } }
    } else if (ci >= 0) {
      let d = 0;
      for (let i = at; i >= 0; i--) { if (text[i] === ch) d++; else if (text[i] === open[ci]) { d--; if (d === 0) return [i, at]; } }
    }
  }
  return null;
}

interface Mark { s: number; e: number; cls: string }
/** Renders one line's tokens, cut at the edges of selection and bracket marks. */
function renderLine(tokens: Token[], lineStart: number, marks: Mark[], cls: Record<string, string>): ReactNode[] {
  const out: ReactNode[] = [];
  tokens.forEach((t, ti) => {
    const a = lineStart + t.start; const b = a + t.text.length;
    const cuts = [a, b];
    marks.forEach((m) => { if (m.s > a && m.s < b) cuts.push(m.s); if (m.e > a && m.e < b) cuts.push(m.e); });
    cuts.sort((x, y) => x - y);
    for (let k = 0; k < cuts.length - 1; k++) {
      const from = cuts[k]!; const to = cuts[k + 1]!;
      if (from === to) continue;
      const m = marks.filter((mk) => mk.s <= from && mk.e >= to).map((mk) => cls[mk.cls]).join(' ');
      out.push(<span key={`${ti}-${k}`} className={`${cls[t.kind]} ${m}`}>{t.text.slice(from - a, to - a)}</span>);
    }
  });
  return out;
}

/** Where code is written and read: line numbers, syntax colours, a status bar, and a header for language tabs or a picker. */
export function CodeEditor({
  variant = 'author', languages, language, onLanguageChange, value, defaultValue, onChange, starter, copyFrom, onRun, status, statusLeft, showIndent = true, errors = [],
  disabled, forceState, caret, selection, startLine = 1, minHeight, className,
}: CodeEditorProps) {
  const uid = useId();
  const descId = `${uid}-desc`;
  const readOnly = variant === 'readOnly';
  const locked = disabled || readOnly;
  const [lang, setLang] = useState(languages[0]?.id ?? '');
  const active = language ?? lang;
  const [store, setStore] = useState<Record<string, string>>({ ...(starter ?? {}), ...(defaultValue ?? {}) });
  const code = (value ?? store)[active] ?? '';
  const ref = useRef<HTMLTextAreaElement>(null);
  const [sel, setSel] = useState<[number, number]>(() => {
    if (selection) { const ln = selection.line - startLine + 1; return [offsetOf(code, ln, selection.from + 1), offsetOf(code, ln, selection.to + 1)]; }
    if (caret) { const o = offsetOf(code, caret.line - startLine + 1, caret.col); return [o, o]; }
    return [0, 0];
  });
  const [focused, setFocused] = useState(false);
  const [firstFocus, setFirstFocus] = useState(true);
  const [fullScreen, setFullScreen] = useState(false);
  const escape = useRef(false);
  const pendingSel = useRef<[number, number] | null>(null);

  const setCode = (next: string) => {
    if (value === undefined) setStore((st) => ({ ...st, [active]: next }));
    onChange?.(active, next);
  };
  useLayoutEffect(() => {
    const el = ref.current;
    if (el && pendingSel.current) { el.setSelectionRange(...pendingSel.current); pendingSel.current = null; }
  });
  useEffect(() => { if (!fullScreen) return; const k = (e: globalThis.KeyboardEvent) => { if (e.key === 'Escape') setFullScreen(false); }; window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k); }, [fullScreen]);

  const edit = (el: HTMLTextAreaElement, from: number, to: number, text: string, caretAt: number) => {
    el.focus(); el.setSelectionRange(from, to);
    pendingSel.current = [caretAt, caretAt];
    if (!document.execCommand('insertText', false, text)) {
      el.setRangeText(text, from, to, 'end');
      setCode(el.value); setSel([caretAt, caretAt]);
    }
  };

  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    const el = e.currentTarget; const { selectionStart: a, selectionEnd: b, value: v } = el;
    const mod = e.metaKey || e.ctrlKey;
    if (e.key === 'Escape') { escape.current = true; return; }
    if (e.key === 'Tab') {
      if (escape.current) { escape.current = false; return; }
      e.preventDefault();
      if (e.shiftKey) {
        const ls = v.lastIndexOf('\n', a - 1) + 1;
        const lead = /^ {1,4}/.exec(v.slice(ls))?.[0].length ?? 0;
        if (lead) edit(el, ls, ls + lead, '', Math.max(ls, a - lead));
      } else edit(el, a, b, INDENT, a + INDENT.length);
      return;
    }
    escape.current = false;
    if (mod && e.key === 'Enter') { e.preventDefault(); onRun?.(); return; }
    if (mod && e.shiftKey && e.key.toLowerCase() === 'f') { e.preventDefault(); setFullScreen((f) => !f); return; }
    if (mod && e.key === '/') {
      e.preventDefault();
      const ls = v.lastIndexOf('\n', a - 1) + 1; const mark = active === 'python' ? '# ' : '// ';
      if (v.slice(ls).startsWith(mark)) edit(el, ls, ls + mark.length, '', Math.max(ls, a - mark.length));
      else edit(el, ls, ls, mark, a + mark.length);
      return;
    }
    if (e.key === 'Enter' && !mod) {
      e.preventDefault();
      const ls = v.lastIndexOf('\n', a - 1) + 1;
      const indent = /^ */.exec(v.slice(ls, a))?.[0] ?? '';
      const extra = /[:{]\s*$/.test(v.slice(ls, a)) ? INDENT : '';
      const between = v[a - 1] === '{' && v[b] === '}';
      const text = `\n${indent}${extra}${between ? `\n${indent}` : ''}`;
      edit(el, a, b, text, a + 1 + indent.length + extra.length);
      return;
    }
    if (!mod && e.key.length === 1) {
      if (CLOSERS.has(e.key) && a === b && v[a] === e.key) { e.preventDefault(); pendingSel.current = [a + 1, a + 1]; setSel([a + 1, a + 1]); el.setSelectionRange(a + 1, a + 1); return; }
      const close = PAIRS[e.key];
      if (close && (a !== b || !/\w/.test(v[a] ?? ''))) {
        if ((e.key === '"' || e.key === "'") && v[a] === e.key && a === b) { e.preventDefault(); el.setSelectionRange(a + 1, a + 1); setSel([a + 1, a + 1]); return; }
        e.preventDefault();
        edit(el, a, b, e.key + v.slice(a, b) + close, a === b ? a + 1 : b + 2);
      }
    }
  };

  const lines = code.split('\n');
  const starts: number[] = []; let acc = 0;
  lines.forEach((l) => { starts.push(acc); acc += l.length + 1; });
  const pos = lineCol(code, sel[0]);
  const hasSel = sel[0] !== sel[1];
  const curLine = focused || forceState === 'focus' || caret || selection ? pos.line : 0;
  const bracket = !hasSel && (focused || forceState === 'focus') ? matchBracket(code, sel[0]) : null;
  const marks: Mark[] = [];
  if (hasSel) marks.push({ s: sel[0], e: sel[1], cls: 'sel' });
  if (bracket) bracket.forEach((p) => marks.push({ s: p, e: p + 1, cls: 'match' }));
  const errLines = new Set(errors.map((x) => x.line - startLine + 1));
  const activeLang = languages.find((l) => l.id === active);
  const cf = copyFrom ?? languages[0]?.id;
  const cfLabel = languages.find((l) => l.id === cf)?.label;
  const tone: Record<string, string> = { keyword: s.tKeyword ?? '', function: s.tFunction ?? '', string: s.tString ?? '', number: s.tNumber ?? '', comment: s.tComment ?? '', plain: s.tPlain ?? '', sel: s.sel ?? '', match: s.match ?? '' };

  const pick = (id: string) => { if (language === undefined) setLang(id); onLanguageChange?.(id); };
  const tabKeys = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = languages[(i + d + languages.length) % languages.length]; if (!n) return;
    pick(n.id);
    (e.currentTarget.parentElement?.children[(i + d + languages.length) % languages.length] as HTMLElement | undefined)?.focus();
  };
  const resultWord = (r?: LanguageResult) => (r === 'pass' ? 'passes' : r === 'fail' ? 'fails' : 'not written');

  const left = statusLeft ?? (readOnly
    ? activeLang?.label
    : hasSel
      ? `Ln ${pos.line + startLine - 1} · ${Math.abs(sel[1] - sel[0])} selected`
      : `Ln ${pos.line + startLine - 1}, Col ${pos.col}${showIndent ? ' · Spaces: 4' : ''}`);

  return (
    <div
      className={`${s.root} ${className ?? ''}`}
      data-variant={variant}
      data-focus={focused || forceState === 'focus' ? '' : undefined}
      data-disabled={disabled || undefined}
      data-full={fullScreen || undefined}
    >
      {!readOnly ? (
        <div className={s.header}>
          {variant === 'author' ? (
            <>
              <div className={s.tabs} role="tablist" aria-label="Language">
                {languages.map((l, i) => (
                  <button
                    key={l.id}
                    type="button"
                    role="tab"
                    className={s.tab}
                    aria-selected={l.id === active}
                    tabIndex={l.id === active ? 0 : -1}
                    aria-label={`${l.label}, ${resultWord(l.result)}`}
                    onClick={() => pick(l.id)}
                    onKeyDown={(e) => tabKeys(e, i)}
                  >
                    <span className={s.dot} data-result={l.result ?? 'none'} aria-hidden="true" />
                    {l.label}
                  </button>
                ))}
              </div>
              <div className={s.tools}>
                {cfLabel ? (
                  <button type="button" className={s.link} disabled={disabled} onClick={() => { if (cf && cf !== active && value === undefined) setStore((st) => ({ ...st, [active]: st[cf] ?? '' })); if (cf && cf !== active) onChange?.(active, (value ?? store)[cf] ?? ''); }}>
                    <Icon name="copy" size="sm" /> Copy from {cfLabel}
                  </button>
                ) : null}
                <button type="button" className={s.iconBtn} aria-label={fullScreen ? 'Exit full screen' : 'Full screen'} onClick={() => setFullScreen((f) => !f)}>
                  <Icon name={fullScreen ? 'minimize-2' : 'maximize-2'} size="sm" />
                </button>
              </div>
            </>
          ) : (
            <>
              <div className={s.picker}>
                <select className={s.select} value={active} aria-label="Language" onChange={(e) => pick(e.target.value)} disabled={disabled}>
                  {languages.map((l) => <option key={l.id} value={l.id}>{l.label}</option>)}
                </select>
                <span className={s.chev} aria-hidden="true"><Icon name="chevron-down" size="sm" /></span>
              </div>
              <button type="button" className={s.iconBtn} aria-label="Reset to starter" disabled={disabled} onClick={() => starter?.[active] !== undefined && setCode(starter[active] ?? '')}>
                <Icon name="rotate-ccw" size="sm" />
              </button>
              <span className={s.grow} />
              <Button variant="primary" size="sm" label="Run code" icon={<Icon name="play" size="sm" />} onClick={onRun} disabled={disabled} />
              <span className={s.hint}>Ctrl <Icon name="corner-down-left" size="sm" /></span>
            </>
          )}
        </div>
      ) : null}

      <div className={s.scroll} style={minHeight !== undefined ? { ['--ce-min' as string]: `${minHeight}px` } : undefined}>
        <div className={s.rows}>
          <div className={s.gutter} aria-hidden="true">
            {lines.map((_, i) => (
              <div key={i} className={s.gline} data-active={i + 1 === curLine || undefined} data-error={errLines.has(i + 1) || undefined}>
                {errLines.has(i + 1) ? <i className={s.errDot} /> : null}{i + startLine}
              </div>
            ))}
          </div>
          <div className={s.codeWrap}>
            <div className={s.hl} aria-hidden="true">
              {lines.map((l, i) => (
                <div key={i} className={s.cline} data-active={i + 1 === curLine || undefined} data-error={errLines.has(i + 1) || undefined}>
                  {l === '' ? '​' : renderLine(tokenizeLine(l, active), starts[i] ?? 0, marks, tone)}
                </div>
              ))}
            </div>
            <textarea
              ref={ref}
              className={s.input}
              value={code}
              spellCheck={false}
              autoCapitalize="off"
              autoCorrect="off"
              wrap="off"
              readOnly={locked}
              aria-label={`Code, ${activeLang?.label ?? ''}`}
              aria-multiline="true"
              aria-describedby={descId}
              aria-invalid={errors.length ? true : undefined}
              data-readonly={readOnly || undefined}
              onChange={(e) => { setCode(e.target.value); setSel([e.target.selectionStart, e.target.selectionEnd]); }}
              onSelect={(e) => setSel([e.currentTarget.selectionStart, e.currentTarget.selectionEnd])}
              onKeyDown={onKeyDown}
              onFocus={() => setFocused(true)}
              onBlur={() => { setFocused(false); setFirstFocus(false); }}
            />
          </div>
        </div>
        {errors.length ? (
          <div className={s.errors} role="status">
            {errors.map((x) => (
              <p key={`${x.line}-${x.message}`} className={s.err}><span className={s.errIcon} aria-hidden="true"><Icon name="circle-alert" size="sm" /></span>{x.message}</p>
            ))}
          </div>
        ) : null}
      </div>

      <div className={s.statusBar} id={descId}>
        <span className={s.sLeft}>{left}</span>
        <span>{focused && firstFocus && !locked ? 'Esc then Tab to leave' : status}</span>
      </div>
    </div>
  );
}
