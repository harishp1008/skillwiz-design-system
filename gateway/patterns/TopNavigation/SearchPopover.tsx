import type { ReactNode } from 'react';
import { Icon } from '../../components/Icon';
import s from './SearchPopover.module.css';

export interface SearchResult {
  id: string;
  kind: 'course' | 'assessment';
  title: string;
  /** Progress, length or schedule: “24 lessons · 62% done”. */
  meta: string;
  /** The type label on the right: Course, Practice, Exam. */
  label: string;
}

export type SearchPopoverState = 'recent' | 'results' | 'loading' | 'empty';

export interface SearchPopoverProps {
  state: SearchPopoverState;
  /** What the student has typed. */
  query?: string;
  /** Recent searches, newest first. Five at most. */
  recent?: string[];
  /** Suggestions under “Try”. */
  suggestions?: string[];
  results?: SearchResult[];
  /** The highlighted result. Defaults to the first. */
  activeId?: string;
  /** The closest course or assessment name, offered when nothing matches. */
  didYouMean?: string;
  /** The id of the listbox, for the field's aria-controls. */
  listId?: string;
  onPick?: (result: SearchResult) => void;
  onPickRecent?: (text: string) => void;
  onRemoveRecent?: (text: string) => void;
  onSeeAll?: (query: string) => void;
  className?: string;
}

const GROUPS: { kind: SearchResult['kind']; label: string }[] = [
  { kind: 'course', label: 'Courses' },
  { kind: 'assessment', label: 'Assessments' },
];

/** Bold the part of the title the query matches, from the start of any word. */
export function highlight(text: string, query: string): ReactNode {
  const q = query.trim();
  if (!q) return text;
  const at = text.toLowerCase().split(/(?<=\s)/).reduce<{ pos: number; hit: number }>((acc, word) => {
    if (acc.hit < 0 && word.toLowerCase().startsWith(q.toLowerCase())) acc.hit = acc.pos;
    acc.pos += word.length;
    return acc;
  }, { pos: 0, hit: -1 }).hit;
  if (at < 0) return text;
  return (
    <>
      {text.slice(0, at)}
      <b className={s.match}>{text.slice(at, at + q.length)}</b>
      {text.slice(at + q.length)}
    </>
  );
}

const Hints = () => (
  <div className={s.hints}>
    <span><span aria-hidden="true">↑ ↓</span> to move</span>
    <span>Enter to open</span>
    <span>Esc to close</span>
  </div>
);

const ordered = (results: SearchResult[]) => GROUPS.flatMap((g) => results.filter((r) => r.kind === g.kind));

/** The listbox that opens under the search field: recent searches, then results for Courses and Assessments. */
export function SearchPopover({ state, query = '', recent = [], suggestions = [], results = [], activeId, didYouMean, listId, onPick, onPickRecent, onRemoveRecent, onSeeAll, className }: SearchPopoverProps) {
  const flat = ordered(results);
  const active = activeId ?? flat[0]?.id;
  const announce = state === 'results' ? `${flat.length} ${flat.length === 1 ? 'result' : 'results'}` : state === 'empty' ? `No results for ${query}` : '';
  return (
    <div className={`${s.panel} ${className ?? ''}`} data-state={state}>
      <div className={s.srOnly} role="status" aria-live="polite">{announce}</div>

      {state === 'recent' ? (
        <>
          <div className={s.body}>
            <div className={s.label}>Recent</div>
            <ul className={s.recentList} role="listbox" id={listId} aria-label="Recent searches">
              {recent.map((r) => (
                <li key={r} className={s.recent} role="option" aria-selected="false">
                  <button type="button" className={s.recentMain} onClick={() => onPickRecent?.(r)}>
                    <Icon name="history" className={s.recentIcon} />
                    <span className={s.recentText}>{r}</span>
                  </button>
                  <button type="button" className={s.remove} aria-label={`Remove ${r} from recent searches`} onClick={() => onRemoveRecent?.(r)}>
                    <Icon name="x" className={s.removeIcon} />
                  </button>
                </li>
              ))}
            </ul>
            <div className={`${s.label} ${s.labelTry}`}>Try</div>
            <div className={s.chips}>
              {suggestions.map((c) => (
                <button key={c} type="button" className={s.chip} onClick={() => onPickRecent?.(c)}>{c}</button>
              ))}
            </div>
          </div>
          <Hints />
        </>
      ) : null}

      {state === 'results' ? (
        <>
          <div className={s.body} role="listbox" id={listId} aria-label="Search results">
            {GROUPS.map((g) => {
              const rows = results.filter((r) => r.kind === g.kind);
              if (!rows.length) return null;
              return (
                <div key={g.kind} role="group" aria-label={g.label}>
                  <div className={s.label} aria-hidden="true">{g.label}</div>
                  {rows.map((r) => (
                    <div key={r.id} id={`${listId ?? 'search'}-${r.id}`} className={s.row} role="option" aria-selected={r.id === active} data-active={r.id === active || undefined} onClick={() => onPick?.(r)}>
                      <span className={s.tile} data-kind={r.kind}><Icon name={r.kind === 'course' ? 'book' : 'list'} className={s.tileIcon} /></span>
                      <span className={s.text}>
                        <span className={s.title}>{highlight(r.title, query)}</span>
                        <span className={s.meta}>{r.meta}</span>
                      </span>
                      <span className={s.kind}>{r.label}</span>
                      <span className={s.enter} aria-hidden="true">{r.id === active ? <Icon name="corner-down-left" className={s.enterIcon} /> : null}</span>
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
          <a className={s.seeAll} href={`#search?q=${encodeURIComponent(query)}`} onClick={(e) => { e.preventDefault(); onSeeAll?.(query); }}>
            <Icon name="search" className={s.seeAllIcon} />
            <span>See all results for “{query}”</span>
          </a>
          <Hints />
        </>
      ) : null}

      {state === 'loading' ? (
        <div className={s.body} aria-busy="true">
          {[0, 1, 2].map((i) => (
            <div key={i} className={s.skeletonRow}>
              <span className={s.skeletonTile} />
              <span className={s.skeletonText}><span className={s.bar1} /><span className={s.bar2} /></span>
            </div>
          ))}
        </div>
      ) : null}

      {state === 'empty' ? (
        <div className={s.empty}>
          <span className={s.emptyTile}><Icon name="search" className={s.emptyIcon} /></span>
          <p className={s.emptyTitle}>No results for “{query}”</p>
          <p className={s.emptyText}>Check the spelling, or search a broader word like “{didYouMean ?? query}”.</p>
          {didYouMean ? <button type="button" className={s.chip} onClick={() => onPickRecent?.(didYouMean)}>Did you mean {didYouMean}?</button> : null}
        </div>
      ) : null}
    </div>
  );
}
