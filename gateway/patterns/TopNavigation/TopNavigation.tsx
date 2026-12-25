import { useId, type ChangeEvent, type KeyboardEvent, type ReactNode } from 'react';
import { Icon, type IconName } from '../../components/Icon';
import { skillWizLogo, type StreakMood } from './assets';
import { StreakMascot } from './Mascot';
import s from './TopNavigation.module.css';

export type BarItem = 'search' | 'location' | 'streak' | 'chat' | 'messages' | 'notifications';
/** Documentation only: hold a state for the figures. */
export type ForcedState = 'hover' | 'focus' | 'pressed';

export interface StreakChip {
  /** The streak length. `null` when the student has no streak yet. */
  count: number | null;
  /** With no count, show the word “Start” beside the mascot. */
  start?: boolean;
  mood: StreakMood;
  /** The orange dot: today is not counted and it is after 8 pm. */
  dot?: boolean;
}

export interface TopNavigationProps {
  /** The real location name, e.g. “Main campus”. */
  locationLabel: string;
  streak: StreakChip;
  /** Unread rows in each popover. Hidden at zero, “9+” above nine. */
  counts: { chat: number; messages: number; notifications: number };
  searchValue?: string;
  onSearchChange?: (value: string) => void;
  onSearchFocus?: () => void;
  onSearchKeyDown?: (event: KeyboardEvent<HTMLInputElement>) => void;
  /** The popover that is open. Only one at a time. */
  openItem?: BarItem | null;
  /** Called when an item is pressed: its own name to open it, or null to close the one that is open. */
  onItemToggle?: (item: BarItem) => void;
  /** The content of each popover, shown under its item while that item is open. */
  popovers?: Partial<Record<BarItem, ReactNode>>;
  /** Id of the listbox the search field controls, and the id of the highlighted option. */
  searchListId?: string;
  searchActiveId?: string;
  forceState?: Partial<Record<BarItem, ForcedState>>;
  /** Documentation only: hold the field focused. */
  searchFocused?: boolean;
  onHome?: () => void;
  className?: string;
  /** Pin to the top of the page while it scrolls (default). Documentation figures turn this off. */
  sticky?: boolean;
}

const countText = (n: number) => (n > 9 ? '9+' : String(n));

export function IconButton({ item, icon, label, count, open, force, onToggle, popover }: { item: BarItem; icon: IconName; label: string; count: number; open: boolean; force?: ForcedState; onToggle?: (i: BarItem) => void; popover?: ReactNode }) {
  const name = count > 0 ? `${label}, ${count} unread` : label;
  return (
    <div className={s.anchor} data-item={item}>
      <button type="button" className={s.iconBtn} aria-label={name} aria-haspopup="dialog" aria-expanded={open} data-open={open || undefined} data-force={force} onClick={() => onToggle?.(item)}>
        <Icon name={icon} className={s.iconGlyph} />
        {count > 0 ? <span className={s.badge} data-bell={item === 'notifications' || undefined} aria-hidden="true">{countText(count)}</span> : null}
      </button>
      {open && popover ? <div className={s.popover} data-align="right" data-item={item}>{popover}</div> : null}
    </div>
  );
}

/** The location selector pill. */
export function LocationButton({ label, open = false, force, onToggle }: { label: string; open?: boolean; force?: ForcedState; onToggle?: () => void }) {
  return (
    <button type="button" className={s.location} aria-haspopup="listbox" aria-expanded={open} data-open={open || undefined} data-force={force} onClick={onToggle}>
      <Icon name="map-pin" className={s.pin} />
      <span className={s.locationLabel}>{label}</span>
      <Icon name="chevron-down" className={s.chevron} />
    </button>
  );
}

/** The streak badge: flame mascot and count. */
export function StreakButton({ streak, open = false, force, onToggle, ariaLabel }: { streak: StreakChip; open?: boolean; force?: ForcedState; onToggle?: () => void; ariaLabel?: string }) {
  const name = streak.count === null ? 'Streak, none yet' : `Streak, ${streak.count} ${streak.count === 1 ? 'day' : 'days'}${streak.dot ? ', today not counted' : ''}`;
  return (
    <button type="button" className={s.streak} data-mood={streak.mood} data-none={streak.count === null || undefined} aria-label={ariaLabel ?? name} aria-haspopup="dialog" aria-expanded={open} data-open={open || undefined} data-force={force} onClick={onToggle}>
      <StreakMascot mood={streak.mood} size="chip" />
      <span className={s.streakCount}>{streak.count === null ? (streak.start ? 'Start' : null) : streak.count}</span>
      {streak.dot ? <span className={s.dot} aria-hidden="true" /> : null}
    </button>
  );
}

