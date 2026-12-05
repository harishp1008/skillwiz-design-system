import { useId } from 'react';
import { Icon } from '../../components/Icon';
import type { IconName } from '../../components/Icon';
import { toneFor } from '../../components/Avatar/tones';
import { toneArt } from '../../components/Avatar/tones';
import s from './AssessmentCard.module.css';

export type AssessmentType = 'practice' | 'exam';
export type AssessmentStatus = 'available' | 'attempted' | 'closed';

export interface AssessmentCardProps {
  /** Picks the cover tone (sum of character codes mod 8) so the same assessment looks the same everywhere. */
  id: string;
  /** Max two lines, then an ellipsis. The full title is the tooltip and the link's name. */
  title: string;
  /** First is the primary subject; the rest show as “+ N more”. */
  subjects: string[];
  /** Icon from the primary subject. Falls back to the book. */
  iconKey?: IconName;
  type?: AssessmentType;
  /** Exam only: dark tag with a shield. */
  proctored?: boolean;
  status?: AssessmentStatus;
  questions: number;
  minutes: number;
  /** ISO date, with a time when the start time matters (“2026-12-09T10:00”). Shows “Opens 9 Dec, 10:00”. */
  opensAt?: string | null;
  /** ISO date. Shows “Ended 28 Nov” on a closed card. */
  endedAt?: string | null;
  attempts?: { used: number; allowed: number };
  /** An admin upload replaces the tone art. 16:9. */
  coverImageUrl?: string | null;
  /** The whole card is one link to the assessment details. */
  href: string;
  /** Docs only: show the hover or focus look without a pointer. */
  forceState?: 'hover' | 'focus';
  className?: string;
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
function when(iso: string): string {
  const [date, time] = iso.split('T');
  const [, m, d] = date!.split('-').map(Number);
  return `${d} ${MONTHS[m! - 1]}${time ? `, ${time.slice(0, 5)}` : ''}`;
}
const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;

/** One assessment in the Assessments grid: cover, type, title, subject, size and one action. The whole card is one link. */
export function AssessmentCard({
  id,
  title,
  subjects,
  iconKey = 'book-open',
  type = 'practice',
  proctored = false,
  status = 'available',
  questions,
  minutes,
  opensAt,
  endedAt,
  attempts,
  coverImageUrl,
  href,
  forceState,
  className,
}: AssessmentCardProps) {
  const titleId = useId();
  const tone = toneFor(id);
  const allUsed = !!attempts && attempts.used >= attempts.allowed;
  const exam = type === 'exam' && proctored;

  let tag = type === 'exam' ? (proctored ? 'Exam · proctored' : 'Exam') : 'Practice';
  let tagKind: 'practice' | 'exam' | 'attempted' | 'muted' = exam ? 'exam' : 'practice';
  if (status === 'closed') { tag = 'Closed'; tagKind = 'muted'; }
  else if (status === 'attempted') { tag = 'Attempted'; tagKind = 'attempted'; }
  else if (allUsed) { tag = 'All attempts used'; tagKind = 'muted'; }
  else if (opensAt && !exam) { tag = 'Scheduled'; tagKind = 'muted'; }

  const result = status === 'closed' || status === 'attempted' || allUsed;
  const action = result ? 'View result' : 'View details';
  const primary = subjects[0] ?? '';
  const more = subjects.length - 1;

  return (
    <a className={[s.root, className].filter(Boolean).join(' ')} href={href} aria-labelledby={titleId} data-status={status} data-force={forceState}>
      <div className={s.cover} data-muted={status === 'closed' || undefined} aria-hidden="true">
        <img className={s.art} src={coverImageUrl || toneArt[tone]} alt="" loading="lazy" />
        {coverImageUrl ? null : (
          <span className={s.chip} data-tone={tone}>
            <Icon name={iconKey} size="lg" />
          </span>
        )}
        <span className={s.tag} data-kind={tagKind}>
          {exam && tagKind === 'exam' ? <Icon name="shield" size="sm" /> : null}
          {tagKind === 'attempted' ? <Icon name="check" size="sm" /> : null}
          {tag === 'Scheduled' ? <Icon name="calendar" size="sm" /> : null}
          {tag}
        </span>
      </div>
      <div className={s.body}>
        <h3 id={titleId} className={s.title} title={title}>{title}</h3>
        <p className={s.subject}>
          {primary}
          {more > 0 ? ` + ${more} more` : ''}
        </p>
        <ul className={s.meta}>
          <li className={s.row}>
            <span><Icon name="list-checks" size="sm" />{plural(questions, 'question')}</span>
            <span><Icon name="clock" size="sm" />{minutes} min</span>
          </li>
          {opensAt && status === 'available' ? <li className={s.row}><span><Icon name="calendar" size="sm" />Opens {when(opensAt)}</span></li> : null}
          {endedAt && status === 'closed' ? <li className={s.row}><span><Icon name="calendar" size="sm" />Ended {when(endedAt)}</span></li> : null}
          {attempts && attempts.used > 0 ? <li className={s.row}><span><Icon name="rotate-ccw" size="sm" />{attempts.used} of {attempts.allowed} used</span></li> : null}
        </ul>
      </div>
      <div className={s.footer}>
        <span className={s.action} data-ghost={status === 'closed' || undefined}>{action}</span>
      </div>
    </a>
  );
}

/** The loading card: the card's own size, so the grid does not jump when cards arrive. */
export function AssessmentCardSkeleton() {
  return (
    <div className={s.root} aria-hidden="true" data-skeleton>
      <div className={`${s.cover} ${s.sk}`} />
      <div className={s.body}>
        <div className={`${s.sk} ${s.skTitle}`} />
        <div className={`${s.sk} ${s.skLine}`} />
        <div className={`${s.sk} ${s.skMeta}`} />
      </div>
      <div className={s.footer}>
        <div className={`${s.sk} ${s.action}`} />
      </div>
    </div>
  );
}

export interface AssessmentGridProps {
  /** Names the list for screen readers, for example “Available to you, 24”. */
  label: string;
  /** Sets aria-busy while cards load. */
  loading?: boolean;
  children: React.ReactNode;
}

/** Fluid columns, minimum card width, cards in a row share a height. A list, one link per card. */
export function AssessmentGrid({ label, loading, children }: AssessmentGridProps) {
  return (
    <ul className={s.grid} aria-label={label} aria-busy={loading || undefined}>
      {Array.isArray(children) ? children.map((c, i) => <li key={i} className={s.cell}>{c}</li>) : <li className={s.cell}>{children}</li>}
    </ul>
  );
}
