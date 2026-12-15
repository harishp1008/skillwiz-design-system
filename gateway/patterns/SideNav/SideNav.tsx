import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { tokenValues } from '../../tokens/tokens.generated';
import { Icon } from '../../components/Icon';
import type { IconName } from '../../components/Icon';
import s from './SideNav.module.css';

export interface SideNavItem {
  id: string;
  /** One or two words, sentence case: “Code editor”. */
  label: string;
  icon: IconName;
  href: string;
  /** Shown only above zero. In the collapsed rail it becomes a dot, and the count moves into the tooltip and the name. */
  badge?: number;
  /** Documentation only: hold a state for the figures. */
  forceState?: 'hover' | 'pressed' | 'focus';
}

export interface SideNavStudent {
  name: string;
  /** Programme and batch: “B.Tech CSE · 2027”. */
  detail: string;
  href?: string;
}

export interface SideNavProps {
  items: SideNavItem[];
  /** The section the page belongs to. One at a time; a sub-page keeps its parent active. */
  activeId: string;
  collapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  student: SideNavStudent;
  onLogout?: () => void;
  /** Called when a destination is chosen. The drawer closes from here. */
  onNavigate?: (id: string) => void;
  /** The id the collapse toggle controls. */
  id?: string;
  className?: string;
}

const initialsOf = (name: string) => name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]!.toUpperCase()).join('');

function Tip({ children }: { children: ReactNode }) {
  return <span className={s.tip} role="presentation">{children}</span>;
}

/** One destination. Collapsed, it is a 48 pixel square that keeps its name (aria-label) and shows a tooltip. */
export function SideNavLink({ item: it, active, collapsed = false, onNavigate }: { item: SideNavItem; active?: boolean; collapsed?: boolean; onNavigate?: (id: string) => void }) {
  const count = it.badge && it.badge > 0 ? it.badge : 0;
  const name = collapsed && count ? `${it.label}, ${count} new` : collapsed ? it.label : undefined;
  return (
    <a className={s.item} href={it.href} aria-current={active ? 'page' : undefined} aria-label={name} data-force={it.forceState} onClick={() => onNavigate?.(it.id)}>
      <span className={s.iconWrap}>
        <Icon name={it.icon} className={s.icon} />
        {count ? <span className={s.dot} aria-hidden="true" /> : null}
      </span>
      <span className={s.label}>{it.label}</span>
      {count ? <span className={s.badge} aria-label={`${count} new`}>{count}</span> : null}
      <Tip>{count ? `${it.label}, ${count} new` : it.label}</Tip>
    </a>
  );
}

/** Documentation only: the rail's frame without its content, so a single state can be shown. */
export function SideNavStage({ collapsed = false, children }: { collapsed?: boolean; children: ReactNode }) {
  return <div className={`${s.root} ${s.stage}`} data-collapsed={collapsed || undefined}>{children}</div>;
}

