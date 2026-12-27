import { Icon } from '../../../components/Icon';
import { StatusPill } from '../../../components/StatusPill';
import type { HeroDayState } from '../WeekRow';
import type { HeroCardProps, HeroCardTask } from '../HeroCard';
import s from './HeroCardGuidelines.module.css';

/* Sample content for the docs. The real Mission list has its own spec (not written yet). */
export const tasks: (HeroCardTask & { name: string })[] = [
  { name: 'Study · System Design', minutes: 45, done: true },
  { name: 'Practice · System Design', minutes: 20, done: false },
  { name: 'Mock interview · Behaviour', minutes: 20, done: false },
  { name: 'DSA drill · Graphs', minutes: 20, done: false },
  { name: 'Review · AWS Bedrock notes', minutes: 15, done: false },
];
export const noneDone = tasks.map((t) => ({ ...t, done: false }));
export const allDone = tasks.map((t) => ({ ...t, done: true }));

export function MissionList({ items = tasks }: { items?: typeof tasks }) {
  const current = items.findIndex((t) => !t.done);
  return (
    <ul className={s.tasks}>
      {items.map((t, i) => (
        <li key={t.name}>
          <a href="#task" className={s.task} data-done={t.done || undefined} data-current={i === current || undefined} onClick={(e) => e.preventDefault()}>
            <span className={s.circle} aria-hidden="true">{t.done ? <Icon name="check" size="sm" /> : null}</span>
            <span className={s.taskName}>{t.name}</span>
            <span className={s.taskMin}>{t.minutes} min</span>
            {t.done ? <StatusPill tone="success" label="Done" size="md" /> : null}
          </a>
        </li>
      ))}
    </ul>
  );
}

const week = (today: HeroDayState): HeroDayState[] => ['done', 'done', 'done', today, 'upcoming', 'upcoming', 'upcoming'];
const base = {
  title: 'Practice System Design',
  description: 'Your coding is strong. System Design is the thinnest area in your plan.',
  totalMinutes: 120,
  primaryAction: { text: 'Continue' },
  streak: { count: 13, days: week('todayDone') },
  score: { value: 32, target: 75, change: '+8 this week' },
  path: { name: 'AWS Generative AI Developer Professional', percentComplete: 17 },
} satisfies Partial<HeroCardProps>;

export const scenes = {
  notStarted: { ...base, status: 'notStarted', title: 'Study System Design', primaryAction: { text: 'Start mission' }, streak: { count: 12, days: week('todayOpen') }, tasks: noneDone },
  inProgress: { ...base, status: 'inProgress', tasks },
  complete: { ...base, status: 'complete', title: 'Mission complete', description: 'Thirteen days in a row. One more and it’s two weeks.', primaryAction: { text: 'Preview tomorrow' }, score: { value: 39, target: 75, change: '+7 today' }, tasks: allDone },
  loading: { ...base, status: 'loading', tasks },
  error: { ...base, status: 'error', title: 'Couldn’t load today’s mission', description: 'Your streak and score are safe. Check your connection and try again.', primaryAction: { text: 'Try again' }, streak: { count: 12, days: week('todayOpen') }, tasks: noneDone },
} satisfies Record<string, HeroCardProps>;