/** The search field: a pill with the search icon, the input and, once something is typed, a clear button. */
export function SearchField({ value = '', onChange, onFocus, onKeyDown, open = false, listId, activeId, force, focused }: { value?: string; onChange?: (value: string) => void; onFocus?: () => void; onKeyDown?: (event: KeyboardEvent<HTMLInputElement>) => void; open?: boolean; listId?: string; activeId?: string; force?: ForcedState; focused?: boolean }) {
  const own = useId();
  return (
    <div role="search" className={s.search} data-force={force} data-focus={focused || undefined}>
      <Icon name="search" className={s.searchIcon} />
      <input
        className={s.searchInput}
        type="text"
        role="combobox"
        aria-label="Search"
        aria-expanded={open}
        aria-controls={listId ?? own}
        aria-activedescendant={activeId}
        aria-autocomplete="list"
        placeholder="Search lessons, goals, questions..."
        value={value}
        onChange={(e: ChangeEvent<HTMLInputElement>) => onChange?.(e.target.value)}
        onFocus={onFocus}
        onKeyDown={onKeyDown}
      />
      {value ? (
        <button type="button" className={s.clear} aria-label="Clear search" onMouseDown={(e) => e.preventDefault()} onClick={() => onChange?.('')}>
          <Icon name="x" className={s.clearIcon} />
        </button>
      ) : null}
    </div>
  );
}

/** The bar across the top of every student page. Logo and search on the left; location, streak, chat, messages and notifications on the right. */
export function TopNavigation({
  locationLabel, streak, counts, searchValue = '', onSearchChange, onSearchFocus, onSearchKeyDown, openItem = null, onItemToggle, popovers = {},
  searchListId, searchActiveId, forceState = {}, searchFocused, onHome, className, sticky = true,
}: TopNavigationProps) {
  const searchOpen = openItem === 'search';
  return (
    <header className={`${s.bar} ${className ?? ''}`} data-static={!sticky || undefined}>
      <div className={s.left}>
        <a className={s.logo} href="#dashboard" aria-label="SkillWiz home" onClick={onHome}>
          <img src={skillWizLogo} alt="" draggable={false} />
        </a>
        <div className={`${s.anchor} ${s.searchAnchor}`} data-item="search">
          <SearchField value={searchValue} onChange={onSearchChange} onFocus={onSearchFocus} onKeyDown={onSearchKeyDown} open={searchOpen} listId={searchListId} activeId={searchActiveId} force={forceState.search} focused={searchFocused} />
          {searchOpen && popovers.search ? <div className={s.popover} data-align="left" data-item="search">{popovers.search}</div> : null}
        </div>
      </div>

      <div className={s.right}>
        <div className={s.anchor} data-item="location">
          <LocationButton label={locationLabel} open={openItem === 'location'} force={forceState.location} onToggle={() => onItemToggle?.('location')} />
          {openItem === 'location' && popovers.location ? <div className={s.popover} data-align="right" data-item="location">{popovers.location}</div> : null}
        </div>

        <div className={s.anchor} data-item="streak">
          <StreakButton streak={streak} open={openItem === 'streak'} force={forceState.streak} onToggle={() => onItemToggle?.('streak')} />
          {openItem === 'streak' && popovers.streak ? <div className={s.popover} data-align="right" data-item="streak">{popovers.streak}</div> : null}
        </div>

        <div className={s.icons}>
          <IconButton item="chat" icon="message-square" label="Chat" count={counts.chat} open={openItem === 'chat'} force={forceState.chat} onToggle={onItemToggle} popover={popovers.chat} />
          <IconButton item="messages" icon="mail" label="Messages" count={counts.messages} open={openItem === 'messages'} force={forceState.messages} onToggle={onItemToggle} popover={popovers.messages} />
          <IconButton item="notifications" icon="bell" label="Notifications" count={counts.notifications} open={openItem === 'notifications'} force={forceState.notifications} onToggle={onItemToggle} popover={popovers.notifications} />
        </div>
      </div>
    </header>
  );
}
