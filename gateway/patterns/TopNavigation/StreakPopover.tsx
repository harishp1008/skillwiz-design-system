import { useId } from 'react';
import { Icon } from '../../components/Icon';
import type { StreakMood } from './assets';
import { StreakMascot } from './Mascot';
import s from './StreakPopover.module.css';

export type StatusTone = 'alert' | 'safe' | 'urgent' | 'shield' | 'neutral';

export interface StreakDay {
  /** Day of the month. */
  date: number;
  /** Days of the neighbouring months show muted. */
  outside?: boolean;
  /** Full day: a task counted. Kept: a shield kept the streak, but the day is not full. */
  state?: 'full' | 'kept';
  today?: boolean;
}

export interface StreakStat {
  label: string;
  value: string;
  /** The Shields tile uses the info wash. */
  tone?: 'shield';
}

export interface StreakPopoverProps {
  mood: StreakMood;
  /** “12-day streak”. */
  title: string;
  /** The status line under the title. */
  status: string;
  statusTone: StatusTone;
  /** The single shortest task that would count today. Hidden once today counts. */
  task?: { title: string; meta: string };
  /** Shown in place of the task while the streak is paused. */
  rest?: string;
  /** “October 2026”. */
  monthLabel: string;
  /** The month name used in each day's accessible name: “October”. */
  monthName: string;
  /** Rows of seven, Monday first. */
  weeks: StreakDay[][];
  legend: string;
  stats: StreakStat[];
  mark: { label: string; daysToGo: string; value: number; max: number; note: string };
  /** The pause notice, when exams or holidays fall this month. */
  notice?: string;
  linkLabel?: string;
  onStart?: () => void;
  onClose?: () => void;
  onPrevMonth?: () => void;
  onNextMonth?: () => void;
  className?: string;
}

const WEEKDAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

const dayName = (d: StreakDay, month: string) => {
  const status = d.state === 'full' ? 'full day' : d.state === 'kept' ? 'kept with a shield' : '';
  return [`${d.date} ${d.outside ? '' : month}`.trim(), d.today ? 'today' : '', status].filter(Boolean).join(', ');
};

/** The rich card that opens from the streak badge: today's status, the shortest task, the month, the student's records and progress to the next mark. */
export function StreakPopover({ mood, title, status, statusTone, task, rest, monthLabel, monthName, weeks, legend, stats, mark, notice, linkLabel = 'How streaks work', onStart, onClose, onPrevMonth, onNextMonth, className }: StreakPopoverProps) {
  const headId = useId();
  return (
    <div className={`${s.panel} ${className ?? ''}`} role="dialog" aria-labelledby={headId}>
      <header className={s.head}>
        <StreakMascot mood={mood} size="header" />
        <div className={s.headText}>
          <h2 className={s.title} id={headId} tabIndex={-1}>{title}</h2>
          <p className={s.status} data-tone={statusTone}>{status}</p>
        </div>
        <button type="button" className={s.close} aria-label="Close" onClick={onClose}><Icon name="x" className={s.closeIcon} /></button>
      </header>

      <div className={s.body}>
        {task ? (
          <section className={s.task}>
            <div className={s.taskText}>
              <p className={s.taskTitle}>{task.title}</p>
              <p className={s.taskMeta}>{task.meta}</p>
            </div>
            <button type="button" className={s.start} onClick={onStart}>Start</button>
          </section>
        ) : null}
        {rest ? <p className={s.rest}>{rest}</p> : null}

        <section>
          <div className={s.month}>
            <span className={s.monthLabel}>{monthLabel}</span>
            <span className={s.monthBtns}>
              <button type="button" className={s.monthBtn} aria-label="Previous month" onClick={onPrevMonth}><Icon name="chevron-left" className={s.monthIcon} /></button>
              <button type="button" className={s.monthBtn} aria-label="Next month" onClick={onNextMonth}><Icon name="chevron-right" className={s.monthIcon} /></button>
            </span>
          </div>
          <div role="grid" aria-label={monthLabel} className={s.grid}>
            <div role="row" className={s.weekRow}>
              {WEEKDAYS.map((w, i) => <span key={i} role="columnheader" className={s.weekday}>{w}</span>)}
            </div>
            {weeks.map((week, wi) => (
              <div key={wi} role="row" className={s.weekRow}>
                {week.map((d) => (
                  <span key={`${d.outside ? 'o' : 'c'}${d.date}`} role="gridcell" className={s.cell} aria-label={dayName(d, monthName)}>
                    <span className={s.day} data-state={d.state} data-today={d.today || undefined} data-outside={d.outside || undefined}>{d.date}</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
          <p className={s.legend}>{legend}</p>
        </section>

        <section className={s.stats}>
          {stats.map((st) => (
            <div key={st.label} className={s.stat} data-tone={st.tone}>
              <span className={s.statLabel}>{st.label}</span>
              <span className={s.statValue}>{st.value}</span>
            </div>
          ))}
        </section>

        <section>
          <div className={s.markRow}>
            <span className={s.markLabel}>{mark.label}</span>
            <span className={s.markDays}>{mark.daysToGo}</span>
          </div>
          <div className={s.bar} role="progressbar" aria-label={mark.label} aria-valuenow={mark.value} aria-valuemin={0} aria-valuemax={mark.max}>
            <span className={s.barFill} style={{ width: `${(mark.value / mark.max) * 100}%` }} />
          </div>
          <p className={s.markNote}>{mark.note}</p>
        </section>
      </div>

      <footer className={s.foot}>
        {notice ? (
          <p className={s.notice}><Icon name="calendar" className={s.noticeIcon} /><span>{notice}</span></p>
        ) : null}
        <a className={s.link} href="#how-streaks-work">{linkLabel}</a>
      </footer>
    </div>
  );
}
