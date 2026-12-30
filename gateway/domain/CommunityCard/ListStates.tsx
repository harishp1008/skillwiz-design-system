import { useEffect, useState } from 'react';
import { Button } from '../../components/Button';
import { Icon } from '../../components/Icon';
import { AlertBanner } from '../../patterns/AlertBanner';
import type { Audience } from './PostComposer';
import s from './CommunityCard.module.css';

const DELAY = 300;

/** Two skeleton posts, shown after a short wait. */
export function PostSkeletons({ count = 2 }: { count?: number }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setShow(true), DELAY);
    return () => window.clearTimeout(t);
  }, []);
  return (
    <div className={s.list} role="status" aria-label="Loading posts">
      {show
        ? Array.from({ length: count }, (_, i) => (
            <div key={i} className={s.card} aria-hidden="true">
              <div className={s.skHead}>
                <i className={s.skAvatar} />
                <span><i className={s.skBar} data-w="name" /><i className={s.skBar} data-w="time" /></span>
              </div>
              <i className={s.skBar} data-w="long" />
              <i className={s.skBar} data-w="mid" />
              <i className={s.skBar} data-w="short" />
            </div>
          ))
        : null}
    </div>
  );
}

/** Nothing posted yet, with one action. */
export function PostsEmpty({ audience, onWrite }: { audience: Audience; onWrite?: () => void }) {
  return (
    <div className={`${s.card} ${s.empty}`}>
      <span className={s.emptyTile} aria-hidden="true"><Icon name="message-square" /></span>
      <p className={s.emptyTitle}>No posts yet</p>
      <p className={s.emptyText}>Be the first to share something with the {audience.count} students on {audience.name}.</p>
      <Button variant="secondary" label="Write a post" onClick={onWrite} />
    </div>
  );
}

/** Only the list failed; “Try again” reloads the list. */
export function PostsError({ onRetry }: { onRetry?: () => void }) {
  return (
    <div className={s.card}>
      <AlertBanner appearance="error" title="Couldn’t load posts." role="alert" headingLevel="h3" actions={<Button size="sm" label="Try again" onClick={onRetry} />}>
        Check your connection.
      </AlertBanner>
    </div>
  );
}
