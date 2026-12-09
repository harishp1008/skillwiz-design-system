import type { StreakMood } from './assets';
import type { StatusTone, StreakDay, StreakPopoverProps } from './StreakPopover';
import type { StreakChip } from './TopNavigation';

/* The six popover states and the eight mascot emotions from the Streak popover PDF. October 2026, Monday first. */

type Cell = { date: number; outside?: boolean };
const run = (from: number, to: number): Cell[] => Array.from({ length: to - from + 1 }, (_, i) => ({ date: from + i }));
const OCT: Cell[][] = [
  [...[28, 29, 30].map((date) => ({ date, outside: true })), ...run(1, 4)],
  run(5, 11),
  run(12, 18),
  run(19, 25),
  [...run(26, 31), { date: 1, outside: true }],
];

const month = (marks: Record<number, 'full' | 'kept'>, today = 9): StreakDay[][] =>
  OCT.map((w) => w.map((d) => ({ ...d, state: d.outside ? undefined : marks[d.date], today: !d.outside && d.date === today || undefined })));

const FULL: Record<number, 'full' | 'kept'> = { 1: 'full', 2: 'full', 3: 'full', 4: 'full', 5: 'kept', 6: 'full', 7: 'full', 8: 'full' };

const base = {
  monthLabel: 'October 2026',
  monthName: 'October',
  legend: 'Full day · Kept · 20 min · Today',
  notice: 'Mid-terms 13–16 Oct pause your streak automatically.',
};
const task = { title: '20 min keeps day 13', meta: 'Explore IAM core principles · Notes · 12 min' };
const stats = (full: string, shields = '1 of 2'): StreakPopoverProps['stats'] => [
  { label: 'Best run', value: '21 days' },
  { label: 'Full days', value: full },
  { label: 'Shields', value: shields, tone: 'shield' },
];
const twoWeek = (daysToGo: string, value: number) => ({ label: '2-week mark', daysToGo, value, max: 14, note: 'Reaching 14 earns your second shield.' });

export interface StreakScenario {
  id: 'alert' | 'safe' | 'urgent' | 'shielded' | 'paused' | 'cold';
  name: string;
  note: string;
  chip: StreakChip;
  popover: StreakPopoverProps;
}

export const streakScenarios: StreakScenario[] = [
  { id: 'alert', name: 'Alert · today not counted', note: 'default', chip: { count: 12, mood: 'alert' },
    popover: { ...base, mood: 'alert', title: '12-day streak', status: 'Today isn’t counted yet', statusTone: 'alert', task, weeks: month(FULL), stats: stats('10 of 12'), mark: twoWeek('2 days to go', 12) } },
  { id: 'safe', name: 'Safe · today counted', note: 'task card hidden, day filled', chip: { count: 13, mood: 'safe' },
    popover: { ...base, mood: 'safe', title: '13-day streak', status: 'Today counted · 24 min', statusTone: 'safe', weeks: month({ ...FULL, 9: 'full' }), stats: stats('11 of 13'), mark: twoWeek('1 day to go', 13) } },
  { id: 'urgent', name: 'Urgent · after 8 pm, not counted', note: '', chip: { count: 12, mood: 'urgent', dot: true },
    popover: { ...base, mood: 'urgent', title: '12-day streak', status: '3 hours left to keep it', statusTone: 'urgent', task, weeks: month(FULL), stats: stats('10 of 12'), mark: twoWeek('2 days to go', 12) } },
  { id: 'shielded', name: 'Shielded · yesterday covered, shown as kept', note: '', chip: { count: 12, mood: 'shielded' },
    popover: { ...base, mood: 'shielded', title: '12-day streak', status: 'Yesterday covered by a shield', statusTone: 'shield', task, weeks: month({ ...FULL, 8: 'kept' }), stats: stats('10 of 12', '0 of 2'), mark: twoWeek('2 days to go', 12) } },
  { id: 'paused', name: 'Paused · exams, number held', note: '', chip: { count: 12, mood: 'paused' },
    popover: { ...base, mood: 'paused', title: '12-day streak', status: 'Paused · mid-terms 13–16 Oct', statusTone: 'neutral', rest: 'Nothing to do today. Your streak picks up again on 17 Oct.', weeks: month(FULL), stats: stats('10 of 12'), mark: twoWeek('2 days to go', 12) } },
  { id: 'cold', name: 'Cold · starting again, best run shown', note: '', chip: { count: null, mood: 'cold', start: true },
    popover: { ...base, mood: 'cold', title: 'Start a streak today', status: 'Your best is 21 days', statusTone: 'neutral', task: { title: '20 min starts day 1', meta: task.meta }, weeks: month({ 1: 'full', 2: 'full', 3: 'full', 4: 'full', 5: 'kept' }), stats: stats('4 of 9', '0 of 2'), mark: { label: 'First mark · 7 days', daysToGo: '7 days to go', value: 0, max: 7, note: 'Reaching 7 earns your first shield.' } } },
];

