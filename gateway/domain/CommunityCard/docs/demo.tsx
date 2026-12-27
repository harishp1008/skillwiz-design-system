import type { ComponentProps } from 'react';
import { PostCard, type PostCardProps } from '../PostCard';
import { PostComposer } from '../PostComposer';

export const audience = { count: 40, name: 'Amazon SDE-1' };
export const starters = ['What I got stuck on', 'A resource that helped', 'Looking for a study partner'];
export const question = 'You just finished System Design. What clicked?';
export const draft = 'Caching finally made sense once I drew the read path. Write-through vs write-back is still fuzzy for me.';
export const notes = { type: 'document' as const, name: 'system-design-notes.pdf', size: 1_200_000 };
export const shortPost = 'Just completed the Node.js Backend assessment! The system roadmap correctly highlighted areas of concurrency and database scaling. Highly recommend practicing the mock quizzes.';
export const longPost = 'I spent two weeks on system design before it started to feel natural. What helped most was redrawing the same three systems from memory: a URL shortener, a chat app and a news feed. Each time I found one thing I had skipped, usually around caching or what happens when a queue backs up. The mock quizzes were useful for speed, but the drawing is what made the ideas stay. If you’re starting now, pick one system and draw it until you can do it without looking. Then add the parts that break. Give it a week before judging, because the first drawings always look thin.';

const ago = (days: number) => new Date(Date.now() - days * 86_400_000);
/* The IDs give the drawing’s art: violet for Divya, orange for Manish. */
export const divya = { name: 'Divya K', userId: 'a' };
export const manish = { name: 'Manish', role: 'Student', userId: 'c' };

export const Composer = (props: Partial<ComponentProps<typeof PostComposer>>) => (
  <PostComposer placeholder={question} starters={starters} audience={audience} author={divya} onSubmit={() => {}} {...props} />
);
export const Post = (props: Partial<PostCardProps>) => (
  <PostCard author={manish} createdAt={ago(10)} actions={[{ text: 'Edit' }]} {...props}>{props.children ?? shortPost}</PostCard>
);
export const own = { author: { ...divya, role: 'You' }, createdAt: new Date(), actions: [{ text: 'Edit' }, { text: 'Delete', isDestructive: true }] };
