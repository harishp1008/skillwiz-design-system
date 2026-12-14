import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { Icon } from '../Icon';
import s from './Tabs.module.css';

export type TabsVariant = 'page' | 'compact' | 'segmented';
export type TabsActivation = 'automatic' | 'manual';

export interface TabItem {
  id: string;
  /** A short noun, sentence case. */
  label: string;
  /** Optional pill after the label. Counts items, never alerts. Not on the segmented variant. */
  count?: number;
  /** Stays in the tab order with aria-disabled so it can say why (see disabledReason). */
  disabled?: boolean;
  /** Shown as a native tooltip and read after the name: “Your result opens on 18 Dec”. */
  disabledReason?: string;
  /** The content this tab shows. Leave out when the panel lives elsewhere. */
  panel?: ReactNode;
  /** Documentation only: draw the hover or focus state without the pointer or keyboard. */
  forceState?: 'hover' | 'focus';
}

export interface TabsProps {
  /** Names the tab list: “Assessment sections”. */
  label: string;
  items: TabItem[];
  /** Page: sections of a page, 52 tall. Compact: inside popovers and panels, 36 tall. Segmented: two or three views of one chart. */
  variant?: TabsVariant;
  value?: string;
  defaultValue?: string;
  onChange?: (id: string) => void;
  /** Automatic: the panel changes as focus moves. Manual: Enter or Space selects. */
  activation?: TabsActivation;
  /** Keep the choice in the URL hash (#marking), so refresh, back and a deep link open on the same tab. */
  syncHash?: boolean;
  className?: string;
}

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/** Tabs switch between views of the same thing without leaving the page. WAI-ARIA tabs pattern: roving tabindex, arrow keys, Home and End. */
export function Tabs({ label, items, variant = 'page', value, defaultValue, onChange, activation = 'automatic', syncHash = false, className }: TabsProps) {
  const uid = useId();
  const firstEnabled = items.find((i) => !i.disabled)?.id ?? items[0]?.id;
  const [inner, setInner] = useState(() => {
    const fromHash = syncHash && typeof window !== 'undefined' ? window.location.hash.slice(1) : '';
    return items.some((i) => i.id === fromHash && !i.disabled) ? fromHash : (defaultValue ?? firstEnabled);
  });
  const selected = value ?? inner;
  const [focusId, setFocusId] = useState<string | undefined>(undefined);

  const scrollRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef(new Map<string, HTMLButtonElement>());
  const panelRefs = useRef(new Map<string, HTMLDivElement>());
  const [bar, setBar] = useState<{ left: number; width: number } | null>(null);
  const [more, setMore] = useState<{ start: boolean; end: boolean }>({ start: false, end: false });

  const select = useCallback((id: string) => {
    if (value === undefined) setInner(id);
    onChange?.(id);
    if (syncHash && typeof window !== 'undefined') window.history.replaceState(null, '', `#${id}`);
  }, [value, onChange, syncHash]);

  /* A deep link, refresh or back navigation opens on its tab. */
  useEffect(() => {
    if (!syncHash) return;
    const read = () => {
      const id = window.location.hash.slice(1);
      if (items.some((i) => i.id === id && !i.disabled)) { if (value === undefined) setInner(id); onChange?.(id); }
    };
    window.addEventListener('hashchange', read);
    window.addEventListener('popstate', read);
    return () => { window.removeEventListener('hashchange', read); window.removeEventListener('popstate', read); };
  }, [syncHash, items, value, onChange]);

  /* The indicator is one element that moves under the selected tab. */
  const measure = useCallback(() => {
    const el = tabRefs.current.get(selected ?? '');
    setBar(el ? { left: el.offsetLeft, width: el.offsetWidth } : null);
    const sc = scrollRef.current;
    if (sc) {
      const max = sc.scrollWidth - sc.clientWidth;
      const x = Math.abs(sc.scrollLeft);
      const atStart = x <= 1;
      const atEnd = x >= max - 1;
      setMore({ start: max > 1 && !atStart, end: max > 1 && !atEnd });
    }
  }, [selected]);
  useLayoutEffect(measure, [measure, items, variant]);
  useEffect(() => {
    const ro = new ResizeObserver(measure);
    if (scrollRef.current) ro.observe(scrollRef.current);
    if (listRef.current) ro.observe(listRef.current);
    return () => ro.disconnect();
  }, [measure]);

  /* The selected tab scrolls into view inside the row. The page itself does not move. */
  useEffect(() => {
    const sc = scrollRef.current;
    const el = tabRefs.current.get(selected ?? '');
    if (!sc || !el || variant === 'segmented') return;
    const a = el.offsetLeft;
    const b = a + el.offsetWidth;
    const pad = parseFloat(getComputedStyle(listRef.current ?? sc).paddingInlineStart) || 0;
    if (a - pad < sc.scrollLeft) sc.scrollTo({ left: a - pad });
    else if (b + pad > sc.scrollLeft + sc.clientWidth) sc.scrollTo({ left: b + pad - sc.clientWidth });
  }, [selected, variant]);

  /* The panel takes tabindex 0 only when nothing inside it can take focus. */
  useEffect(() => {
    panelRefs.current.forEach((p) => {
      if (p.hidden) return;
      if (p.querySelector(FOCUSABLE)) p.removeAttribute('tabindex'); else p.setAttribute('tabindex', '0');
    });
  });

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const idx = items.findIndex((i) => i.id === (focusId ?? selected));
    if (idx < 0) return;
    const rtl = getComputedStyle(e.currentTarget).direction === 'rtl';
    const next = e.key === (rtl ? 'ArrowLeft' : 'ArrowRight') ? (idx + 1) % items.length
      : e.key === (rtl ? 'ArrowRight' : 'ArrowLeft') ? (idx - 1 + items.length) % items.length
      : e.key === 'Home' ? 0 : e.key === 'End' ? items.length - 1 : -1;
    if (next >= 0) {
      e.preventDefault();
      const t = items[next];
      if (!t) return;
      tabRefs.current.get(t.id)?.focus();
      if (activation === 'automatic' && !t.disabled) select(t.id);
    }
  };

  const scrollBy = (dir: 1 | -1) => {
    const sc = scrollRef.current;
    if (!sc) return;
    const rtl = getComputedStyle(sc).direction === 'rtl';
    sc.scrollBy({ left: dir * (rtl ? -1 : 1) * sc.clientWidth * 0.6, behavior: 'smooth' });
  };

  return (
    <div className={`${s.root} ${className ?? ''}`} data-variant={variant}>
      <div className={s.frame}>
        <div className={s.scroll} ref={scrollRef} onScroll={measure}>
          <div className={s.list} ref={listRef} role="tablist" aria-label={label} onKeyDown={onKey}>
            {items.map((t) => {
              const on = t.id === selected;
              return (
                <button
                  key={t.id}
                  ref={(el) => { if (el) tabRefs.current.set(t.id, el); else tabRefs.current.delete(t.id); }}
                  id={`${uid}-tab-${t.id}`}
                  type="button"
                  role="tab"
                  className={s.tab}
                  aria-selected={on}
                  aria-controls={t.panel !== undefined ? `${uid}-panel-${t.id}` : undefined}
                  aria-disabled={t.disabled || undefined}
                  aria-label={t.count !== undefined ? `${t.label}, ${t.count}` : undefined}
                  aria-describedby={t.disabled && t.disabledReason ? `${uid}-why-${t.id}` : undefined}
                  title={t.disabled ? t.disabledReason : undefined}
                  tabIndex={on ? 0 : -1}
                  data-selected={on || undefined}
                  data-disabled={t.disabled || undefined}
                  data-force={t.forceState}
                  onFocus={() => setFocusId(t.id)}
                  onBlur={() => setFocusId(undefined)}
                  onClick={() => { if (!t.disabled) select(t.id); }}
                  onKeyDown={(e) => { if (activation === 'manual' && (e.key === 'Enter' || e.key === ' ') && !t.disabled) { e.preventDefault(); select(t.id); } }}
                >
                  {/* The bold width is reserved by a hidden bold copy, so the row never shifts when the selection changes. */}
                  <span className={s.label} data-label={t.label}>{t.label}</span>
                  {t.count !== undefined && variant !== 'segmented' ? <span className={s.count} aria-hidden="true">{t.count}</span> : null}
                  {t.disabled && t.disabledReason ? <span className={s.srOnly} id={`${uid}-why-${t.id}`}>{t.disabledReason}</span> : null}
                </button>
              );
            })}
            {variant !== 'segmented' && bar ? <span className={s.indicator} aria-hidden="true" style={{ transform: `translateX(${bar.left}px)`, width: bar.width }} /> : null}
          </div>
        </div>
        {variant !== 'segmented' && more.start ? (
          <div className={s.more} data-edge="start"><button type="button" className={s.moreBtn} tabIndex={-1} aria-hidden="true" onClick={() => scrollBy(-1)}><Icon name="chevron-left" size="sm" /></button></div>
        ) : null}
        {variant !== 'segmented' && more.end ? (
          <div className={s.more} data-edge="end"><button type="button" className={s.moreBtn} tabIndex={-1} aria-hidden="true" onClick={() => scrollBy(1)}><Icon name="chevron-right" size="sm" /></button></div>
        ) : null}
      </div>
      {items.map((t) => t.panel !== undefined ? (
        <div
          key={t.id}
          ref={(el) => { if (el) panelRefs.current.set(t.id, el); else panelRefs.current.delete(t.id); }}
          id={`${uid}-panel-${t.id}`}
          role="tabpanel"
          className={s.panel}
          aria-labelledby={`${uid}-tab-${t.id}`}
          hidden={t.id !== selected}
        >
          {t.panel}
        </div>
      ) : null)}
    </div>
  );
}
