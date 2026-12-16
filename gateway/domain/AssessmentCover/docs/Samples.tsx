import { Button } from '../../../components/Button';
import { Icon } from '../../../components/Icon';
import { AssessmentCover, HeaderBanner, type CoverColor } from '../AssessmentCover';
import s from './Samples.module.css';

/* The card and the detail header from the PDF's overview, used on the page and in the Playground. */

export function SampleCard({ color = 'indigo', tag = 'Practice' }: { color?: CoverColor; tag?: string }) {
  return (
    <article className={s.card}>
      <AssessmentCover color={color} tag={tag} />
      <div className={s.cardBody}>
        <h3 className={s.cardTitle}>proctor_4</h3>
        <p className={s.cardSub}>Quantitative Aptitude</p>
        <p className={s.cardMeta}>
          <span><Icon name="list" size="sm" /> 15 questions</span>
          <span><Icon name="clock" size="sm" /> 10 min</span>
        </p>
        <Button variant="secondary" size="md" label="View details" />
      </div>
    </article>
  );
}

const stats = [
  { icon: 'clock', value: '10', label: 'Minutes' },
  { icon: 'list', value: '15', label: 'Questions' },
  { icon: 'trophy', value: '0', label: 'Top performers' },
] as const;

export function SampleBanner({ color = 'indigo', tag = 'Practice', joined }: { color?: CoverColor; tag?: string; joined?: boolean }) {
  return (
    <HeaderBanner color={color} joined={joined}>
      <div className={s.bannerGrid}>
        <div className={s.bannerText}>
          <p className={s.crumb}><span className={s.crumbOn}>Assessments</span> › Details</p>
          <div className={s.titleRow}>
            <h1 className={s.title}>proctor_4</h1>
            <span className={s.bTag}>{tag}</span>
          </div>
          <p className={s.author}>
            <span className={s.initials} style={{ color: `var(--gw-cover-${color}-ink)` }}>AS</span>
            <span><b>Admin Skillwiz</b> · Quantitative Aptitude · Published 3 days ago</span>
          </p>
          <ul className={s.stats}>
            {stats.map((x) => (
              <li key={x.label} className={s.stat}>
                <span className={s.statTile} style={{ color: `var(--gw-cover-${color}-ink)` }}><Icon name={x.icon} size="md" /></span>
                <span><b className={s.statNum}>{x.value}</b><span className={s.statLabel}>{x.label}</span></span>
              </li>
            ))}
          </ul>
        </div>
        <div className={s.action}>
          <Button variant="primary" size="lg" label="Enroll now" icon={<Icon name="arrow-right" size="md" />} iconPosition="trailing" />
        </div>
      </div>
    </HeaderBanner>
  );
}