export function SideNav({ items, activeId, collapsed = false, onCollapsedChange, student, onLogout, onNavigate, id = 'sidenav', className }: SideNavProps) {
  const toggleLabel = collapsed ? 'Expand sidebar' : 'Collapse sidebar';
  return (
    <aside id={id} className={`${s.root} ${className ?? ''}`} aria-label="Sidebar" data-collapsed={collapsed || undefined}>
      <nav aria-label="Main" className={s.nav}>
        <ul className={s.list}>
          {items.map((it) => (
            <li key={it.id}>
              <SideNavLink item={it} active={it.id === activeId} collapsed={collapsed} onNavigate={onNavigate} />
            </li>
          ))}
        </ul>
      </nav>
      <div className={s.footer}>
        <button
          type="button"
          className={s.item}
          aria-expanded={!collapsed}
          aria-controls={id}
          aria-label={collapsed ? toggleLabel : undefined}
          onClick={() => onCollapsedChange?.(!collapsed)}
        >
          <span className={s.iconWrap}><Icon name="list-collapse" className={`${s.icon} ${s.flip}`} /></span>
          <span className={s.label}>{toggleLabel.replace(' sidebar', '')}</span>
          <Tip>{toggleLabel}</Tip>
        </button>
        <hr className={s.divider} />
        <a className={`${s.item} ${s.student}`} href={student.href ?? '#'} aria-label={collapsed ? `${student.name}, profile` : undefined}>
          <span className={s.avatar} aria-hidden="true">{initialsOf(student.name)}</span>
          <span className={s.who}>
            <span className={s.name}>{student.name}</span>
            <span className={s.meta}>{student.detail}</span>
          </span>
          <Tip>{student.name}</Tip>
        </a>
        <button type="button" className={s.item} aria-label={collapsed ? 'Log out' : undefined} onClick={onLogout}>
          <span className={s.iconWrap}><Icon name="log-out" className={s.icon} /></span>
          <span className={s.label}>Log out</span>
          <Tip>Log out</Tip>
        </button>
      </div>
    </aside>
  );
}

/* ---------- Responsive behaviour ---------- */

export type SideNavMode = 'expanded' | 'collapsed' | 'drawer';

const px = (v: string | undefined) => Number.parseInt(String(v ?? ''), 10);
/** Under this width the rail is hidden and opens as a drawer. */
const DRAWER_BELOW = px(tokenValues['layout.breakpoint.lg']);
/** From this width the rail is expanded by default. */
const EXPANDED_FROM = px(tokenValues['layout.max-width.content']);

/**
 * Picks the rail's mode from the viewport and remembers the student's own choice per device.
 * Breakpoints only decide the default: once a student collapses or expands it, that choice wins.
 */
export function useSideNav(storageKey = 'gw-sidenav-collapsed') {
  const [width, setWidth] = useState<number>(() => (typeof window === 'undefined' ? EXPANDED_FROM : window.innerWidth));
  const [pref, setPref] = useState<boolean | null>(() => {
    try {
      const v = window.localStorage.getItem(storageKey);
      return v === null ? null : v === 'true';
    } catch {
      return null;
    }
  });
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const on = () => setWidth(window.innerWidth);
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);

  const setCollapsed = useCallback(
    (next: boolean) => {
      setPref(next);
      try {
        window.localStorage.setItem(storageKey, String(next));
      } catch {
        /* storage can be blocked; the choice then lasts for this visit only */
      }
    },
    [storageKey],
  );

  const drawer = width < DRAWER_BELOW;
  const collapsed = pref ?? width < EXPANDED_FROM;
  const mode: SideNavMode = drawer ? 'drawer' : collapsed ? 'collapsed' : 'expanded';
  return { mode, collapsed: drawer ? false : collapsed, setCollapsed, drawerOpen, openDrawer: () => setDrawerOpen(true), closeDrawer: () => setDrawerOpen(false) };
}

export interface SideNavDrawerProps {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
}

/** The expanded rail as a drawer with a scrim. Esc, the scrim and choosing a destination close it; focus is trapped and returns to the menu button. */
export function SideNavDrawer({ open, onClose, children }: SideNavDrawerProps) {
  const panel = useRef<HTMLDivElement>(null);
  const opener = useRef<Element | null>(null);

  useEffect(() => {
    if (!open) return;
    opener.current = document.activeElement;
    const focusables = () => Array.from(panel.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? []);
    focusables()[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key !== 'Tab') return;
      const f = focusables();
      if (!f.length) return;
      const first = f[0]!;
      const last = f[f.length - 1]!;
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      (opener.current as HTMLElement | null)?.focus?.();
    };
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className={s.drawerRoot}>
      <div className={s.scrim} onClick={onClose} aria-hidden="true" />
      <div ref={panel} className={s.drawerPanel} role="dialog" aria-modal="true" aria-label="Menu">{children}</div>
    </div>
  );
}
