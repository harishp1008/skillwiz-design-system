import { SpecForCode } from '../../../components/shared/docs/SpecForCode';

export function HeroCardSpec() {
  return (
    <SpecForCode
      sourceLabel="Hero card source"
      sourcePath="gateway/domain/HeroCard"
      code={`import { HeroCard } from '@/domain';

<HeroCard
  status="inProgress"
  title="Practice System Design"
  description="Your coding is strong. System Design is the thinnest area in your plan."
  totalMinutes={120}
  primaryAction={{ text: 'Continue', href: '/tasks/practice' }}
  streak={{ count: 13, days: ['done', 'done', 'done', 'todayDone', 'upcoming', 'upcoming', 'upcoming'], onOpen: openStreak }}
  score={{ value: 32, target: 75, change: '+8 this week' }}
  path={{ name: 'AWS Generative AI Developer Professional', percentComplete: 17 }}
  tasks={[{ minutes: 45, done: true }, { minutes: 20, done: false }]}
  isExpanded={open}
  onToggle={setOpen}
>
  <MissionList />
</HeroCard>`}
      props={[
        { prop: 'status', type: "'notStarted' | 'inProgress' | 'complete' | 'loading' | 'error'", notes: 'Default notStarted. The skeleton shows after 300ms.' },
        { prop: 'title · description', type: 'string', notes: 'Title is required. Each takes up to two lines.' },
        { prop: 'totalMinutes', type: 'number', notes: 'Required. The day’s total, shown in the Today line.' },
        { prop: 'primaryAction', type: '{ text, href, onClick }', notes: 'Required. The arrow is dropped in the error state.' },
        { prop: 'streak', type: '{ count, days, onOpen }', notes: 'days: seven states, Monday first: done, todayOpen, todayDone, upcoming, missed, paused. onOpen opens the Streak popover.' },
        { prop: 'score', type: '{ value, target, change }', notes: 'change is the written text, such as “+8 this week”.' },
        { prop: 'path', type: '{ name, percentComplete }', notes: 'The path area.' },
        { prop: 'tasks', type: '{ minutes, done }[]', notes: 'One segment per task. Tasks done and time left are worked out from it.' },
        { prop: 'children', type: 'ReactNode', notes: 'The Mission list, inside the card.' },
        { prop: 'isExpanded · onToggle', type: 'boolean · (isExpanded) => void', notes: 'Default closed. Remember the choice for the day in the app.' },
        { prop: 'headingLevel · testId', type: "'h1' … 'h6' · string", notes: 'Default h2.' },
      ]}
    />
  );
}
