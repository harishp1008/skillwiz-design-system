import { createContext, useCallback, useContext, useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from 'react';
import { Icon } from '../Icon';
import s from './Disclosure.module.css';

/** Documentation only: draw hover or focus without the pointer or keyboard. */
export type ForcedState = 'hover' | 'focus';

/** The panel: opens in place, pushes content down, never has its own scroll. Closed panels use hidden="until-found" so Ctrl+F can open them. */
function Panel({ id, open, onFind, labelledBy, className, children }: { id: string; open: boolean; onFind: () => void; labelledBy: string; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(!open);
  useEffect(() => {
    if (open) { setHidden(false); return; }
    const t = window.setTimeout(() => setHidden(true), 200); // matches the 200ms motion
    return () => window.clearTimeout(t);
  }, [open]);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.addEventListener('beforematch', onFind);
    return () => el.removeEventListener('beforematch', onFind);
  }, [onFind]);
  return (
    <div className={`${s.region} ${className ?? ''}`} data-open={open || undefined}>
      <div
        ref={ref}
        id={id}
        role="region"
        aria-labelledby={labelledBy}
        className={s.regionInner}
        // React 19 types don't know "until-found" yet.
        {...({ hidden: hidden ? 'until-found' : undefined } as object)}
      >
        <div className={s.regionClip}>{children}</div>
      </div>
    </div>
  );
}

function useToggle(controlled: boolean | undefined, initial: boolean, onChange?: (o: boolean) => void) {
  const [inner, setInner] = useState(initial);
  const open = controlled ?? inner;
  const set = useCallback((o: boolean) => { if (controlled === undefined) setInner(o); onChange?.(o); }, [controlled, onChange]);
  return [open, set] as const;
}

/* ---------------- Inline ---------------- */

export interface DisclosureProps {
  /** Words when closed: “Show the AI review”. The words flip when open. */
  label: string;
  /** Words when open: “Hide the AI review”. */
  openLabel: string;
  /** The extra block revealed under the content. */
  children: ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Only when the content isn’t ready yet. Say why next to it. */
  disabled?: boolean;
  forceState?: ForcedState;
  className?: string;
}

/** Inline: a text button that reveals one extra block under the content. */
export function Disclosure({ label, openLabel, children, open: openProp, defaultOpen = false, onOpenChange, disabled, forceState, className }: DisclosureProps) {
  const uid = useId();
  const [open, setOpen] = useToggle(openProp, defaultOpen, onOpenChange);
  const find = useCallback(() => setOpen(true), [setOpen]);
  return (
    <div className={`${s.inline} ${className ?? ''}`}>
      <button
        type="button"
        id={`${uid}-t`}
        className={s.inlineTrigger}
        aria-expanded={open}
        aria-controls={`${uid}-p`}
        aria-disabled={disabled || undefined}
        data-open={open || undefined}
        data-force={forceState}
        onClick={() => { if (!disabled) setOpen(!open); }}
      >
        <span>{open ? openLabel : label}</span>
        <Icon name="chevron-down" size="sm" className={s.chevron} />
      </button>
      <Panel id={`${uid}-p`} labelledBy={`${uid}-t`} open={open} onFind={find} className={s.inlinePanel}>
        {children ? <div className={s.inlineBody}>{children}</div> : null}
      </Panel>
    </div>
  );
}

/* ---------------- Card ---------------- */

export interface DisclosureCardProps {
  /** Bold title: “4 question types”. */
  title: string;
  /** Quiet meta next to the title. */
  meta?: string;
  /** Text chips that answer the common question. They are text, not filters. */
  chips?: { label: string; value?: string; marker?: string }[];
  /** Words when closed. */
  label?: string;
  /** Words when open. */
  openLabel?: string;
  children: ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  forceState?: ForcedState;
  className?: string;
}

/** Card: the whole header is one button; the panel opens inside the card, under a divider. */
export function DisclosureCard({ title, meta, chips, label = 'View details', openLabel = 'Hide details', children, open: openProp, defaultOpen = false, onOpenChange, forceState, className }: DisclosureCardProps) {
  const uid = useId();
  const [open, setOpen] = useToggle(openProp, defaultOpen, onOpenChange);
  const find = useCallback(() => setOpen(true), [setOpen]);
  return (
    <div className={`${s.card} ${className ?? ''}`} data-open={open || undefined}>
      <button
        type="button"
        id={`${uid}-t`}
        className={s.cardHead}
        aria-expanded={open}
        aria-controls={`${uid}-p`}
        data-force={forceState}
        onClick={() => setOpen(!open)}
      >
        <span className={s.cardSummary}>
          <span className={s.cardTop}>
            <span className={s.cardTitle}>{title}</span>
            {meta ? <span className={s.cardMeta}>{meta}</span> : null}
          </span>
          {chips?.length ? (
            <span className={s.chips}>
              {chips.map((c) => (
                <span key={c.label} className={s.chip}>
                  {c.marker ? <i className={s.chipDot} style={{ background: c.marker }} /> : null}
                  {c.label}
                  {c.value ? <b>{c.value}</b> : null}
                </span>
              ))}
            </span>
          ) : null}
        </span>
        <span className={s.cardAction}>
          <span>{open ? openLabel : label}</span>
          <Icon name="chevron-down" size="md" className={s.chevron} />
        </span>
      </button>
      <Panel id={`${uid}-p`} labelledBy={`${uid}-t`} open={open} onFind={find} className={s.cardPanel}>
        {children ? <div className={s.cardBody}>{children}</div> : null}
      </Panel>
    </div>
  );
}

