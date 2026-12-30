import { createContext, useContext, useEffect, useId, useState, type ReactNode } from 'react';
import { Badge, type BadgeTone } from '../../components/Badge';
import { Button } from '../../components/Button';
import { Icon } from '../../components/Icon';
import s from './LiveStudentCard.module.css';

export type LiveStudentCamera = 'webcam' | 'thirdEye' | 'screen';
export type LiveStudentAttention = 'normal' | 'next' | 'quiet';

export interface LiveStudentAlert {
  reason: string;
  /** Shown from 2 up: “×9”. */
  count?: number;
  camera: LiveStudentCamera;
}

/** A live stream, or anything that draws one. */
export type LiveStudentFeeds = Partial<Record<LiveStudentCamera, MediaStream | ReactNode>>;

export interface LiveStudentCardProps {
  /** Shown in the header. The name also labels the card and its buttons. */
  name: string;
  studentId: string;
  /** 0 to 100. High from 70, medium 40 to 69, low below 40. Red border above 90. */
  risk: number;
  /** Leave out when there is no alert. */
  alert?: LiveStudentAlert;
  feeds: LiveStudentFeeds;
  /** Greys the badges and the camera tag. */
  seen?: boolean;
  /** Blue Watching badge. */
  watching?: boolean;
  /** Starts the timer and makes Talk primary. */
  handRaisedAt?: Date | number | null;
  /** Turns Talk green with a running time. */
  talkingSince?: Date | number | null;
  /** Set by the wall in calm mode. */
  attention?: LiveStudentAttention;
  /** Each one also marks the student as seen. */
  onMessage?: () => void;
  onTalk?: () => void;
  onOpenDetail?: () => void;
}

/** Freezes the running timers, for documentation samples only. */
export const LiveClockContext = createContext<number | null>(null);

const CAMERAS: [LiveStudentCamera, string][] = [
  ['webcam', 'Webcam'],
  ['thirdEye', 'Third eye'],
  ['screen', 'Screen'],
];

const levelOf = (risk: number) => (risk >= 70 ? 'high' : risk >= 40 ? 'medium' : 'low');

const triangle = (
  <svg viewBox="0 0 12 12" fill="currentColor" aria-hidden="true" focusable="false">
    <path d="M6 1.5 11.2 10.5H.8z" />
  </svg>
);
const diamond = (
  <svg viewBox="0 0 12 12" fill="currentColor" aria-hidden="true" focusable="false">
    <path d="M6 .8 11.2 6 6 11.2.8 6z" />
  </svg>
);

function useNow(running: boolean) {
  const frozen = useContext(LiveClockContext);
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!running || frozen !== null) return undefined;
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [running, frozen]);
  return frozen ?? now;
}

const elapsed = (since: Date | number, now: number) => {
  const total = Math.max(0, Math.floor((now - Number(since)) / 1000));
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
};

function Feed({ feed }: { feed: MediaStream | ReactNode }) {
  if (typeof MediaStream !== 'undefined' && feed instanceof MediaStream) {
    return (
      <video
        autoPlay
        muted
        playsInline
        ref={(el) => {
          if (el && el.srcObject !== feed) el.srcObject = feed;
        }}
      />
    );
  }
  return <>{feed as ReactNode}</>;
}

