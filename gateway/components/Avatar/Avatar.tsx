import { useState, type CSSProperties } from 'react';
import { Icon } from '../Icon';
import { initialsOf } from './initials';
import { toneArt, toneFor, type AvatarTone } from './tones';
import s from './Avatar.module.css';

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';

export interface AvatarProps {
  /** The person’s full name. Drives the initials and the accessible name. Leave out for an invited user with no name yet. */
  name?: string;
  /** Picks the tone (sum of character codes mod 8), so a person keeps their colour on every screen. Never pick by name or at random. */
  userId?: string;
  /** Photo URL. Replaces art and initials once it loads; the initials stay while it loads and if it fails. */
  src?: string;
  /** 24, 32, 40 (default), 56, 80 or 120. Art from 40 up, the tone’s flat fill at 32 and below. */
  size?: AvatarSize;
  /** Online dot. Only where it changes what the student does (Chat). No idle or offline dots in Gateway. */
  online?: boolean;
  /** Set when the name is written beside the avatar: the avatar is then hidden from screen readers so the name isn’t read twice. */
  decorative?: boolean;
  /** Makes the avatar a button, e.g. the account menu. */
  onClick?: () => void;
  /** Accessible name of the button. Defaults to the person’s name. */
  buttonLabel?: string;
  /** Documentation only: force one tone. Real screens pass `userId`. */
  tone?: AvatarTone;
  /** Documentation only: draw the “don’t” examples (art at 24, three letters). */
  demo?: { art?: boolean; initials?: string };
  className?: string;
  style?: CSSProperties;
}

/** A circle that stands for a person: their photo, otherwise their initials on one of eight paper-cut backgrounds. */
export function Avatar({ name, userId, src, size = 'md', online, decorative, onClick, buttonLabel, tone, demo, className, style }: AvatarProps) {
  /* Keyed by the URL, so a new photo starts again and a cached image that loads before mount is not reset. */
  const [loadedSrc, setLoadedSrc] = useState<string | undefined>();
  const [failedSrc, setFailedSrc] = useState<string | undefined>();
  const loaded = Boolean(src) && loadedSrc === src;
  const failed = Boolean(src) && failedSrc === src;

  const initials = demo?.initials ?? initialsOf(name);
  const t = tone ?? toneFor(userId);
  const hasName = initials !== '';
  const showArt = hasName && (demo?.art ?? (size !== 'xs' && size !== 'sm'));
  const showPhoto = Boolean(src) && !failed;
  const full = [name?.trim() || 'No name set', online ? 'online' : undefined].filter(Boolean).join(', ');

  const body = (
    <>
      <span className={s.circle} data-tone={hasName ? t : undefined}>
        {showArt ? <img className={s.art} src={toneArt[t]} alt="" draggable={false} /> : null}
        {hasName ? <span className={s.initials} aria-hidden="true">{initials}</span> : <Icon name="user" className={s.userIcon} />}
        {showPhoto ? (
          <img
            className={s.photo}
            data-loaded={loaded || undefined}
            ref={(el) => { if (el?.complete && el.naturalWidth > 0 && loadedSrc !== src) setLoadedSrc(src); }}
            src={src}
            alt=""
            draggable={false}
            onLoad={() => setLoadedSrc(src)}
            onError={() => setFailedSrc(src)}
          />
        ) : null}
        {showPhoto && loaded ? <span className={s.outline} aria-hidden="true" /> : null}
      </span>
      {online ? <span className={s.dot} aria-hidden="true" /> : null}
    </>
  );

  const common = { className: `${s.avatar} ${className ?? ''}`, 'data-size': size, style } as const;
  if (onClick) {
    return <button type="button" {...common} onClick={onClick} aria-label={buttonLabel ?? full}>{body}</button>;
  }
  return decorative ? (
    <span {...common} aria-hidden="true">{body}</span>
  ) : (
    <span {...common} role="img" aria-label={full}>{body}</span>
  );
}