export interface MascotState {
  mood: StreakMood;
  name: string;
  tone: StatusTone | 'milestone' | 'ember';
  when: string;
  chip: StreakChip;
  header: { title: string; status: string; tone: 'alert' | 'safe' | 'urgent' | 'shield' | 'neutral' };
  note: string;
}

export const mascotStates: MascotState[] = [
  { mood: 'alert', name: 'Not counted yet', tone: 'alert', when: 'Streak is alive and today has no finished task.', chip: { count: 12, mood: 'alert' }, header: { title: '12-day streak', status: 'Today isn’t counted yet', tone: 'alert' }, note: 'Default. Eyes open, ready. Nothing is wrong yet.' },
  { mood: 'safe', name: 'Counted today', tone: 'safe', when: 'The first task of the day is finished.', chip: { count: 13, mood: 'safe' }, header: { title: '13-day streak', status: 'Today counted · 24 min', tone: 'safe' }, note: 'One hop when it switches in; the number ticks 12 → 13. Stays Safe until midnight.' },
  { mood: 'urgent', name: 'At risk · after 8 pm', tone: 'urgent', when: 'After 8 pm, today still not counted.', chip: { count: 12, mood: 'urgent', dot: true }, header: { title: '12-day streak', status: '3 hours left to keep it', tone: 'urgent' }, note: 'Worried face with alert waves. Amber dot on the chip. The popover leads with the shortest task.' },
  { mood: 'shielded', name: 'Shield used', tone: 'shield', when: 'A shield covered yesterday’s missed day.', chip: { count: 12, mood: 'shielded' }, header: { title: '12-day streak', status: 'Yesterday covered by a shield', tone: 'shield' }, note: 'Calm, holding the blue shield. Never a warning tone. Shows for one day, then back to Alert or Safe.' },
  { mood: 'paused', name: 'Paused', tone: 'neutral', when: 'Exams or holidays pause the streak automatically.', chip: { count: 12, mood: 'paused' }, header: { title: '12-day streak · paused', status: 'Mid-terms 13–16 Oct', tone: 'neutral' }, note: 'Sleeping with z’s. The number holds; no reminders are sent.' },
  { mood: 'milestone', name: 'Milestone day', tone: 'milestone', when: 'The day the streak reaches 7, 14, 30, 60 or 100.', chip: { count: 14, mood: 'milestone' }, header: { title: '2-week streak', status: 'Second shield earned', tone: 'safe' }, note: 'Golden flame with sparkles and a double hop, once. Back to Safe the next time it’s shown.' },
  { mood: 'ember', name: 'Streak ended', tone: 'ember', when: 'A day was missed and no shield was left.', chip: { count: null, mood: 'ember' }, header: { title: 'Your 12-day streak ended', status: 'Learn 20 min today to relight it', tone: 'alert' }, note: 'Faded flame with smoke. Shown once, on the first visit after the break; no blame, just the next step.' },
  { mood: 'cold', name: 'Starting again', tone: 'neutral', when: 'No streak: new student, or after the Ember visit.', chip: { count: null, mood: 'cold' }, header: { title: 'Start a streak today', status: 'Your best is 21 days', tone: 'neutral' }, note: 'Grey, resting. No number on the chip. Never “you lost 12 days”.' },
];
