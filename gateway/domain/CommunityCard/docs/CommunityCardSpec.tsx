import { SpecForCode } from '../../../components/shared/docs/SpecForCode';

export function CommunityCardSpec() {
  return (
    <SpecForCode
      sourceLabel="Community card source"
      sourcePath="gateway/domain/CommunityCard"
      code={`import { PostCard, PostComposer } from '@/domain';

<PostComposer
  placeholder="You just finished System Design. What clicked?"
  starters={['What I got stuck on', 'A resource that helped', 'Looking for a study partner']}
  audience={{ count: 40, name: 'Amazon SDE-1' }}
  author={{ name: 'Divya K', userId: student.id }}
  isLoading={isSending}
  errorMessage={error}
  onSubmit={({ text, attachment }) => send(text, attachment)}
/>

<PostCard
  author={{ name: 'Manish', role: 'Student', userId: post.authorId }}
  createdAt={post.createdAt}
  likeCount={12}
  commentCount={3}
  isLiked
  onLike={toggleLike}
  onComment={openComments}
  actions={[{ text: 'Delete', isDestructive: true, onClick: confirmDelete }]}
>
  {post.text}
</PostCard>`}
      props={[
        { prop: 'PostComposer · author', type: '{ name, avatarUrl, userId }', notes: 'Required. The student writing, for the avatar.' },
        { prop: 'PostComposer · onAttachmentChange', type: '(attachment, file) => void', notes: 'A photo or document was picked or removed. Check its size before upload.' },
        { prop: 'PostComposer · onAddLink', type: '() => void', notes: 'Ask for the address, then pass the title and site back as attachment.' },
        { prop: 'PostComposer · ref', type: '{ focus() }', notes: 'For “Write a post” on the empty state.' },
        { prop: 'PostCard · author.userId', type: 'string', notes: 'Keeps the avatar art the same everywhere.' },
        { prop: 'PostSkeletons', type: '—', notes: 'Two skeleton posts, after 300ms.' },
        { prop: 'PostsEmpty', type: '{ audience, onWrite }', notes: 'No posts yet.' },
        { prop: 'PostsError', type: '{ onRetry }', notes: 'Only the list failed to load.' },
      ]}
    />
  );
}
