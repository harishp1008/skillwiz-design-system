import { useId, type CSSProperties, type ReactNode } from 'react';
import { Icon, type IconName } from '../../components/Icon';
import s from './AssessmentCover.module.css';

export type CoverColor = 'violet' | 'indigo' | 'blue' | 'teal' | 'green' | 'yellow' | 'orange' | 'pink';
export const coverColors: CoverColor[] = ['violet', 'indigo', 'blue', 'teal', 'green', 'yellow', 'orange', 'pink'];

/* The shapes of the illustration, drawn once and used by the card cover and the header banner. */
const LEAF_BACK = 'M0,0 H161 C165,40 150,70 118,88 C90,104 50,114 0,120 Z';
const LEAF_FRONT = 'M0,0 H127 C130,30 110,55 80,68 C55,78 25,90 0,98 Z';
const CURL = 'M0,98 C28,90 55,80 81,66 C70,80 40,108 0,120 Z';
const HILL = 'M0,40 C24,10 59,2 89,2 C129,2 154,18 169,40 Z';
const BLOB = 'M3,91 C5,49 32,14 105,10 V91 Z';
const EDGE = 'M0,91 C3,44 32,5 105,0 V91 Z';
const SPARKLE = 'M19,0 C21,11 27,17 38,19 C27,21 21,27 19,38 C17,27 11,21 0,19 C11,17 17,11 19,0 Z';

function Leaves() {
  return (
    <>
      <path d={LEAF_BACK} className={s.accent} style={{ opacity: 'var(--gw-cover-leaf-back-opacity)' }} />
      <path d={LEAF_FRONT} className={s.accent} style={{ opacity: 'var(--gw-cover-leaf-front-opacity)' }} />
      <path d={CURL} className={s.hillFill} style={{ opacity: 'var(--gw-cover-curl-opacity)' }} />
    </>
  );
}
function Hill({ id }: { id: string }) {
  return (
    <>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" className={s.hillStop} style={{ stopOpacity: 'var(--gw-cover-hill-opacity-top)' }} />
          <stop offset="1" className={s.hillStop} style={{ stopOpacity: 'var(--gw-cover-hill-opacity-bottom)' }} />
        </linearGradient>
      </defs>
      <path d={HILL} fill={`url(#${id})`} />
    </>
  );
}
function Blob() {
  return (
    <>
      <path d={EDGE} className={s.accent} style={{ opacity: 'var(--gw-cover-edge-opacity)' }} />
      <path d={BLOB} className={s.accent} />
    </>
  );
}

function CoverSvg({ children, box, style, className }: { children: ReactNode; box: [number, number]; style?: CSSProperties; className: string | undefined }) {
  return (
    <svg className={className} style={style} viewBox={`0 0 ${box[0]} ${box[1]}`} aria-hidden="true" focusable="false">
      {children}
    </svg>
  );
}

/** The paper grain: noise over the base, blended as overlay. */
function Grain({ id }: { id: string }) {
  return (
    <>
      <filter id={id} x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter={`url(#${id})`} className={s.grain} />
    </>
  );
}

export interface AssessmentCoverProps {
  /** One colour per subject, kept on the card, the banner and any related chip. */
  color: CoverColor;
  /** The subject icon inside the white tile. */
  icon?: IconName;
  /** The type tag at the top-left, such as “Practice”. */
  tag?: string;
  className?: string;
}

/** The card cover: the illustration at 16:9 with the subject icon tile centred and the type tag at the top-left. */
export function AssessmentCover({ color, icon = 'list-checks', tag, className }: AssessmentCoverProps) {
  const uid = useId().replace(/:/g, '');
  return (
    <div className={`${s.cover} ${s[color] ?? ''} ${className ?? ''}`} data-color={color}>
      <svg className={s.coverArt} viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id={`${uid}-base`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" className={s.stopStart} />
            <stop offset="0.5" className={s.stopMid} />
            <stop offset="1" className={s.stopEnd} />
          </linearGradient>
        </defs>
        <rect width="320" height="180" fill={`url(#${uid}-base)`} />
        <Leaves />
        <g transform="translate(46 140)"><Hill id={`${uid}-hill`} /></g>
        <g transform="translate(215 89)"><Blob /></g>
        <g transform="translate(248 30.5)"><path d={SPARKLE} className={s.accent} /></g>
        <circle cx="36" cy="149.5" r="7" className={s.accent} />
        <circle cx="299" cy="80" r="3.2" className={s.accent} style={{ opacity: 'var(--gw-cover-dot-small-opacity)' }} />
        <Grain id={`${uid}-grain`} />
      </svg>
      {tag ? <span className={s.tag}>{tag}</span> : null}
      <span className={s.tile}><Icon name={icon} size="lg" /></span>
    </div>
  );
}

export interface HeaderBannerProps {
  color: CoverColor;
  /** The subject icon inside the white tile, top-left of the content. */
  icon?: IconName;
  /** Round the bottom corners too. Leave off when a card is joined underneath. */
  joined?: boolean;
  /** Breadcrumb, title, tags, author, stats and the action. Text stays out of the right 360px; only a button may sit over the blob. */
  children: ReactNode;
  className?: string;
}

/** The header banner that opens the assessment detail page in the colour of the card. */
export function HeaderBanner({ color, icon = 'list-checks', joined, children, className }: HeaderBannerProps) {
  const uid = useId().replace(/:/g, '');
  return (
    <div className={`${s.banner} ${s[color] ?? ''} ${joined ? s.joined : ''} ${className ?? ''}`} data-color={color}>
      <CoverSvg box={[161, 120]} className={s.bLeaf}><Leaves /></CoverSvg>
      <CoverSvg box={[170, 40]} className={s.bHill}><Hill id={`${uid}-hill`} /></CoverSvg>
      <CoverSvg box={[105, 91]} className={s.bBlob}><Blob /></CoverSvg>
      <CoverSvg box={[38, 38]} className={s.bSparkle}><path d={SPARKLE} className={s.accent} /></CoverSvg>
      <CoverSvg box={[14, 14]} className={s.bDot}><circle cx="7" cy="7" r="7" className={s.accent} /></CoverSvg>
      <CoverSvg box={[6, 6]} className={s.bDotSmall}><circle cx="3" cy="3" r="3" className={s.accent} style={{ opacity: 'var(--gw-cover-dot-small-opacity)' }} /></CoverSvg>
      <svg className={s.bGrain} aria-hidden="true" focusable="false"><Grain id={`${uid}-grain`} /></svg>
      <div className={s.bRow}>
        <span className={`${s.tile} ${s.bTile}`}><Icon name={icon} size="lg" /></span>
        <div className={s.bBody}>{children}</div>
      </div>
    </div>
  );
}
