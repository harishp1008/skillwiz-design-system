import { forwardRef, useEffect, useId, useImperativeHandle, useLayoutEffect, useRef, useState, type ChangeEvent, type KeyboardEvent, type MouseEvent } from 'react';
import { Avatar } from '../../components/Avatar';
import { Button } from '../../components/Button';
import { FilterChip } from '../../components/FilterChips';
import { Icon } from '../../components/Icon';
import { TextField } from '../../components/TextField';
import { Textarea } from '../../components/Textarea';
import { AlertBanner } from '../../patterns/AlertBanner';
import { AttachmentRow, type Attachment, type AttachmentType } from './AttachmentRow';
import s from './CommunityCard.module.css';

export interface Audience {
  count: number;
  /** The goal they share, “Amazon SDE-1”. */
  name: string;
}
export interface PostDraft {
  text: string;
  attachment?: Attachment;
}
export interface PostComposerHandle {
  /** Puts the cursor in the composer (“Write a post”). */
  focus: () => void;
}

export interface PostComposerProps {
  /** The question. Changes with the last thing finished. */
  placeholder: string;
  /** Up to three. */
  starters?: string[];
  /** Who will see it. */
  audience: Audience;
  /** The student writing, for the avatar. */
  author: { name: string; avatarUrl?: string; userId?: string };
  value?: string;
  onChange?: (value: string) => void;
  /** One photo, document or link. */
  attachment?: Attachment;
  onAttachmentChange?: (attachment: Attachment | undefined, file?: File) => void;
  /** Link: ask for the address, then pass the title and site back as `attachment`. */
  onAddLink?: () => void;
  /** While it’s being sent. */
  isLoading?: boolean;
  /** Shows the error. The text and attachment stay, and Post sends it again. */
  errorMessage?: string;
  onSubmit: (post: PostDraft) => void;
  /** Documentation only: the open field with its focus ring. */
  forceState?: 'focus';
  /** Docs only: draws the composer as if this starter was just tapped. */
  forceUsedStarter?: string;
}

const NARROW = 480;

