import { SpecForCode } from '../../shared/docs/SpecForCode';

export function AvatarSpec() {
  return (
    <SpecForCode
      sourceLabel="Avatar source"
      sourcePath="gateway/components/Avatar"
      code={`import { Avatar, AvatarGroup } from '@/components';

<Avatar name="Aarav Nair" userId="AARAV2026" />                   // initials on the person's tone
<Avatar name="Aarav Nair" userId="AARAV2026" src={url} size="lg" />
<Avatar name="Aarav Nair" userId="AARAV2026" decorative />        // name written beside it
<Avatar name="Aarav Nair" src={url} onClick={open} buttonLabel="Account menu" />
<AvatarGroup people={recipients} size="sm" />                     // 4, then +N`}
      props={[
  {
    "prop": "name",
    "type": "string",
    "notes": "Full name. Drives the initials and the accessible name. Leave out for an invited user with no name yet."
  },
  {
    "prop": "userId",
    "type": "string",
    "notes": "Picks the tone. Always pass it, so a person keeps their colour on every screen."
  },
  {
    "prop": "src",
    "type": "string",
    "notes": "Photo URL. The initials stay while it loads and if it fails."
  },
  {
    "prop": "size",
    "type": "xs | sm | md | lg | xl | 2xl",
    "notes": "24 · 32 · 40 · 56 · 80 · 120. Default md. Art from 40 up, the tone’s flat fill at 32 and below."
  },
  {
    "prop": "online",
    "type": "boolean",
    "notes": "Online dot. Only where it changes what the student does (Chat)."
  },
  {
    "prop": "decorative",
    "type": "boolean",
    "notes": "Name is written beside the avatar, so it is hidden from screen readers."
  },
  {
    "prop": "onClick, buttonLabel",
    "type": "function, string",
    "notes": "Makes the avatar a button, e.g. the account menu. buttonLabel defaults to the name."
  },
  {
    "prop": "AvatarGroup people",
    "type": "Pick<AvatarProps, name | userId | src>[]",
    "notes": "The people in the stack."
  },
  {
    "prop": "AvatarGroup size",
    "type": "'sm' | 'xs'",
    "notes": "32 (default) or 24."
  },
  {
    "prop": "AvatarGroup max",
    "type": "number",
    "notes": "Most avatars shown before “+N”. Up to four."
  }
]}
    />
  );
}
