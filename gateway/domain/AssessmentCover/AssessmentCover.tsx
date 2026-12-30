import { useState, type ReactNode } from 'react';
import { Icon, type IconName } from '../../components/Icon';
import { Tag } from '../../components/StatusPill';
import { bannerArt, coverArt, type CoverColor } from './art';
import s from './AssessmentCover.module.css';

export { coverColors, type CoverColor } from './art';

const background = (url: string) => ({ backgroundImage: `url("${url}")` });

export interface AssessmentCoverProps {
  /** The admin’s image. When it’s set, color and icon aren’t used. */
  imageUrl?: string;
  /** The admin’s choice, or the system’s. Saved with the test. */
  color: CoverColor;
  /** From the subject. */
  icon?: IconName;
  /** “Practice” or “Exam · proctored”. */
  tag?: string;
  /** A Status pill, after the tag. */
  status?: ReactNode;
  /** grid: 148 high. ongoing: 280 wide, as tall as its card, no tag or pill. */
  size?: 'grid' | 'ongoing';
  className?: string;
}

/** The card cover. An uploaded image that fails to load falls back to the test’s colour. Corners come from the card. */
export function AssessmentCover({ imageUrl, color, icon = 'list-checks', tag, status, size = 'grid', className }: AssessmentCoverProps) {
  const [failed, setFailed] = useState<string>();
  const image = imageUrl && failed !== imageUrl ? imageUrl : undefined;
  return (
    <div className={`${s.cover} ${s[color] ?? ''} ${className ?? ''}`} data-color={color} data-size={size} style={image ? undefined : background(coverArt[color])}>
      {image ? <img className={s.image} src={image} alt="" onError={() => setFailed(image)} /> : <span className={s.tile} aria-hidden="true"><Icon name={icon} size="lg" /></span>}
      {size === 'grid' && (tag || status) ? (
        <span className={s.marks}>
          {tag ? <Tag label={tag} icon={tag.startsWith('Exam') ? 'shield' : undefined} /> : null}
          {status}
        </span>
      ) : null}
    </div>
  );
}

export interface HeaderBannerProps {
  /** The same as the card’s, also when the card shows an uploaded image. */
  color: CoverColor;
  icon?: IconName;
  /** One primary button. */
  action?: ReactNode;
  /** Rounds only the top corners when a card sits below. */
  joined?: boolean;
  /** Breadcrumb, title, details and facts. */
  children: ReactNode;
  className?: string;
}

/** The header banner that opens the assessment details page in the colour of the card. */
export function HeaderBanner({ color, icon = 'list-checks', action, joined = false, children, className }: HeaderBannerProps) {
  return (
    <div className={`${s.bannerFrame} ${className ?? ''}`}>
      <div className={`${s.banner} ${s[color] ?? ''}`} data-color={color} data-joined={joined || undefined}>
        <span className={s.art} style={background(bannerArt[color])} aria-hidden="true" />
        <div className={s.row}>
          <span className={`${s.tile} ${s.bannerTile}`} aria-hidden="true"><Icon name={icon} size="lg" /></span>
          <div className={s.body}>{children}</div>
          {action ? <div className={s.action} data-action="">{action}</div> : null}
        </div>
      </div>
    </div>
  );
}