/** Writes a post: a Text field at rest that opens into a Textarea. */
export const PostComposer = forwardRef<PostComposerHandle, PostComposerProps>(function PostComposer(
  { placeholder, starters = [], audience, author, value, onChange, attachment, onAttachmentChange, onAddLink, isLoading = false, errorMessage, onSubmit, forceState, forceUsedStarter },
  handle,
) {
  const uid = useId();
  const audienceId = `${uid}-audience`;
  const root = useRef<HTMLDivElement>(null);
  const picker = useRef<HTMLInputElement>(null);
  const picking = useRef<AttachmentType>('photo');
  const wantsFocus = useRef(false);
  const [narrow, setNarrow] = useState(false);
  const [focused, setFocused] = useState(false);
  const [innerText, setInnerText] = useState('');
  const [innerFile, setInnerFile] = useState<Attachment | undefined>();
  const [used, setUsed] = useState<string | null>(forceUsedStarter ?? null);
  const [posted, setPosted] = useState('');
  const wasLoading = useRef(isLoading);

  const text = value ?? innerText;
  const file = attachment ?? innerFile;
  const open = narrow || focused || text !== '' || !!file || isLoading || !!errorMessage || forceState === 'focus';
  const starterOnly = used !== null && text.trim() === `${used}:`;
  const canPost = !!file || (text.trim() !== '' && !starterOnly);
  const showStarters = starters.length > 0 && !file && !isLoading && !errorMessage && (used === null || text === '');

  const setText = (next: string) => {
    if (value === undefined) setInnerText(next);
    if (next === '') setUsed(null);
    onChange?.(next);
  };
  const setFile = (next: Attachment | undefined, raw?: File) => {
    setInnerFile(next);
    onAttachmentChange?.(next, raw);
  };

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const measure = () => setNarrow(el.offsetWidth < NARROW);
    measure();
    const watch = new ResizeObserver(measure);
    watch.observe(el);
    return () => watch.disconnect();
  }, []);

  /* The field swaps from a Text field to a Textarea, so focus follows it, with the cursor at the end. */
  useLayoutEffect(() => {
    if (!wantsFocus.current) return;
    const el = root.current?.querySelector<HTMLTextAreaElement>('textarea');
    if (!el) return;
    wantsFocus.current = false;
    el.focus();
    el.setSelectionRange(el.value.length, el.value.length);
  });

  /* Sent: the box empties and “Posted” is announced. */
  useEffect(() => {
    if (wasLoading.current && !isLoading && !errorMessage) {
      setText('');
      setInnerFile(undefined);
      setPosted('Posted');
    }
    wasLoading.current = isLoading;
  }, [isLoading, errorMessage]);

  useImperativeHandle(handle, () => ({
    focus: () => {
      const el = root.current?.querySelector<HTMLElement>('textarea, input[type="text"]');
      el?.focus();
    },
  }));

  const submit = () => {
    if (!canPost || isLoading) return;
    setPosted('');
    onSubmit({ text, attachment: file });
  };
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      submit();
    }
  };
  const useStarter = (starter: string) => {
    setText(`${text.trim() ? `${text.replace(/\s+$/, '')}\n` : ''}${starter}: `);
    setUsed(starter);
    wantsFocus.current = true;
    setFocused(true);
  };
  const pick = (type: AttachmentType) => {
    const input = picker.current;
    if (!input) return;
    picking.current = type;
    input.accept = type === 'photo' ? 'image/*' : '';
    input.click();
  };
  const onPicked = (e: ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.files?.[0];
    if (raw) setFile({ type: picking.current, name: raw.name, size: raw.size, url: URL.createObjectURL(raw) }, raw);
    e.target.value = '';
  };
  /* Keeps the cursor in the field, so an empty composer doesn’t close under the pointer. */
  const keepFocus = (e: MouseEvent) => e.preventDefault();

  const attach: [string, 'image' | 'file' | 'link', () => void][] = [
    ['Photo', 'image', () => pick('photo')],
    ['Document', 'file', () => pick('document')],
    ['Link', 'link', () => onAddLink?.()],
  ];
  const audienceLine = (
    <p id={audienceId} className={s.audience}>
      <Icon name="users" size="sm" />
      <span>{narrow ? '' : 'Visible to '}{audience.count} students on {audience.name}</span>
    </p>
  );

  return (
    <div
      ref={root}
      className={s.card}
      data-composer=""
      data-narrow={narrow || undefined}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false); }}
      onKeyDown={onKeyDown}
    >
      <div className={s.write}>
        <Avatar name={author.name} userId={author.userId} src={author.avatarUrl} />
        <div className={s.field}>
          {open ? (
            <Textarea
              label="Write a post"
              hideLabel
              placeholder={placeholder}
              value={text}
              readOnly={isLoading}
              forceState={forceState}
              onFocus={() => setFocused(true)}
              onChange={(e) => setText(e.target.value)}
            />
          ) : (
            <TextField
              label="Write a post"
              className={s.rest}
              placeholder={placeholder}
              value=""
              onChange={(e) => setText(e.target.value)}
              onFocus={() => { wantsFocus.current = true; setFocused(true); }}
            />
          )}
        </div>
      </div>
      {file ? (
        <div className={s.indent}>
          <AttachmentRow attachment={file} onRemove={isLoading ? undefined : () => setFile(undefined)} />
        </div>
      ) : null}
      {errorMessage ? (
        <div className={s.indent}>
          <AlertBanner appearance="error" title="Couldn’t post." role="alert" headingLevel="h3">{errorMessage}</AlertBanner>
        </div>
      ) : null}
      {showStarters ? (
        <div className={s.starters} role="group" aria-label="Starters" onMouseDown={keepFocus}>
          {starters.slice(0, 3).map((starter) => <FilterChip key={starter} label={starter} onClick={() => useStarter(starter)} />)}
        </div>
      ) : null}
      {narrow ? audienceLine : null}
      <div className={s.foot} onMouseDown={keepFocus}>
        <div className={s.actions}>
          {attach.map(([label, icon, onClick]) =>
            narrow ? (
              <Button key={label} variant="tertiary" iconOnly className={s.ghost} icon={<Icon name={icon} />} ariaLabel={label} disabled={isLoading} onClick={onClick} />
            ) : (
              <Button key={label} variant="tertiary" className={s.ghost} label={label} icon={<Icon name={icon} />} disabled={isLoading} onClick={onClick} />
            ),
          )}
        </div>
        <div className={s.send}>
          {narrow ? null : audienceLine}
          <Button variant="primary" className={s.submit} label={isLoading ? 'Posting…' : 'Post'} loading={isLoading} disabled={!canPost} aria-describedby={audienceId} onClick={submit} />
        </div>
      </div>
      <input ref={picker} type="file" hidden onChange={onPicked} />
      <span className={s.srOnly} role="status">{posted}</span>
    </div>
  );
});
