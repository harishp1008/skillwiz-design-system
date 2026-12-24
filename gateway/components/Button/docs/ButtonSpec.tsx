import { SpecForCode } from '../../shared/docs/SpecForCode';

export function ButtonSpec() {
  return (
    <SpecForCode
      sourceLabel="Button source"
      sourcePath="gateway/components/Button"
      code={`import { Button } from '@/components';

<Button variant="primary" label="Start test" />
<Button variant="primary" label="Open live board" icon={<Icon name="arrow-right" />} iconPosition="trailing" />
<Button variant="secondary" size="sm" label="Download results" loading={busy} />
<Button iconOnly icon={<Icon name="x" />} ariaLabel="Close" variant="tertiary" />
<Button variant="link" label="View results" href="/results" />`}
      props={[
  {
    "prop": "label",
    "type": "string",
    "notes": "A plain verb, sentence case: one word where possible, two at most. No counts or destinations. Not used with iconOnly."
  },
  {
    "prop": "variant",
    "type": "'primary' | 'secondary' | 'tertiary' | 'destructive' | 'link'",
    "notes": "Choose by importance, not looks. Start with secondary; primary is the one action that moves the user forward. Default secondary."
  },
  {
    "prop": "size",
    "type": "'sm' | 'md' | 'lg'",
    "notes": "Medium is the default. Change size for the context, never for emphasis."
  },
  {
    "prop": "icon, iconPosition, trailingIcon",
    "type": "ReactNode, 'leading' | 'trailing'",
    "notes": "A decorative icon. Leading names the object; trailing says what happens next. trailingIcon adds a second icon for a button that has both."
  },
  {
    "prop": "iconOnly, ariaLabel",
    "type": "true, string",
    "notes": "Icon-only needs a well-known icon, an accessible name and a matching tooltip."
  },
  {
    "prop": "loading",
    "type": "boolean",
    "notes": "Swaps the leading icon for a spinner, sets aria-busy and blocks clicks. The width does not change."
  },
  {
    "prop": "disabledReason, disabled",
    "type": "string | null, boolean",
    "notes": "Why the action is unavailable. Sets aria-disabled (never the disabled attribute), a tooltip and a description. Prefer disabledReason."
  },
  {
    "prop": "fullWidth",
    "type": "boolean",
    "notes": "Only in narrow panels, on mobile and in single-action forms."
  },
  {
    "prop": "menu, expanded",
    "type": "boolean",
    "notes": "Menu button: sets aria-haspopup=\"menu\". Pair with a trailing chevron-down. expanded flips the chevron while open."
  },
  {
    "prop": "onClick",
    "type": "(event) => void",
    "notes": "Click handler."
  },
  {
    "prop": "type",
    "type": "'button' | 'submit' | 'reset'",
    "notes": "Button type."
  },
  {
    "prop": "href, target, rel",
    "type": "string",
    "notes": "Link renders an anchor. Actions render a button."
  }
]}
    />
  );
}
