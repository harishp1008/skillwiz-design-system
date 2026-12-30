import { useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { Avatar } from '../../components/Avatar';
import { Button } from '../../components/Button';
import { Disclosure } from '../../components/Disclosure';
import { Icon } from '../../components/Icon';
import { AttachmentRow, type Attachment } from './AttachmentRow';
import { fullDate, plainTime } from './format';
import s from './CommunityCard.module.css';

export interface PostAuthor {
  name: string;
  avatarUrl?: string;
  /** Becomes the tag: “Student”, or “You” on your own post. */
  role: string;
  /** Picks the avatar art, so a person keeps their colour everywhere. */
  userId?: string;
}
export interface PostAction {
  text: string;
  onClick?: () => void;
  isDestructive?: boolean;
}

export interface PostCardProps {
  author: PostAuthor;
  createdAt: Date;
  /** The text. */
  children: ReactNode;
  attachment?: Attachment;
  likeCount?: number;
  commentCount?: number;
  isLiked?: boolean;
  onLike?: () => void;
  onComment?: () => void;
  /** The More menu. Empty hides the button. Ask before deleting, with a Confirmation dialog. */
  actions?: PostAction[];
  /** Documentation only: draw the menu open. */
  forceMenuOpen?: boolean;
}

function MoreMenu({ name, actions, forceOpen }: { name: string; actions: PostAction[]; forceOpen?: boolean }) {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const shown = open || !!forceOpen;
  const items = () => Array.from(wrap.current?.querySelectorAll<HTMLButtonElement>('[role="menuitem"]') ?? []);
  const close = () => {
    setOpen(false);
    wrap.current?.querySelector<HTMLButtonElement>('[aria-haspopup]')?.focus();
  };

  useEffect(() => {
    if (!open) return;
    items()[0]?.focus();
    const outside = (e: PointerEvent) => { if (!wrap.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, [open]);

  const onKeyDown = (e: KeyboardEvent) => {
    if (!open) return;
    if (e.key === 'Escape') { e.preventDefault(); close(); return; }
    if (e.key === 'Tab') { setOpen(false); return; }
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault();
    const list = items();
    const i = list.indexOf(document.activeElement as HTMLButtonElement);
    list[(i + (e.key === 'ArrowDown' ? 1 : list.length - 1)) % list.length]?.focus();
  };

  return (
    <div ref={wrap} className={s.more} onKeyDown={onKeyDown}>
      <Button variant="tertiary" iconOnly menu expanded={shown} className={s.ghost} icon={<Icon name="ellipsis" />} ariaLabel={`More options for ${name}’s post`} onClick={() => setOpen(!open)} />
      {shown ? (
        <div className={s.menu} role="menu">
          {actions.map((a) => (
            <button key={a.text} type="button" role="menuitem" tabIndex={-1} className={s.menuItem} data-danger={a.isDestructive || undefined} onClick={() => { close(); a.onClick?.(); }}>
              {a.text}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

/** One post in the list. */
export function PostCard({ author, createdAt, children, attachment, likeCount = 0, commentCount = 0, isLiked = false, onLike, onComment, actions = [], forceMenuOpen }: PostCardProps) {
  const uid = useId();
  const body = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [cut, setCut] = useState(false);

  useLayoutEffect(() => {
    const el = body.current;
    if (!el || expanded) return;
    const measure = () => setCut(el.scrollHeight > el.clientHeight + 1);
    measure();
    const watch = new ResizeObserver(measure);
    watch.observe(el);
    return () => watch.disconnect();
  }, [children, expanded]);

  /* “Show more” leaves once used, so focus moves to the text it opened. */
  useEffect(() => { if (expanded) body.current?.focus(); }, [expanded]);

  const counted = (word: string, count: number) => (count > 0 ? `${word}, ${count}` : word);

  return (
    <article className={s.card} data-post="" aria-labelledby={`${uid}-name`}>
      <header className={s.head}>
        <Avatar name={author.name} userId={author.userId} src={author.avatarUrl} decorative />
        <div className={s.who}>
          <div className={s.nameRow}>
            <span id={`${uid}-name`} className={s.name}>{author.name}</span>
            <span className={s.tag}>{author.role}</span>
          </div>
          <time className={s.time} dateTime={createdAt.toISOString()} title={fullDate(createdAt)}>{plainTime(createdAt)}</time>
        </div>
        {actions.length > 0 ? <MoreMenu name={author.name} actions={actions} forceOpen={forceMenuOpen} /> : null}
      </header>
      <div ref={body} className={s.text} data-expanded={expanded || undefined} tabIndex={expanded ? -1 : undefined}>{children}</div>
      {cut && !expanded ? (
        <Disclosure className={s.showMore} label="Show more" openLabel="Show more" open={false} onOpenChange={() => setExpanded(true)}>{null}</Disclosure>
      ) : null}
      {attachment?.type === 'photo' ? (
        <a className={s.photo} href={attachment.url} target="_blank" rel="noreferrer" aria-label={`Open ${attachment.name}`}>
          {attachment.url ? <img src={attachment.url} alt="" /> : <Icon name="image" />}
        </a>
      ) : attachment ? (
        <AttachmentRow attachment={attachment} asLink />
      ) : null}
      <div className={s.actions}>
        <span id={`${uid}-like`} hidden>{counted('Like', likeCount)}</span>
        <span id={`${uid}-comment`} hidden>{counted('Comment', commentCount)}</span>
        <Button variant="tertiary" className={isLiked ? `${s.ghost} ${s.liked}` : s.ghost} label={likeCount > 0 ? String(likeCount) : 'Like'} icon={<Icon name="thumbs-up" />} aria-pressed={isLiked} aria-labelledby={`${uid}-like`} onClick={onLike} />
        <Button variant="tertiary" className={s.ghost} label={commentCount > 0 ? String(commentCount) : 'Comment'} icon={<Icon name="message-square" />} aria-labelledby={`${uid}-comment`} onClick={onComment} />
      </div>
    </article>
  );
}
