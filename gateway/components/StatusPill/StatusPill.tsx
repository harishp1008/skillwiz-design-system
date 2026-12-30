import { Icon, type IconName } from '../Icon';
import s from './StatusPill.module.css';

export type StatusTone = 'neutral' | 'brand' | 'live' | 'progress' | 'success' | 'danger' | 'ended';
export type StatusPillSize = 'sm' | 'md' | 'lg';

export interface StatusPillProps {
  /** One of seven. Pick it by what the student can do, not by how it looks. */
  tone: StatusTone;
  /** Free text, one to three words, sentence case. The only part the screen writes. */
  label: string;
  /** Small 20 (dense rows, table cells), medium 24 (default: cards, list rows), large 28 (page headers, legends). */
  size?: StatusPillSize;
  /** Off only inside tables, where the Table cell page draws the pill with its word alone. */
  indicator?: boolean;
  className?: string;
}

/** The indicator each tone owns: a shape that carries the meaning without colour. */
export const toneIndicator: Record<StatusTone, 'ring' | 'dot' | 'pulse' | IconName> = {
  neutral: 'ring',
  brand: 'dot',
  live: 'pulse',
  progress: 'clock',
  success: 'check',
  danger: 'circle-alert',
  ended: 'lock',
};

function Indicator({ tone }: { tone: StatusTone }) {
  const kind = toneIndicator[tone];
  if (kind === 'ring') return <i className={s.ring} aria-hidden="true" />;
  if (kind === 'dot') return <i className={s.dot} aria-hidden="true" />;
  if (kind === 'pulse') return <i className={s.pulse} aria-hidden="true"><i className={s.pulseDot} /></i>;
  return <span className={s.icon} aria-hidden="true"><Icon name={kind} size="sm" /></span>;
}

/** A status: seven tones, any label. A span, not a button: pills don’t do anything. */
export function StatusPill({ tone, label, size = 'md', indicator = true, className }: StatusPillProps) {
  return (
    <span className={`${s.pill} ${className ?? ''}`} data-tone={tone} data-size={size}>
      {indicator ? <Indicator tone={tone} /> : null}
      {label}
    </span>
  );
}

export interface TagProps {
  label: string;
  /** Only where a spec asks for one, like the shield on “Exam · proctored”. */
  icon?: IconName;
  className?: string;
}

/** Not a status: a type or category. A white tag, no indicator, never a tone. */
export function Tag({ label, icon, className }: TagProps) {
  return <span className={`${s.tag} ${className ?? ''}`}>{icon ? <span className={s.icon} aria-hidden="true"><Icon name={icon} size="sm" /></span> : null}{label}</span>;
}
