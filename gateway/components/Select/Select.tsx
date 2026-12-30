import { useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { Icon, type IconName } from '../Icon';
import s from './Select.module.css';

export type SelectVariant = 'pill' | 'bar' | 'field';

export interface SelectOption {
  value: string;
  label: string;
  /** Count on the right: “Calculus 1  6”. */
  count?: number;
  /** Quiet text on the right: “Campus”, or the reason an option is disabled (“Opens 12 Dec”). */
  meta?: string;
  disabled?: boolean;
}

/** Documentation only: draw hover or focus without the pointer or keyboard. */
export type SelectForcedState = 'hover' | 'focus' | 'open';

const LONG_LIST = 7;

/* ---------------- The menu ---------------- */

export interface SelectMenuProps {
  options: SelectOption[];
  /** The chosen value: gets the check. */
  value?: string;
  /** The option under the pointer or keyboard. */
  activeValue?: string;
  /** A search field on top. Over 7 options. */
  search?: { value: string; onChange?: (v: string) => void; placeholder?: string; onKeyDown?: (e: KeyboardEvent<HTMLInputElement>) => void; inputRef?: (el: HTMLInputElement | null) => void; listboxId?: string; activeId?: string };
  /** Three skeleton rows, for options that come from the server. */
  loading?: boolean;
  /** Small header above the options: “Your locations”. */
  header?: string;
  /** What to say when nothing matches. */
  noMatch?: (query: string) => ReactNode;
  onClearSearch?: () => void;
  onPick?: (value: string) => void;
  onActive?: (value: string) => void;
  idPrefix?: string;
  listboxId?: string;
  label?: string;
  className?: string;
}

/** The list that opens. Shared with the Popover listbox: same surface, radius and shadow. */
export function SelectMenu({ options, value, activeValue, search, loading, header, noMatch, onClearSearch, onPick, onActive, idPrefix = 'opt', listboxId, label, className }: SelectMenuProps) {
  const hasQuery = Boolean(search && search.value.trim());
  const empty = !loading && options.length === 0;
  return (
    <div className={`${s.menu} ${className ?? ''}`}>
      {search ? (
        <label className={s.search}>
          <Icon name="search" size="sm" className={s.searchIcon} />
          <input
            ref={search.inputRef}
            className={s.searchInput}
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls={search.listboxId ?? listboxId}
            aria-activedescendant={search.activeId}
            aria-autocomplete="list"
            aria-label={search.placeholder ?? 'Search'}
            placeholder={search.placeholder ?? 'Search'}
            value={search.value}
            onChange={(e) => search.onChange?.(e.target.value)}
            onKeyDown={search.onKeyDown}
            readOnly={!search.onChange}
          />
        </label>
      ) : null}
      {header ? <p className={s.header}>{header}</p> : null}
      {loading ? (
        <div className={s.skeletons} aria-hidden="true"><i /><i /><i /></div>
      ) : empty ? (
        <div className={s.noMatch}>{noMatch && hasQuery ? noMatch(search?.value ?? '') : <p>No options.</p>}{hasQuery && onClearSearch ? <button type="button" className={s.linkBtn} onClick={onClearSearch}>Clear search</button> : null}</div>
      ) : (
        <ul id={listboxId} role="listbox" aria-label={label} className={s.list}>
          {options.map((o) => {
            const selected = o.value === value;
            return (
              <li
                key={o.value}
                id={`${idPrefix}-${o.value}`}
                role="option"
                aria-selected={selected}
                aria-disabled={o.disabled || undefined}
                data-active={o.value === activeValue || undefined}
                data-selected={selected || undefined}
                className={s.option}
                title={o.label}
                onPointerMove={() => { if (!o.disabled) onActive?.(o.value); }}
                onClick={() => { if (!o.disabled) onPick?.(o.value); }}
              >
                <span className={s.optionLabel}>{o.label}</span>
                {o.count !== undefined ? <span className={s.aside}>{o.count}</span> : null}
                {o.meta ? <span className={s.aside}>{o.meta}</span> : null}
                {selected ? <Icon name="check" size="sm" className={s.check} /> : null}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

/* ---------------- The select ---------------- */

export interface SelectProps {
  options: SelectOption[];
  /** Pill: what is being chosen, “Sort:”, “Subject:”. Pill only; fields use a label above. */
  prefix?: string;
  /** Field: the label above. */
  label?: string;
  /** Pill filter on a list, top bar location, or a field in a form. */
  variant?: SelectVariant;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Field: shown while nothing is chosen. Pills and the top bar always have a value. */
  placeholder?: string;
  /** Pill: the default value (“All”, “Newest”). Anything else looks applied, with a clear button. */
  neutralValue?: string;
  /** Pill: name of the clear button’s target: “Clear subject filter”. */
  clearLabel?: string;
  /** Top bar: the leading icon. */
  icon?: IconName;
  /** Pill: something small before the value, like a subject’s code. */
  leading?: ReactNode;
  /** Field: helper text under the field. */
  helper?: string;
  /** Field: says what to do, under the field. */
  error?: string;
  /** Only while the list it filters is loading. */
  disabled?: boolean;
  /** Search above the options. Defaults on over 7 options. */
  searchable?: boolean;
  searchPlaceholder?: string;
  /** Options come from the server: skeleton rows after 300 ms. */
  loading?: boolean;
  /** Small header above the options. */
  menuHeader?: string;
  /** Top bar menus right-align under the pill. Defaults to right for the top bar, left otherwise. */
  menuAlign?: 'start' | 'end';
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Initial active option. */
  defaultActive?: string;
  forceState?: SelectForcedState;
  className?: string;
}

/** A select picks one value from a list that opens below it. WAI-ARIA select-only combobox / listbox pattern. */
export function Select(props: SelectProps) {
  const { options, prefix, label, variant = 'pill', value: valueProp, defaultValue, onChange, placeholder, neutralValue, clearLabel, icon = 'map-pin', helper, error, disabled, searchable, searchPlaceholder, loading, menuHeader, menuAlign, open: openProp, defaultOpen = false, onOpenChange, defaultActive, forceState, className, leading } = props;
  const uid = useId();
  const [innerValue, setInnerValue] = useState<string | undefined>(defaultValue);
  const value = valueProp ?? innerValue;
  const [innerOpen, setInnerOpen] = useState(defaultOpen);
  const open = openProp ?? innerOpen;
  const [active, setActive] = useState<string | undefined>(defaultActive);
  const [query, setQuery] = useState('');
  const [placement, setPlacement] = useState<'bottom' | 'top'>('bottom');
  const [skeleton, setSkeleton] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const searchEl = useRef<HTMLInputElement | null>(null);
  const typed = useRef({ buf: '', t: 0 });

  const isSearch = searchable ?? options.length > LONG_LIST;
  const selected = options.find((o) => o.value === value);
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? options.filter((o) => o.label.toLowerCase().includes(q)) : options;
  }, [options, query]);
  const enabled = filtered.filter((o) => !o.disabled);
  const applied = variant === 'pill' && neutralValue !== undefined && value !== undefined && value !== neutralValue;
  const listboxId = `${uid}-list`;
  const optId = (v: string) => `${uid}-opt-${v}`;
  const align = menuAlign ?? (variant === 'bar' ? 'end' : 'start');

  const setOpen = useCallback((o: boolean) => {
    if (openProp === undefined) setInnerOpen(o);
    onOpenChange?.(o);
  }, [openProp, onOpenChange]);

  const close = useCallback((refocus = true) => {
    setOpen(false); setQuery('');
    if (refocus) triggerRef.current?.focus();
  }, [setOpen]);

  const pick = (v: string) => {
    if (valueProp === undefined) setInnerValue(v);
    onChange?.(v);
    close();
  };
  const clear = () => {
    if (neutralValue === undefined) return;
    if (valueProp === undefined) setInnerValue(neutralValue);
    onChange?.(neutralValue);
    triggerRef.current?.focus();
  };

  const openMenu = () => {
    if (disabled) return;
    setActive(selected && !selected.disabled ? selected.value : enabled[0]?.value);
    setOpen(true);
  };

  useEffect(() => { if (open && active === undefined) setActive(selected?.value ?? enabled[0]?.value); }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  // Loading: skeleton rows only after 300 ms.
  useEffect(() => {
    if (!(open && loading)) { setSkeleton(false); return; }
    const t = window.setTimeout(() => setSkeleton(true), 300);
    return () => window.clearTimeout(t);
  }, [open, loading]);

  // Search takes focus; otherwise focus stays on the trigger.
  useEffect(() => { if (open && isSearch) searchEl.current?.focus(); }, [open, isSearch]);

  // Flip above when there is no room below. Never covers its own trigger.
  useLayoutEffect(() => {
    if (!open) return;
    const m = menuRef.current, t = triggerRef.current;
    if (!m || !t) return;
    const r = t.getBoundingClientRect();
    const h = m.offsetHeight;
    setPlacement(r.bottom + h + 8 > window.innerHeight && r.top > window.innerHeight - r.bottom ? 'top' : 'bottom');
  }, [open, filtered.length, skeleton]);

  // Click outside closes.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => { if (!rootRef.current?.contains(e.target as Node)) { setOpen(false); setQuery(''); } };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [open, setOpen]);

  // Keep the active option in view.
  useEffect(() => {
    if (open && active) document.getElementById(optId(active))?.scrollIntoView?.({ block: 'nearest' });
  }, [active, open]); // eslint-disable-line react-hooks/exhaustive-deps

  const move = (delta: number | 'first' | 'last') => {
    if (!enabled.length) return;
    const i = enabled.findIndex((o) => o.value === active);
    const next = delta === 'first' ? 0 : delta === 'last' ? enabled.length - 1 : Math.min(enabled.length - 1, Math.max(0, (i < 0 ? 0 : i) + delta));
    setActive(enabled[next]?.value);
  };

  const onKeyDown = (e: KeyboardEvent, fromSearch: boolean) => {
    if (!open) {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); openMenu(); }
      return;
    }
    switch (e.key) {
      case 'ArrowDown': e.preventDefault(); move(1); return;
      case 'ArrowUp': e.preventDefault(); move(-1); return;
      case 'Home': if (!fromSearch) { e.preventDefault(); move('first'); } return;
      case 'End': if (!fromSearch) { e.preventDefault(); move('last'); } return;
      case 'Enter': e.preventDefault(); if (active) pick(active); return;
      case ' ': if (!fromSearch && !typed.current.buf) { e.preventDefault(); if (active) pick(active); } return;
      case 'Escape': e.preventDefault(); close(); return;
      case 'Tab': close(false); return;
      default:
        if (!fromSearch && e.key.length === 1 && !e.ctrlKey && !e.metaKey) {
          // Typing a letter jumps to the next match.
          const now = Date.now();
          typed.current.buf = now - typed.current.t > 600 ? e.key.toLowerCase() : typed.current.buf + e.key.toLowerCase();
          typed.current.t = now;
          const buf = typed.current.buf;
          const start = Math.max(0, enabled.findIndex((o) => o.value === active) + (buf.length === 1 ? 1 : 0));
          const order = [...enabled.slice(start), ...enabled.slice(0, start)];
          const hit = order.find((o) => o.label.toLowerCase().startsWith(buf));
          if (hit) setActive(hit.value);
          window.setTimeout(() => { if (Date.now() - typed.current.t >= 600) typed.current.buf = ''; }, 650);
        }
    }
  };

  const valueText = selected?.label ?? (variant === 'pill' ? placeholder ?? '' : '');
  const showPlaceholder = !selected && variant === 'field';
  const labelId = `${uid}-label`;
  const valueId = `${uid}-value`;
  const msgId = `${uid}-msg`;
  const triggerName = variant === 'field' ? undefined : [prefix ?? (variant === 'pill' ? label : undefined), valueText].filter(Boolean).join(' ');

  const trigger = (
    <button
      ref={triggerRef}
      type="button"
      id={`${uid}-trigger`}
      className={s.trigger}
      aria-haspopup="listbox"
      aria-expanded={open}
      aria-controls={open ? listboxId : undefined}
      aria-activedescendant={open && !isSearch && active ? optId(active) : undefined}
      aria-label={triggerName}
      aria-labelledby={variant === 'field' ? `${labelId} ${valueId}` : undefined}
      aria-invalid={error ? true : undefined}
      aria-describedby={error || helper ? msgId : undefined}
      disabled={disabled}
      data-applied={applied || undefined}
      data-open={open || forceState === 'open' || undefined}
      data-force={forceState}
      onClick={() => (open ? close() : openMenu())}
      onKeyDown={(e) => onKeyDown(e, false)}
    >
      {variant === 'bar' ? <Icon name={icon} className={s.pin} /> : null}
      {variant === 'pill' && prefix ? <span className={s.prefix}>{prefix}</span> : null}
      {variant === 'pill' ? leading : null}
      <span id={valueId} className={s.value} data-placeholder={showPlaceholder || undefined}>{showPlaceholder ? placeholder : valueText}</span>
      {applied ? <span className={s.clearSpace} aria-hidden="true" /> : null}
      <Icon name="chevron-down" size={variant === 'field' ? 'md' : 'sm'} className={s.chevron} />
    </button>
  );

  const menu = open ? (
    <div ref={menuRef} className={s.pop} data-align={align} data-placement={placement} data-bar={variant === 'bar' || undefined}>
      <SelectMenu
        options={filtered}
        value={value}
        activeValue={active}
        idPrefix={`${uid}-opt`}
        listboxId={listboxId}
        label={prefix ?? label}
        header={menuHeader}
        loading={loading && skeleton}
        search={isSearch ? { value: query, onChange: setQuery, placeholder: searchPlaceholder ?? `Search ${(prefix ?? label ?? '').replace(/:$/, '').toLowerCase()}`.trim(), onKeyDown: (e) => onKeyDown(e, true), inputRef: (el) => { searchEl.current = el; }, listboxId, activeId: active ? optId(active) : undefined } : undefined}
        noMatch={(q) => <p>No {(prefix ?? label ?? 'options').replace(/:$/, '').toLowerCase()} match “{q}”.</p>}
        onClearSearch={() => { setQuery(''); searchEl.current?.focus(); }}
        onPick={pick}
        onActive={setActive}
      />
    </div>
  ) : null;

  return (
    <div ref={rootRef} className={`${s.select} ${className ?? ''}`} data-variant={variant} data-error={error ? true : undefined}>
      {variant === 'field' && label ? <label id={labelId} htmlFor={`${uid}-trigger`} className={s.label}>{label}</label> : null}
      <div className={s.anchor}>
        {trigger}
        {applied ? <button type="button" className={s.clear} aria-label={clearLabel ?? `Clear ${(prefix ?? 'filter').replace(/:$/, '').toLowerCase()} filter`} onClick={clear}><Icon name="x" size="sm" /></button> : null}
        {menu}
      </div>
      {variant === 'field' && (error || helper) ? (
        <p id={msgId} className={s.message} data-error={error ? true : undefined}>
          {error ? <Icon name="circle-alert" size="sm" /> : null}
          <span>{error ?? helper}</span>
        </p>
      ) : null}
    </div>
  );
}
