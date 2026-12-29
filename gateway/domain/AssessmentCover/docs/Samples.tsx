import { Avatar } from '../../../components/Avatar';
import { Breadcrumbs } from '../../../components/Breadcrumb';
import { Button } from '../../../components/Button';
import { Icon, type IconName } from '../../../components/Icon';
import { StatusPill, Tag } from '../../../components/StatusPill';
import { AssessmentCover, HeaderBanner, type CoverColor } from '../AssessmentCover';
import s from './Samples.module.css';

/* The card and the details header from the PDF, used on the page and in the Playground. */

export function SampleCard({ color = 'indigo', tag = 'Practice', icon = 'list-checks' }: { color?: CoverColor; tag?: string; icon?: IconName }) {
  return (
    <article className={s.card}>
      <AssessmentCover color={color} tag={tag || undefined} icon={icon} />
      <div className={s.cardBody}>
        <h3 className={s.cardTitle}>proctor_4</h3>
        <p className={s.cardSub}>Quantitative Aptitude</p>
        <p className={s.cardMeta}>
          <span><Icon name="list" size="sm" /> 15 questions</span>
          <span><Icon name="clock" size="sm" /> 10 min</span>
        </p>
        <Button variant="secondary" size="sm" label="View details" fullWidth />
      </div>
    </article>
  );
}

const facts = [
  { icon: 'clock', value: '10', label: 'Minutes' },
  { icon: 'list', value: '15', label: 'Questions' },
  { icon: 'trophy', value: '0', label: 'Top performers' },
] as const;

export interface SampleBannerProps {
  color?: CoverColor; icon?: IconName; tag?: string; joined?: boolean;
  title?: string; subject?: string; published?: boolean; count?: number;
}
export function SampleBanner({ color = 'indigo', icon = 'list-checks', tag = 'Practice', joined, title = 'proctor_4', subject = 'Quantitative Aptitude', published = true, count = 3 }: SampleBannerProps) {
  return (
    <HeaderBanner color={color} icon={icon} joined={joined} action={<Button variant="primary" size="md" label="Enroll now" />}>
      <Breadcrumbs forceView="trail">{[{ text: 'Assessments', href: '#' }, { text: title, isCurrent: true }]}</Breadcrumbs>
      <div className={s.titleRow}>
        <h1 className={s.title}>{title}</h1>
        {tag ? <Tag label={tag} icon={tag.startsWith('Exam') ? 'shield' : undefined} /> : null}
      </div>
      <div className={s.details}>
        <Avatar name="Admin Skillwiz" size="sm" decorative />
        <b>Admin Skillwiz</b><span className={s.part}><span aria-hidden="true">·</span>{subject}</span>
        {published ? <span className={s.part}><span aria-hidden="true">·</span>Published 3 days ago</span> : null}
      </div>
      <ul className={s.facts}>
        {facts.slice(0, count).map((x) => (
          <li key={x.label} className={s.fact}>
            <span className={s.factTile} style={{ color: `var(--gw-color-cover-${color}-ink)` }}><Icon name={x.icon} size="md" /></span>
            <span><b className={s.factNum}>{x.value}</b><span className={s.factLabel}>{x.label}</span></span>
          </li>
        ))}
      </ul>
    </HeaderBanner>
  );
}

export const Attempted = () => <StatusPill tone="success" label="Attempted" />;
export const InProgress = () => <StatusPill tone="progress" label="In progress" />;
