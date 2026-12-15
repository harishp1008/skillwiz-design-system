import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { LocationList, type LocationOption } from './LocationList';
import { SearchPopover, type SearchPopoverState, type SearchResult } from './SearchPopover';
import { StreakPopover } from './StreakPopover';
import { streakScenarios } from './streakScenarios';
import { TopNavigation, type BarItem, type ForcedState, type StreakChip } from './TopNavigation';

/* The sample content from the PDFs, used by the page figures and the Playground. */

export const sampleResults: SearchResult[] = [
  { id: 'dp', kind: 'course', title: 'Dynamic Programming', meta: '24 lessons · 62% done', label: 'Course' },
  { id: 'dp2', kind: 'course', title: 'Dynamic Programming II', meta: '18 lessons · Not started', label: 'Course' },
  { id: 'py', kind: 'course', title: 'Python Basics', meta: '16 lessons · 100% done', label: 'Course' },
  { id: 'dps2', kind: 'assessment', title: 'Dynamic programming set 2', meta: '20 questions · 15 min', label: 'Practice' },
  { id: 'dpm', kind: 'assessment', title: 'Dynamic programming mock', meta: 'Proctored · opens 13 Dec', label: 'Exam' },
];

export const sampleRecent = ['Dynamic programming', 'proctor_4', 'Quantitative Aptitude mock'];
export const sampleTry = ['Data structures', 'Aptitude test', 'Python basics'];

export const sampleLocations: LocationOption[] = [
  { id: 'main', name: 'Main campus', detail: 'Phagwara · default' },
  { id: 'jal', name: 'Jalandhar centre', detail: 'Weekend batch' },
  { id: 'online', name: 'Online', detail: 'Live classes and tests' },
];

/** Word-start match, from two characters, four per group at most. */
export function searchSample(query: string): SearchResult[] {
  const q = query.trim().toLowerCase();
  if (q.length < 2) return [];
  const hit = (r: SearchResult) => r.title.toLowerCase().split(/\s+/).some((w) => w.startsWith(q));
  const out: SearchResult[] = [];
  for (const kind of ['course', 'assessment'] as const) out.push(...sampleResults.filter((r) => r.kind === kind && hit(r)).slice(0, 4));
  return out;
}

const words = Array.from(new Set(sampleResults.flatMap((r) => r.title.toLowerCase().split(/\s+/))));
const distance = (a: string, b: string): number => {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array.from({ length: b.length }, () => 0)]);
  for (let j = 1; j <= b.length; j++) d[0]![j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i]![j] = Math.min(d[i - 1]![j]! + 1, d[i]![j - 1]! + 1, d[i - 1]![j - 1]! + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length]![b.length]!;
};
export const closestName = (query: string): string | undefined => words.map((w) => ({ w, n: distance(query.toLowerCase(), w) })).filter((x) => x.n <= 2).sort((a, b) => a.n - b.n)[0]?.w;

export interface TopNavigationLiveProps {
  /** Which streak scenario the chip and popover show. */
  scenario?: (typeof streakScenarios)[number]['id'];
  counts?: { chat: number; messages: number; notifications: number };
  locationId?: string;
  forceState?: Partial<Record<BarItem, ForcedState>>;
  /** Hold a popover open, e.g. for the in-context figures. */
  open?: BarItem | null;
  query?: string;
  searchState?: SearchPopoverState;
  /** Keep the bar from following the page: figures only. */
  fixed?: boolean;
  streakChip?: StreakChip;
  /** Overrides the location label on the bar. Figures only. */
  locationLabel?: string;
  /** Hold the search field in its focus look. Figures only. */
  focusSearch?: boolean;
}

/** The bar with its Search, Location and Streak popovers wired up. Chat, Messages and Notifications open their own popovers, which are not part of these PDFs. */
export function TopNavigationLive({ scenario = 'alert', counts = { chat: 3, messages: 3, notifications: 3 }, locationId = 'main', forceState, open = null, query = '', searchState, fixed, streakChip, locationLabel, focusSearch }: TopNavigationLiveProps) {
  const [openItem, setOpenItem] = useState<BarItem | null>(open);
  const [value, setValue] = useState(query);
  const [recent, setRecent] = useState(sampleRecent);
  const [current, setCurrent] = useState(locationId);
  const [activeIndex, setActiveIndex] = useState(0);
  const sc = streakScenarios.find((x) => x.id === scenario)!;
  const results = useMemo(() => searchSample(value), [value]);
  const rootRef = useRef<HTMLDivElement>(null);
  const listId = 'gw-search-list';

  useEffect(() => setOpenItem(open), [open]);
  useEffect(() => setValue(query), [query]);
  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); rootRef.current?.querySelector('input')?.focus(); }
    };
    const onDown = (e: MouseEvent) => { if (!rootRef.current?.contains(e.target as Node)) setOpenItem(null); };
    window.addEventListener('keydown', onKey);
    window.addEventListener('mousedown', onDown);
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('mousedown', onDown); };
  }, []);

  const state: SearchPopoverState = searchState ?? (value.trim().length < 2 ? 'recent' : results.length ? 'results' : 'empty');
  const flat = results;
  const activeId = flat[Math.min(activeIndex, Math.max(flat.length - 1, 0))]?.id;
  const save = (text: string) => setRecent((r) => (text.trim().length > 1 ? [text, ...r.filter((x) => x !== text)].slice(0, 5) : r));

  const onSearchKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setActiveIndex((i) => Math.min(i + 1, flat.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActiveIndex((i) => Math.max(i - 1, 0)); }
    else if (e.key === 'Enter' && flat.length) { save(value); setOpenItem(null); (e.target as HTMLInputElement).blur(); }
    else if (e.key === 'Escape') { if (value) setValue(''); else { setOpenItem(null); (e.target as HTMLInputElement).blur(); } }
  };

  const toggle = (item: BarItem) => setOpenItem((o) => (o === item ? null : item));
  const loc = sampleLocations.find((l) => l.id === current)!;

  return (
    <div ref={rootRef}>
      <TopNavigation
        sticky={!fixed}
        locationLabel={locationLabel ?? loc.name}
        streak={streakChip ?? sc.chip}
        counts={counts}
        searchValue={value}
        onSearchChange={(v) => { setValue(v); setActiveIndex(0); setOpenItem('search'); }}
        onSearchFocus={() => setOpenItem('search')}
        onSearchKeyDown={onSearchKeyDown}
        searchListId={listId}
        searchActiveId={state === 'results' && activeId ? `${listId}-${activeId}` : undefined}
        openItem={openItem}
        onItemToggle={toggle}
        forceState={forceState}
        searchFocused={focusSearch}
        popovers={{
          search: (
            <SearchPopover
              state={state}
              query={value}
              recent={recent}
              suggestions={sampleTry}
              results={results}
              activeId={activeId}
              didYouMean={closestName(value)}
              listId={listId}
              onPick={(r) => { save(value); setValue(r.title); setOpenItem(null); }}
              onPickRecent={(t) => { setValue(t); setActiveIndex(0); }}
              onRemoveRecent={(t) => setRecent((r) => r.filter((x) => x !== t))}
              onSeeAll={() => setOpenItem(null)}
            />
          ),
          location: <LocationList options={sampleLocations} currentId={current} onSelect={(o) => { setCurrent(o.id); setOpenItem(null); }} />,
          streak: <StreakPopover {...sc.popover} onClose={() => setOpenItem(null)} onStart={() => setOpenItem(null)} />,
        }}
      />
    </div>
  );
}