/* ---------------- Row accordion ---------------- */

export interface AccordionItem {
  id: string;
  /** The thing being summarised, not an action: “Verbal Ability”. */
  label: ReactNode;
  /** The one number the student needs without opening the row. */
  value?: ReactNode;
  /** A colour for the 10px dot that ties the row to a chart or type. Decorative. */
  marker?: string;
  /** An icon in place of the dot (20px). Decorative. */
  icon?: ReactNode;
  /** The breakdown this row opens. */
  content: ReactNode;
  /** Only when the content isn’t ready yet. Say why next to it. */
  disabled?: boolean;
  forceState?: ForcedState;
}

export interface AccordionProps {
  items: AccordionItem[];
  /** Any number open at once (default). Use exclusive only when two open panels wouldn’t fit. */
  exclusive?: boolean;
  defaultOpen?: string[];
  open?: string[];
  onOpenChange?: (open: string[]) => void;
  /** Heading level wrapped around each trigger. */
  headingLevel?: 2 | 3 | 4;
  /** ↑ ↓ move between rows, Home and End to the ends. */
  className?: string;
}

const AccordionCtx = createContext(false);

/** Row accordion: a list of rows, each opening its own breakdown. WAI-ARIA accordion pattern. */
export function Accordion({ items, exclusive = false, defaultOpen = [], open: openProp, onOpenChange, headingLevel = 3, className }: AccordionProps) {
  const uid = useId();
  const [inner, setInner] = useState<string[]>(defaultOpen);
  const open = openProp ?? inner;
  const triggers = useRef(new Map<string, HTMLButtonElement>());
  const Heading = `h${headingLevel}` as 'h3';
  const nested = useContext(AccordionCtx);
  if (nested && typeof console !== 'undefined') console.warn('Accordion: no accordions inside accordions; link to a page instead.');

  const toggle = (id: string) => {
    const isOpen = open.includes(id);
    const next = isOpen ? open.filter((x) => x !== id) : exclusive ? [id] : [...open, id];
    if (openProp === undefined) setInner(next);
    onOpenChange?.(next);
  };
  const reveal = (id: string) => { if (!open.includes(id)) toggle(id); };

  const onKey = (e: KeyboardEvent, index: number) => {
    const enabled = items.filter((i) => !i.disabled);
    const pos = enabled.findIndex((i) => i.id === items[index]?.id);
    let target: number | undefined;
    if (e.key === 'ArrowDown') target = (pos + 1) % enabled.length;
    else if (e.key === 'ArrowUp') target = (pos - 1 + enabled.length) % enabled.length;
    else if (e.key === 'Home') target = 0;
    else if (e.key === 'End') target = enabled.length - 1;
    if (target === undefined) return;
    e.preventDefault();
    const t = enabled[target];
    if (t) triggers.current.get(t.id)?.focus();
  };

  return (
    <AccordionCtx.Provider value>
      <div className={`${s.accordion} ${className ?? ''}`}>
        {items.map((item, i) => {
          const isOpen = open.includes(item.id);
          const tid = `${uid}-${item.id}-t`;
          const pid = `${uid}-${item.id}-p`;
          return (
            <div key={item.id} className={s.row} data-open={isOpen || undefined}>
              <Heading className={s.heading}>
                <button
                  type="button"
                  id={tid}
                  ref={(el) => { if (el) triggers.current.set(item.id, el); else triggers.current.delete(item.id); }}
                  className={s.rowTrigger}
                  aria-expanded={isOpen}
                  aria-controls={pid}
                  aria-disabled={item.disabled || undefined}
                  data-force={item.forceState}
                  onClick={() => { if (!item.disabled) toggle(item.id); }}
                  onKeyDown={(e) => onKey(e, i)}
                >
                  {item.icon ? <span className={s.markerIcon} aria-hidden="true">{item.icon}</span> : item.marker ? <i className={s.marker} style={{ background: item.marker } as CSSProperties} aria-hidden="true" /> : null}
                  <span className={s.rowLabel}>{item.label}</span>
                  {item.value !== undefined ? <span className={s.rowValue}>{item.value}</span> : null}
                  <Icon name="chevron-down" size="md" className={s.chevron} />
                </button>
              </Heading>
              <Panel id={pid} labelledBy={tid} open={isOpen} onFind={() => reveal(item.id)} className={s.rowPanel}>
                {item.content ? <div className={s.rowBody} data-inset={item.marker || item.icon ? '' : undefined}>{item.content}</div> : null}
              </Panel>
            </div>
          );
        })}
      </div>
    </AccordionCtx.Provider>
  );
}
