import { addons } from 'storybook/manager-api';
import { STORY_CHANGED, STORY_RENDERED } from 'storybook/internal/core-events';

/** One design system in the sidebar switcher. Design values (the accent) come from the system, never from tooling. */
export interface SwitcherSystem {
  label: string;
  /** Story IDs of this system start with this, e.g. "campus-". */
  idPrefix: string;
  /** Story opened when switching to this system. */
  home: string;
  /** The system's own action colour for the selected tab. Omitted: the tab follows the Storybook theme. */
  accent?: string;
}

const KEY = 'skillwiz-design-system';
const ROOT_ID = 'skillwiz-system-switcher';

/**
 * A tab switch at the top of the sidebar: only the chosen system's tree shows.
 * The choice follows the open story (a deep link to Campus selects Campus) and is remembered per browser.
 */
export function registerSystemSwitcher(systems: SwitcherSystem[]) {
  addons.register('skillwiz/system-switcher', (api) => {
    const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
    const write = (v: string) => { try { localStorage.setItem(KEY, v); } catch { /* storage may be unavailable */ } };
    const byPrefix = (id?: string | null) => systems.find((s) => id?.startsWith(s.idPrefix));
    const first = systems[0];
    if (!first) return;
    let current = byPrefix(api.getUrlState().storyId) ?? systems.find((s) => s.idPrefix === read()) ?? first;

    const setSystem = (sys: SwitcherSystem, open: boolean) => {
      current = sys;
      write(sys.idPrefix);
      void api.experimental_setFilter('skillwiz/system', (item) => item.id.startsWith(sys.idPrefix));
      draw();
      if (open && !byPrefix(api.getUrlState().storyId)?.idPrefix.startsWith(sys.idPrefix)) api.selectStory(sys.home);
    };

    const draw = () => {
      const root = document.getElementById(ROOT_ID);
      if (!root) return;
      for (const btn of root.querySelectorAll<HTMLButtonElement>('button')) {
        const sys = systems.find((s) => s.idPrefix === btn.dataset.prefix);
        const on = sys === current;
        btn.setAttribute('aria-selected', String(on));
        btn.tabIndex = on ? 0 : -1;
        btn.style.background = on ? (sys?.accent ?? 'color-mix(in srgb, currentColor 14%, transparent)') : 'transparent';
        btn.style.color = on && sys?.accent ? '#fff' : 'inherit';
        btn.style.fontWeight = on ? '700' : '500';
      }
    };

    const build = () => {
      const el = document.createElement('div');
      el.id = ROOT_ID;
      el.setAttribute('role', 'tablist');
      el.setAttribute('aria-label', 'Design system');
      Object.assign(el.style, {
        display: 'flex', gap: '4px', padding: '4px', margin: '0 0 12px',
        borderRadius: '999px', border: '1px solid color-mix(in srgb, currentColor 18%, transparent)',
      });
      systems.forEach((sys, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('role', 'tab');
        b.dataset.prefix = sys.idPrefix;
        b.textContent = sys.label;
        Object.assign(b.style, {
          flex: '1 1 0', minHeight: '32px', padding: '0 12px', border: '0', borderRadius: '999px',
          font: 'inherit', fontSize: '13px', cursor: 'pointer',
        });
        b.addEventListener('click', () => setSystem(sys, true));
        b.addEventListener('keydown', (e) => {
          if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
          e.preventDefault();
          const next = systems[(i + (e.key === 'ArrowRight' ? 1 : -1) + systems.length) % systems.length];
          if (next) { setSystem(next, true); (el.children[systems.indexOf(next)] as HTMLElement | undefined)?.focus(); }
        });
        el.append(b);
      });
      return el;
    };

    /* The switch replaces the section headings ("GATEWAY", "CAMPUS"): hide them, and keep each section open,
       since a hidden heading can no longer be clicked to expand it. */
    const hideRootHeadings = () => {
      if (!document.getElementById(`${ROOT_ID}-css`)) {
        const style = document.createElement('style');
        style.id = `${ROOT_ID}-css`;
        style.textContent = '#storybook-explorer-tree [data-nodetype="root"] { display: none !important; }';
        document.head.append(style);
      }
      for (const btn of document.querySelectorAll<HTMLButtonElement>('#storybook-explorer-tree [data-nodetype="root"] [data-action="collapse-root"][aria-expanded="false"]')) btn.click();
    };

    /* First-level categories (Foundations, Components, Patterns, Domain…) open by default, once each,
       so a developer sees every component without clicking. A category the user closes stays closed. */
    const opened = new Set<string>();
    const openFirstLevel = () => {
      for (const row of document.querySelectorAll<HTMLElement>('#storybook-explorer-tree [data-nodetype="group"][data-item-id]')) {
        const id = row.dataset.itemId ?? '';
        const btn = row.querySelector<HTMLElement>('button[aria-expanded]');
        if (!btn) continue;
        if (!systems.some((s) => new RegExp(`^${s.idPrefix}[^-]+$`).test(id)) || opened.has(id)) continue;
        opened.add(id);
        if (btn.getAttribute('aria-expanded') === 'false') btn.click();
      }
    };
    /* Search by component name, in whichever system is selected. */
    const labelSearch = () => {
      const input = document.getElementById('storybook-explorer-searchfield') as HTMLInputElement | null;
      if (input && input.placeholder !== 'Search components…') input.placeholder = 'Search components…';
    };

    /* The sidebar re-renders often; keep the switch mounted above the search field. */
    const mount = () => {
      hideRootHeadings();
      openFirstLevel();
      labelSearch();
      if (document.getElementById(ROOT_ID)) return;
      const search = document.getElementById('storybook-explorer-searchfield');
      const anchor = search?.closest('form') ?? search?.parentElement?.parentElement;
      if (!anchor?.parentElement) return;
      anchor.parentElement.insertBefore(build(), anchor);
      draw();
    };
    new MutationObserver(mount).observe(document.body, { childList: true, subtree: true });
    mount();
    setSystem(current, false);

    const follow = () => {
      const sys = byPrefix(api.getUrlState().storyId);
      if (sys && sys !== current) setSystem(sys, false);
    };
    api.on(STORY_CHANGED, follow);
    api.on(STORY_RENDERED, follow);
  });
}
