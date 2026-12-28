import { useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { Icon } from '../Icon';
import s from './Breadcrumbs.module.css';

export interface BreadcrumbsItem {
  /** The page’s name. */
  text: string;
  /** Where it goes. Without it, it’s plain text. */
  href?: string;
  /** Only “home”, on the first level. */
  iconBefore?: 'home';
  /** The page they’re on. The last level. */
  isCurrent?: boolean;
  /** Shows the skeleton. */
  isLoading?: boolean;
}

/** Documentation only: draw a state on the first link without the pointer or keyboard. */
export type BreadcrumbForcedState = 'hover' | 'pressed' | 'focus';

export interface BreadcrumbsProps {
  /** The levels, top one first. */
  children: BreadcrumbsItem[];
  /** The name of the navigation. */
  label?: string;
  /** More than this, and the middle goes into “…”. */
  maxItems?: number;
  /** How many stay before “…”. */
  itemsBeforeCollapse?: number;
  /** How many stay after “…”. */
  itemsAfterCollapse?: number;
  /** Read for “…”. Defaults to “Show 2 more levels”. */
  ellipsisLabel?: string;
  size?: 'medium' | 'large';
  testId?: string;
  /** Documentation only. */
  forceState?: BreadcrumbForcedState;
  /** Documentation only: the “…” menu open. */
  forceOpen?: boolean;
  /** Documentation only: the full name of this level on show. */
  forceTooltip?: number;
  /** Documentation only: fix the layout, whatever the width. */
  forceView?: 'trail' | 'back';
}

/** Under this width of the page area the trail is a Back link; under the second it may fold to fit. */
const BACK_UNDER = 480;
const FIT_UNDER = 768;

const Sep = () => <span className={s.sep} aria-hidden="true"><Icon name="chevron-right" size="md" /></span>;

function Level({ item, size, force, showTip }: { item: BreadcrumbsItem; size: 'medium' | 'large'; force?: BreadcrumbForcedState; showTip?: boolean }) {
  const id = useId();
  const nameRef = useRef<HTMLSpanElement>(null);
  const [tip, setTip] = useState(false);
  // The full name shows only when it’s cut on screen.
  const show = () => { const n = nameRef.current; setTip(Boolean(n && n.scrollWidth > n.clientWidth)); };
  const hide = () => setTip(false);

  if (item.isLoading) return <span className={s.skeleton} role="status" aria-label="Loading page name" />;
  const home = item.iconBefore === 'home';
  const name = home
    ? <span className={s.home} role="img" aria-label={item.text}><Icon name="house" size="md" /></span>
    : <span className={s.name} ref={nameRef}>{item.text}</span>;

  if (item.isCurrent) {
    const Tag = size === 'large' ? 'h1' : 'span';
    return <Tag className={s.current} aria-current="page">{name}</Tag>;
  }
  return (
    <span className={s.level} onPointerEnter={show} onPointerLeave={hide}>
      {item.href
        ? <a className={s.link} href={item.href} data-force={force} aria-describedby={tip || showTip ? id : undefined} onFocus={show} onBlur={hide}>{name}</a>
        : <span className={s.text}>{name}</span>}
      {(tip || showTip) && !home ? <span className={s.tip} role="tooltip" id={id}>{item.text}</span> : null}
    </span>
  );
}

function More({ items, label, forceOpen }: { items: BreadcrumbsItem[]; label: string; forceOpen?: boolean }) {
  const [openState, setOpen] = useState(false);
  const open = forceOpen ?? openState;
  const root = useRef<HTMLSpanElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const entries = () => Array.from(root.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? []);

  useEffect(() => {
    if (!openState) return;
    entries()[0]?.focus();
    const down = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('pointerdown', down);
    return () => document.removeEventListener('pointerdown', down);
  }, [openState]);

  const onKeyDown = (e: KeyboardEvent) => {
    if (!open) {
      if (e.key === 'ArrowDown') { e.preventDefault(); setOpen(true); }
      return;
    }
    const all = entries();
    const i = all.indexOf(document.activeElement as HTMLElement);
    const to = (n: number) => { e.preventDefault(); all[(n + all.length) % all.length]?.focus(); };
    if (e.key === 'ArrowDown') to(i + 1);
    else if (e.key === 'ArrowUp') to(i - 1);
    else if (e.key === 'Home') to(0);
    else if (e.key === 'End') to(all.length - 1);
    else if (e.key === 'Escape') { e.preventDefault(); setOpen(false); button.current?.focus(); }
    else if (e.key === 'Tab') setOpen(false);
  };

  return (
    <span className={s.moreRoot} ref={root} onKeyDown={onKeyDown}>
      <button ref={button} type="button" className={s.more} aria-label={label} aria-haspopup="menu" aria-expanded={open} data-open={open || undefined} onClick={() => setOpen((o) => !o)}>
        <Icon name="ellipsis" size="md" />
      </button>
      {open ? (
        <span className={s.menu} role="menu" aria-label={label}>
          {items.map((it, i) => (
            it.href
              ? <a key={i} className={s.entry} role="menuitem" tabIndex={-1} href={it.href} data-first={forceOpen && i === 0 ? true : undefined}>{it.text}</a>
              : <span key={i} className={s.entry} role="menuitem" tabIndex={-1} aria-disabled="true">{it.text}</span>
          ))}
        </span>
      ) : null}
    </span>
  );
}

/** Where this page sits, with a link to every level above. One level needs no breadcrumb, so it renders nothing. */
export function Breadcrumbs({
  children, label = 'Breadcrumb', maxItems = 3, itemsBeforeCollapse = 1, itemsAfterCollapse = 1, ellipsisLabel, size = 'medium', testId,
  forceState, forceOpen, forceTooltip, forceView,
}: BreadcrumbsProps) {
  const nav = useRef<HTMLElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const needed = useRef(0);
  const [width, setWidth] = useState<number | null>(null);
  const [folded, setFolded] = useState(false);

  useLayoutEffect(() => {
    const el = nav.current;
    if (!el || forceView || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => setWidth(el.clientWidth));
    ro.observe(el);
    setWidth(el.clientWidth);
    return () => ro.disconnect();
  }, [forceView, children.length]);

  const view = forceView ?? (width !== null && width > 0 && width < BACK_UNDER ? 'back' : 'trail');
  const narrow = width !== null && width < FIT_UNDER;
  const tooMany = children.length > maxItems;
  const canFold = children.length > itemsBeforeCollapse + itemsAfterCollapse;
  const collapse = canFold && (tooMany || (narrow && folded));

  // 480 to 767: middle levels go into “…” first, then names are cut.
  useLayoutEffect(() => {
    const ol = list.current;
    if (!ol || width === null || !narrow || view !== 'trail') return;
    if (!folded) {
      const cap = parseFloat(getComputedStyle(ol).getPropertyValue('--gw-breadcrumb-name-max-w')) || Infinity;
      let cut = 0;
      ol.querySelectorAll<HTMLElement>(`.${s.name}`).forEach((n) => {
        const full = n.closest('[aria-current]') ? n.scrollWidth : Math.min(n.scrollWidth, cap);
        cut += Math.max(0, full - n.clientWidth);
      });
      needed.current = ol.scrollWidth + cut;
      if (needed.current > width && canFold) setFolded(true);
    } else if (width >= needed.current) setFolded(false);
  }, [width, narrow, folded, canFold, view, children]);

  if (children.length < 2) return null;

  if (view === 'back') {
    const up = [...children].reverse().find((it) => !it.isCurrent && it.href);
    if (!up) return null;
    return (
      <nav ref={nav} className={s.root} data-size={size} data-testid={testId} aria-label={label}>
        <a className={`${s.link} ${s.back}`} href={up.href}>
          <span className={s.backIcon} aria-hidden="true"><Icon name="chevron-left" size="md" /></span>
          <span className={s.name}>{up.text}</span>
        </a>
      </nav>
    );
  }

  const hidden = collapse ? children.slice(itemsBeforeCollapse, children.length - itemsAfterCollapse) : [];
  const cells: { key: string; current?: boolean; node: ReactNode }[] = [];
  children.forEach((item, i) => {
    const level = { key: `${i}`, current: item.isCurrent, node: <Level item={item} size={size} force={i === 0 ? forceState : undefined} showTip={forceTooltip === i} /> };
    if (!hidden.length || i < itemsBeforeCollapse || i >= children.length - itemsAfterCollapse) cells.push(level);
    else if (i === itemsBeforeCollapse) cells.push({ key: 'more', node: <More items={hidden} label={ellipsisLabel ?? `Show ${hidden.length} more ${hidden.length === 1 ? 'level' : 'levels'}`} forceOpen={forceOpen} /> });
  });

  return (
    <nav ref={nav} className={s.root} data-size={size} data-testid={testId} aria-label={label}>
      <ol ref={list} className={s.list}>
        {cells.map((c, i) => (
          <li key={c.key} className={s.item} data-current={c.current || undefined} data-fixed={c.key === 'more' || undefined}>
            {i > 0 ? <Sep /> : null}
            {c.node}
          </li>
        ))}
      </ol>
    </nav>
  );
}
