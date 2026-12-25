import { createElement, useEffect, useId, useState, type ReactNode } from 'react';
import { Button } from '../../components/Button';
import { Disclosure } from '../../components/Disclosure';
import { Icon } from '../../components/Icon';
import { StreakButton } from '../../patterns/TopNavigation';
import s from './HeroCard.module.css';
import { WeekRow, type HeroDayState } from './WeekRow';

export type HeroCardStatus = 'notStarted' | 'inProgress' | 'complete' | 'loading' | 'error';

export interface HeroCardTask {
  minutes: number;
  done: boolean;
}

export interface HeroCardProps {
  /** Which state to show. The texts come from the props below. */
  status?: HeroCardStatus;
  /** The next task. */
  title: string;
  /** Why it was picked. */
  description?: string;
  /** The day’s total. Time left is worked out from the tasks. */
  totalMinutes: number;
  /** The main button. */
  primaryAction: { text: string; href?: string; onClick?: () => void };
  /** Count and seven day states, Monday first. Leave out to hide the chip and week. `onOpen` opens the Streak popover. */
  streak?: { count: number; days: HeroDayState[]; onOpen?: () => void };
  /** The PRS area. */
  score?: { value: number; target: number; change?: string };
  /** The path area. */
  path?: { name: string; percentComplete: number };
  /** Today’s tasks: one progress segment each. Leave out to hide the progress row. */
  tasks?: HeroCardTask[];
  /** The Mission list. */
  children?: ReactNode;
  /** The task list, open or closed. */
  isExpanded?: boolean;
  onToggle?: (isExpanded: boolean) => void;
  /** Match the page outline. */
  headingLevel?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  /** Adds data-testid. */
  testId?: string;
  className?: string;
}

/** The skeleton waits, so a fast load never flashes one. */
function useDelayed(active: boolean, ms: number) {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    if (!active) return;
    const timer = window.setTimeout(() => setShown(true), ms);
    return () => {
      window.clearTimeout(timer);
      setShown(false);
    };
  }, [active, ms]);
  return active && shown;
}

const Bone = ({ part }: { part: string }) => <span className={s.bone} data-part={part} />;

/** The first card on the student dashboard: what to do today, one button to start it, and how today moves the streak, score and path. */
export function HeroCard({
  status = 'notStarted', title, description, totalMinutes, primaryAction, streak, score, path, tasks, children, isExpanded, onToggle, headingLevel = 'h2', testId, className,
}: HeroCardProps) {
  const titleId = useId();
  const loading = status === 'loading';
  const failed = status === 'error';
  const skeleton = useDelayed(loading, 300);
  const today = failed ? 'Today' : status === 'complete' ? 'Today · all done' : `Today · ${totalMinutes} min`;

  const done = tasks?.filter((t) => t.done).length ?? 0;
  const left = tasks?.reduce((sum, t) => (t.done ? sum : sum + t.minutes), 0) ?? 0;
  const current = tasks?.findIndex((t) => !t.done) ?? -1;
  const pct = score && score.target > 0 ? Math.min(100, Math.round((score.value / score.target) * 100)) : 0;

  return (
    <section className={`${s.root} ${className ?? ''}`} aria-labelledby={loading ? undefined : titleId} aria-label={loading ? 'Today’s mission' : undefined} aria-busy={loading || undefined} data-testid={testId}>
      <div className={s.grid}>
        <div className={s.today}>
          {loading ? (
            skeleton ? (
              <div className={s.boneToday} aria-hidden="true">
                <Bone part="line" /><Bone part="chip" /><Bone part="title" /><Bone part="text" /><Bone part="text-short" /><Bone part="button" /><Bone part="week" />
              </div>
            ) : null
          ) : (
            <>
              <div className={s.head}>
                <p className={s.todayLine}>{today}</p>
                {streak ? (
                  <StreakButton streak={{ count: streak.count, mood: 'safe' }} ariaLabel={`${streak.count}-day streak`} onToggle={streak.onOpen} />
                ) : null}
              </div>
              {createElement(headingLevel, { id: titleId, className: s.title }, title)}
              {description ? <p className={s.description}>{description}</p> : null}
              <div className={s.actions}>
                <Button
                  variant="secondary"
                  size="lg"
                  className={s.button}
                  label={primaryAction.text}
                  href={primaryAction.href}
                  onClick={primaryAction.onClick}
                  icon={failed ? undefined : <Icon name="arrow-right" />}
                  iconPosition="trailing"
                />
                {streak && !failed ? <WeekRow days={streak.days} /> : null}
              </div>
            </>
          )}
        </div>

        {score || path || loading ? (
          <div className={s.progress}>
            {loading ? (
              skeleton ? (
                <div className={s.boneSide} aria-hidden="true">
                  <Bone part="label" /><Bone part="score" /><Bone part="bar" /><Bone part="label" /><Bone part="name" /><Bone part="meta" />
                </div>
              ) : null
            ) : (
              <>
                {score ? (
                  <div className={s.score}>
                    <p className={s.label}>PRS score</p>
                    <p className={s.figure}><b>{score.value}</b> / {score.target} target</p>
                    {score.change ? (
                      <p className={s.change}>{score.change.startsWith('-') ? null : <Icon name="arrow-up" size="sm" />}{score.change}</p>
                    ) : null}
                    <div className={s.bar} role="progressbar" aria-label="PRS score" aria-valuemin={0} aria-valuemax={score.target} aria-valuenow={score.value} aria-valuetext={`${score.value} of ${score.target}`}>
                      <i style={{ inlineSize: `${pct}%` }} />
                    </div>
                  </div>
                ) : null}
                {path ? (
                  <div className={s.path}>
                    <p className={s.label}>Your path</p>
                    <p className={s.pathName}>{path.name}</p>
                    <p className={s.pathMeta}>{path.percentComplete}% complete</p>
                  </div>
                ) : null}
              </>
            )}
          </div>
        ) : null}
      </div>

      {loading ? (
        <div className={s.mission}>{skeleton ? <Bone part="mission" /> : null}</div>
      ) : tasks && tasks.length > 0 && !failed ? (
        <div className={s.mission}>
          <div className={s.summary}>
            <div className={s.segments} role="progressbar" aria-label="Today’s tasks" aria-valuemin={0} aria-valuemax={tasks.length} aria-valuenow={done} aria-valuetext={`${done} of ${tasks.length} tasks done`}>
              {tasks.map((t, i) => <i key={i} data-state={t.done ? 'done' : i === current ? 'current' : undefined} />)}
            </div>
            <p className={s.count}><b>{done} of {tasks.length} done</b>{left > 0 ? ` · ${left} min left` : null}</p>
          </div>
          {children ? (
            <Disclosure className={s.disclosure} label={`Show all ${tasks.length}`} openLabel="Hide" open={isExpanded} onOpenChange={onToggle}>
              {children}
            </Disclosure>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}
