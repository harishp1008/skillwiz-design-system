import { useId, type ReactNode } from 'react';
import { Badge } from '../../components/Badge';
import { Icon } from '../../components/Icon';
import { riskDiamond, riskTriangle } from '../../components/shared/riskIcons';
import s from './FeedTile.module.css';

export type FeedTileCamera = 'webcam' | 'thirdEye' | 'screen';
export type FeedTileSize = 'sm' | 'md' | 'lg' | 'full';
export type FeedTileStatus = 'live' | 'noSignal' | 'notJoined' | 'ended';

export interface FeedTileAlert {
  reason: string;
  /** Shown from 2 up: “×9”. */
  count?: number;
  level: 'high' | 'medium';
}

export interface FeedTileProps {
  /** Sets the name and how the video fits. */
  camera: FeedTileCamera;
  /** A live stream, or anything that draws one. Null shows the dark frame. */
  stream?: MediaStream | ReactNode | null;
  /** Sets corners, label size and spacing. */
  size?: FeedTileSize;
  alert?: FeedTileAlert;
  /** Anything but live shows words, not video. */
  status?: FeedTileStatus;
  /** Greys the alert tag. */
  seen?: boolean;
  /** Blue border and “Viewing”. */
  current?: boolean;
  /** Makes the tile a button and shows the expand icon. */
  onOpen?: () => void;
}

const NAME: Record<FeedTileCamera, string> = { webcam: 'Webcam', thirdEye: 'Third eye', screen: 'Screen' };
const WORDS = { noSignal: 'No signal', notJoined: 'Not joined yet', ended: 'Ended' } as const;

function Video({ stream }: { stream: MediaStream | ReactNode }) {
  if (typeof MediaStream !== 'undefined' && stream instanceof MediaStream) {
    return (
      <video
        autoPlay
        muted
        playsInline
        ref={(el) => {
          if (el && el.srcObject !== stream) el.srcObject = stream;
        }}
      />
    );
  }
  return <>{stream as ReactNode}</>;
}

/** One camera from one student: which camera it is, and what that camera saw. */
export function FeedTile({ camera, stream = null, size = 'sm', alert, status = 'live', seen = false, current = false, onOpen }: FeedTileProps) {
  const describeId = useId();
  const name = NAME[camera];
  const live = status === 'live';
  /* Never say LIVE without a running stream; wall cards and the drawer leave it out. */
  const label = live && stream !== null && size !== 'sm' ? `LIVE · ${name}` : name;
  const words = status === 'live' ? null : WORDS[status];
  const reason = live && alert ? `${alert.reason}${alert.count && alert.count > 1 ? ` ×${alert.count}` : ''}` : null;
  const tag = reason !== null ? (seen ? `Seen · ${reason}` : reason) : null;
  /* The side list (md) swaps the big camera; the larger tiles open full view. */
  const swaps = size === 'md';
  const ring = size === 'sm' && reason !== null && !seen ? alert?.level : undefined;

  const body = (
    <>
      {live ? (
        <span className={s.video} data-fit={camera === 'screen' ? 'contain' : 'cover'}>
          <Video stream={stream} />
        </span>
      ) : null}
      <span className={s.edge} aria-hidden="true" />
      <span className={s.label}>{label}</span>
      {words ? <span className={s.words}>{words}</span> : null}
      {tag !== null && alert ? (
        <span className={s.tag} data-part="tag" id={describeId} title={tag}>
          <Badge
            size={size === 'full' ? 'md' : 'sm'}
            emphasis="solid"
            tone={seen ? 'neutral' : alert.level === 'high' ? 'danger' : 'warning'}
            icon={seen ? undefined : alert.level === 'high' ? riskTriangle : riskDiamond}
            maxLength={Infinity}
            className={seen ? `${s.cut} ${s.tagSeen}` : s.cut}
          >
            {tag}
          </Badge>
        </span>
      ) : null}
      {current ? (
        <span className={s.viewing}>
          <Badge size="sm" tone="info" emphasis="solid">Viewing</Badge>
        </span>
      ) : null}
      {onOpen && !swaps && size !== 'sm' && !current ? (
        <span className={s.expand} aria-hidden="true">
          <Icon name="maximize-2" size="sm" className={s.expandIcon} />
        </span>
      ) : null}
    </>
  );

  const shared = {
    className: s.tile,
    'data-part': 'tile',
    'data-size': size,
    'data-empty': live ? undefined : true,
    'data-ring': ring,
    'data-current': current || undefined,
  };

  if (!onOpen) {
    return (
      <div {...shared} role="group" aria-label={words ? `${name}, ${words}` : name}>
        {body}
      </div>
    );
  }
  return (
    <button
      {...shared}
      type="button"
      onClick={onOpen}
      aria-label={swaps ? `Show ${name} big` : `Open ${name} in full view`}
      aria-describedby={tag !== null ? describeId : undefined}
      aria-pressed={swaps ? current : undefined}
    >
      {body}
    </button>
  );
}
