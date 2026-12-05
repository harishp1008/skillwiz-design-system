import { useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { Icon } from '../Icon';
import s from './Breadcrumb.module.css';

export interface BreadcrumbItem {
  label: string;
  /** Leave out on the last item: the current page is plain text, never a link. */
  href?: string;
}

export interface BreadcrumbProps {
  /** Top level first, current page last. Use the page’s own titles; the last matches the h1. */
  items: BreadcrumbItem[];
  /** More levels than this collapse: the first stays, the middle goes into “…”, then the current page. */
  maxItems?: number;
  /** md 14 everywhere; sm 12 only in dense headers such as drawers and the proctor toolbar. */
  size?: 'md' | 'sm';
  className?: string;
  /** Documentation only: hold the overflow menu open, drawn in the flow. */
  menuOpen?: boolean;
  /** Documentation only: hold a state on the link at this index. */
  forceState?: { index: number; state: 'hover' | 'focus' | 'pressed' };
}

/** A link or the current page. A long name ends in an ellipsis and shows in full on hover and focus. */
function Label({ children, max, className, ...rest }: { children: string; max: 'link' | 'current'; className?: string } & Record<string, unknown>) {
  const ref = useRef<HTMLSpanElement>(null);
  const [cut, setCut] = useState(false);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => setCut(el.scrollWidth > el.clientWidth);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [children]);
  return (
    <span className={className} data-max={max} data-cut={cut || undefined} {...rest}>
      <span ref={ref} className={s.text}>{children}</span>
      {cut ? <span className={s.tip} role="presentation">{children}</span> : null}
    </span>
  );
}

function Overflow({ hidden, open: forced }: { hidden: BreadcrumbItem[]; open?: boolean }) {
  const [open, setOpen] = useState(false);
  const isOpen = forced ?? open;
  const uid = useId();
  const wrap = useRef<HTMLLIElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => { if (wrap.current && !wrap.current.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [open]);
  useEffect(() => { if (open) menu.current?.querySelector<HTMLElement>('a')?.focus(); }, [open]);

  const onKey = (e: KeyboardEvent) => {
    const links = Array.from(menu.current?.querySelectorAll<HTMLElement>('a') ?? []);
    const i = links.indexOf(document.activeElement as HTMLElement);
    if (e.key === 'ArrowDown') { e.preventDefault(); links[(i + 1) % links.length]?.focus(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); links[(i - 1 + links.length) % links.length]?.focus(); }
    else if (e.key === 'Escape') { e.preventDefault(); setOpen(false); btn.current?.focus(); }
    else if (e.key === 'Tab') setOpen(false);
  };

  return (
    <li ref={wrap} className={s.item} onKeyDown={onKey}>
      <button ref={btn} type="button" className={s.overflow} aria-label={`Show ${hidden.length} more levels`} aria-expanded={isOpen} aria-haspopup="menu" aria-controls={`${uid}-menu`} onClick={() => setOpen(!open)}>
        <Icon name="ellipsis" size="sm" />
      </button>
      {isOpen ? (
        <ul id={`${uid}-menu`} ref={menu} role="menu" className={s.menu} data-static={forced || undefined}>
          {hidden.map((h) => (
            <li key={h.label} role="none">
              <a role="menuitem" className={s.menuItem} href={h.href} onClick={() => setOpen(false)}>{h.label}</a>
            </li>
          ))}
        </ul>
      ) : null}
    </li>
  );
}

export function Breadcrumb({ items, maxItems = 4, size = 'md', className, menuOpen, forceState }: BreadcrumbProps) {
  const collapsed = items.length > maxItems;
  const shown: (BreadcrumbItem | 'overflow')[] = collapsed ? [items[0] as BreadcrumbItem, "overflow", items[items.length - 1] as BreadcrumbItem] : items;
  const hidden = collapsed ? items.slice(1, -1) : [];
  const parent = items.length > 1 ? items[items.length - 2] : undefined;

  return (
    <nav aria-label="Breadcrumb" className={`${s.nav} ${className ?? ''}`} data-size={size}>
      <ol className={s.list}>
        {shown.map((it, i) => {
          const last = i === shown.length - 1;
          const origIndex = it === 'overflow' ? -1 : items.indexOf(it);
          const force = forceState && forceState.index === origIndex ? forceState.state : undefined;
          return (
            <li key={it === 'overflow' ? 'overflow' : `${it.label}-${i}`} className={s.crumb}>
              {it === 'overflow' ? (
                <Overflow hidden={hidden} open={menuOpen} />
              ) : last ? (
                <Label className={s.current} max="current" aria-current="page">{it.label}</Label>
              ) : (
                <a className={s.link} href={it.href} data-force={force}>
                  <Label className={s.linkLabel} max="link">{it.label}</Label>
                </a>
              )}
              {!last ? <Icon name="chevron-right" className={s.sep} /> : null}
            </li>
          );
        })}
      </ol>
      {/* Below 640px only the way back to the parent shows. */}
      {parent ? (
        <a className={`${s.link} ${s.narrow}`} href={parent.href}>
          <Icon name="arrow-left" size="sm" />
          <span className={s.text}>{parent.label}</span>
        </a>
      ) : null}
    </nav>
  );
}

export interface BackLinkProps {
  href: string;
  children: ReactNode;
  /** The place you return to restores its own filters, sort and scroll. This flag marks the intent; the destination does the restoring. */
  keepState?: boolean;
  size?: 'md' | 'sm';
  className?: string;
  onClick?: () => void;
  /** Documentation only: hold hover. */
  forceHover?: boolean;
}

/** One level back to a working view (Live board, Results). Not a path. */
export function BackLink({ href, children, keepState, size = 'md', className, onClick, forceHover }: BackLinkProps) {
  return (
    <a className={`${s.link} ${s.back} ${className ?? ''}`} href={href} data-size={size} data-keep-state={keepState || undefined} data-force={forceHover ? 'hover' : undefined} onClick={onClick}>
      <Icon name="arrow-left" size="sm" />
      <span className={s.text}>{children}</span>
    </a>
  );
}
