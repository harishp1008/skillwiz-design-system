import { Icon } from '../../components/Icon';
import s from './HeroCard.module.css';

export type HeroDayState = 'done' | 'todayOpen' | 'todayDone' | 'upcoming' | 'missed' | 'paused';

const NAMES = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const SPOKEN: Record<HeroDayState, string> = {
  done: 'done', todayOpen: 'today, not done yet', todayDone: 'today, done', upcoming: 'coming up', missed: 'missed', paused: 'paused',
};

/** One ring. Decorative: the day is read from the text beside it. */
export function DayRing({ state }: { state: HeroDayState }) {
  return (
    <span className={s.ring} data-state={state} aria-hidden="true">
      {state === 'done' || state === 'todayDone' ? <Icon name="check" size="sm" /> : null}
      {state === 'missed' ? <Icon name="minus" size="sm" /> : null}
      {state === 'paused' ? <span className={s.pause} /> : null}
    </span>
  );
}

/** Monday to Sunday. The rings are never focusable. */
export function WeekRow({ days }: { days: HeroDayState[] }) {
  return (
    <ol className={s.week} aria-label="This week">
      {days.slice(0, NAMES.length).map((state, i) => {
        const today = state === 'todayOpen' || state === 'todayDone';
        return (
          <li key={NAMES[i]} className={s.day} data-state={state}>
            <span className={s.dayLabel} aria-hidden="true">{today ? 'Today' : NAMES[i]?.[0]}</span>
            <DayRing state={state} />
            <span className={s.srOnly}>{`${NAMES[i]}, ${SPOKEN[state]}`}</span>
          </li>
        );
      })}
    </ol>
  );
}