export function LiveStudentCard({
  name,
  studentId,
  risk,
  alert,
  feeds,
  seen = false,
  watching = false,
  handRaisedAt = null,
  talkingSince = null,
  attention = 'normal',
  onMessage,
  onTalk,
  onOpenDetail,
}: LiveStudentCardProps) {
  const [acted, setActed] = useState(false);
  /* Talk or Message lowers the hand; remember which raise was answered. */
  const [answered, setAnswered] = useState<number | null>(null);
  const isSeen = seen || acted;
  const hand = handRaisedAt !== null && Number(handRaisedAt) !== answered ? handRaisedAt : null;
  const now = useNow(hand !== null || talkingSince !== null);
  const nameId = useId();

  const level = levelOf(risk);
  const low = level === 'low';
  const tone: BadgeTone = isSeen ? 'neutral' : level === 'high' ? 'danger' : 'warning';
  const icon = level === 'high' ? triangle : diamond;
  const reason = alert && !low ? `${alert.reason}${alert.count && alert.count > 1 ? ` ×${alert.count}` : ''}` : null;

  const [announcement, setAnnouncement] = useState('');
  useEffect(() => {
    setAnnouncement(hand !== null ? `${name} raised a hand` : '');
  }, [hand !== null, name]);

  const act = (run: (() => void) | undefined, lowersHand: boolean) => () => {
    setActed(true);
    if (lowersHand && handRaisedAt !== null) setAnswered(Number(handRaisedAt));
    run?.();
  };

  return (
    <section
      className={s.card}
      aria-label={`${name}, risk ${risk}`}
      data-level={level}
      data-critical={risk > 90 || undefined}
      data-hand={hand !== null || undefined}
    >
      <header className={s.header}>
        <span id={nameId} className={s.name} title={name}>{name}</span>
        <span className={s.id}>{studentId}</span>
        {!low ? <Badge tone={tone} icon={icon}>{`RISK ${risk}`}</Badge> : null}
        {reason ? (
          <span className={s.reason} title={reason}>
            <Badge tone={attention === 'quiet' ? 'neutral' : tone} maxLength={Infinity} className={s.cut}>{reason}</Badge>
          </span>
        ) : null}
        {hand !== null ? (
          <Badge tone="info" emphasis="solid" icon={<span className={s.wave}><Icon name="hand" size="sm" className={s.badgeIcon} /></span>} maxLength={Infinity}>
            {`Hand raised · ${elapsed(hand, now)}`}
          </Badge>
        ) : null}
        <span className={s.end}>
          {isSeen ? (
            <span className={s.seen}>
              <Icon name="check" size="sm" className={s.badgeIcon} />
              Seen just now
            </span>
          ) : null}
          {watching ? <Badge tone="info" icon={<Icon name="star" size="sm" className={`${s.badgeIcon} ${s.filled}`} />}>Watching</Badge> : null}
          {attention === 'next' && !isSeen ? <Badge tone="danger" emphasis="solid">Check next</Badge> : null}
        </span>
      </header>

      <div className={s.body}>
        <div className={s.cameras} data-part="cameras">
          {CAMERAS.map(([key, label]) => {
            const marked = reason !== null && alert?.camera === key;
            const tag = marked ? (isSeen ? `Seen · ${reason}` : reason) : null;
            return (
              <div key={key} className={s.camera} data-part="camera" data-ring={marked ? (isSeen ? 'seen' : level) : undefined}>
                <div className={s.feed}>
                  <Feed feed={feeds[key]} />
                </div>
                <span className={s.label}>{label}</span>
                {tag ? (
                  <span className={s.tag} data-part="camera-tag" title={tag}>
                    <Badge
                      size="sm"
                      emphasis="solid"
                      tone={tone}
                      icon={isSeen ? undefined : icon}
                      maxLength={Infinity}
                      className={isSeen ? `${s.cut} ${s.tagSeen}` : s.cut}
                    >
                      {tag}
                    </Badge>
                  </span>
                ) : null}
              </div>
            );
          })}
        </div>

        <div className={s.actions} data-part="actions">
          <Button
            variant="secondary"
            size="sm"
            fullWidth
            className={s.action}
            label="Message"
            ariaLabel={`Message ${name}`}
            icon={<Icon name="message-square" size="sm" />}
            onClick={act(onMessage, true)}
          />
          <Button
            variant={hand !== null && talkingSince === null ? 'primary' : 'secondary'}
            size="sm"
            fullWidth
            className={talkingSince !== null ? `${s.action} ${s.talking}` : s.action}
            label={talkingSince !== null ? `Talking ${elapsed(talkingSince, now)}` : 'Talk'}
            ariaLabel={talkingSince !== null ? `Talking ${elapsed(talkingSince, now)} to ${name}` : `Talk to ${name}`}
            icon={<Icon name="phone" size="sm" />}
            onClick={act(onTalk, true)}
          />
          <Button
            variant="secondary"
            size="sm"
            fullWidth
            className={s.action}
            label="Open detail"
            ariaLabel={`Open detail for ${name}`}
            icon={<Icon name="external-link" size="sm" />}
            onClick={act(onOpenDetail, false)}
          />
        </div>
      </div>
      <span className={s.sr} role="status">{announcement}</span>
    </section>
  );
}
