import { useRef, useState } from 'react';
import { PostsEmpty, PostsError, PostSkeletons } from '../ListStates';
import { PostCard } from '../PostCard';
import { PostComposer, type PostComposerHandle, type PostDraft } from '../PostComposer';
import { audience, divya, manish, own, question, shortPost, starters } from './demo';
import s from './CommunityCardGuidelines.module.css';

export type CommunityView = 'posts' | 'loading' | 'empty' | 'error';

/** The section as on the dashboard, with posting and liking wired up. */
export function LiveCommunity({ view, onRetry }: { view: CommunityView; onRetry: () => void }) {
  const composer = useRef<PostComposerHandle>(null);
  const [sending, setSending] = useState(false);
  const [mine, setMine] = useState<(PostDraft & { id: number })[]>([]);
  const [liked, setLiked] = useState(false);

  const post = (draft: PostDraft) => {
    setSending(true);
    window.setTimeout(() => {
      setMine((list) => [{ ...draft, id: list.length }, ...list]);
      setSending(false);
    }, 800);
  };

  return (
    <section className={s.live} aria-labelledby="community-heading">
      <h2 id="community-heading">Student community</h2>
      <PostComposer ref={composer} placeholder={question} starters={starters} audience={audience} author={divya} isLoading={sending} onSubmit={post} />
      {view === 'loading' ? <PostSkeletons /> : null}
      {view === 'error' ? <PostsError onRetry={onRetry} /> : null}
      {view === 'empty' && mine.length === 0 ? <PostsEmpty audience={audience} onWrite={() => composer.current?.focus()} /> : null}
      {view === 'posts' || (view === 'empty' && mine.length > 0) ? (
        <ul>
          {mine.map((p) => (
            <li key={p.id}><PostCard {...own} attachment={p.attachment}>{p.text}</PostCard></li>
          ))}
          {view === 'posts' ? (
            <li>
              <PostCard author={manish} createdAt={new Date(Date.now() - 10 * 86_400_000)} likeCount={liked ? 13 : 12} commentCount={3} isLiked={liked} onLike={() => setLiked(!liked)} actions={[{ text: 'Edit' }]}>
                {shortPost}
              </PostCard>
            </li>
          ) : null}
        </ul>
      ) : null}
    </section>
  );
}
