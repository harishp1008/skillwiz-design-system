import { Button } from '../../components/Button';
import { Icon } from '../../components/Icon';
import { fileSize } from './format';
import s from './CommunityCard.module.css';

export type AttachmentType = 'photo' | 'document' | 'link';
export interface Attachment {
  type: AttachmentType;
  /** The file name, or the linked page’s title. */
  name: string;
  /** Bytes. Links have none. */
  size?: number;
  url?: string;
}

const glyph = { photo: 'image', document: 'file', link: 'link' } as const;
const extOf = (name: string) => (name.includes('.') ? name.split('.').pop()!.toUpperCase() : 'File');
const siteOf = (url?: string) => (url ? url.replace(/^[a-z]+:\/\//i, '').split('/')[0] : '');

/** One row: an icon tile, the name, and either type and size or the site. */
export function AttachmentRow({ attachment, onRemove, asLink }: { attachment: Attachment; onRemove?: () => void; asLink?: boolean }) {
  const { type, name, size, url } = attachment;
  const meta = type === 'link' ? siteOf(url) : [extOf(name), size === undefined ? '' : fileSize(size)].filter(Boolean).join(' · ');
  const body = (
    <>
      <span className={s.tile} aria-hidden="true">
        {type === 'photo' && url ? <img src={url} alt="" /> : <Icon name={glyph[type]} size="sm" />}
      </span>
      <span className={s.fileText}>
        <span className={s.fileName}>{name}</span>
        <span className={s.fileMeta}>{meta}</span>
      </span>
    </>
  );
  if (asLink) {
    return <a className={s.fileRow} href={url} target="_blank" rel="noreferrer">{body}</a>;
  }
  return (
    <div className={s.fileRow}>
      {body}
      {onRemove ? <Button variant="tertiary" iconOnly className={s.ghost} icon={<Icon name="x" />} ariaLabel={`Remove ${name}`} onClick={onRemove} /> : null}
    </div>
  );
}
