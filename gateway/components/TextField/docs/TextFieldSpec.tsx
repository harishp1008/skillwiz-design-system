import { SpecForCode } from '../../shared/docs/SpecForCode';

export function TextFieldSpec() {
  return (
    <SpecForCode
      sourceLabel="Text field source"
      sourcePath="gateway/components/TextField"
      code={`import { TextField } from '@/components';

<TextField label="Assessment name" placeholder="e.g. Number Series · Practice 1" helper="Students see this name" maxLength={60} />
<TextField label="College email" type="email" autoComplete="email" leadingIcon="mail" error="Enter your full college email, like priya@lpu.in" />
<TextField label="Password" trailing="reveal" />
<TextField label="Pass mark" suffix="%" inputMode="numeric" />
<TextField label="Marks" size="sm" prefix="Marks" optional />`}
      props={[
  {
    "prop": "label",
    "type": "string",
    "notes": "Always visible above the field; never only a placeholder."
  },
  {
    "prop": "size",
    "type": "'sm' | 'md' | 'lg'",
    "notes": "36 · 44 · 52. Default md. Never mix sizes in one form. Use lg under 768 so iOS doesn’t zoom."
  },
  {
    "prop": "helper",
    "type": "string",
    "notes": "Help under the container. Put the format here, not in the placeholder. An error replaces it."
  },
  {
    "prop": "error",
    "type": "string",
    "notes": "What to do, in the field’s words. Red border, icon and message. Sets aria-invalid and links the message with aria-describedby."
  },
  {
    "prop": "leadingIcon",
    "type": "IconName",
    "notes": "Optional icon on the left that says what kind of value goes in (mail, user). Not decoration."
  },
  {
    "prop": "trailing",
    "type": "'clear' | 'reveal' | 'none'",
    "notes": "Clear shows once there is text. Reveal shows and hides a password. Each is a 28 button. One trailing element at a time. Default none."
  },
  {
    "prop": "prefix",
    "type": "string",
    "notes": "A fixed label joined to the left of the field: “Marks”."
  },
  {
    "prop": "suffix",
    "type": "string",
    "notes": "A fixed unit on the right of the value: “min”, “%”. Units go here, not in the value."
  },
  {
    "prop": "maxLength",
    "type": "number",
    "notes": "Shows a counter right of the helper, and turns it red when over."
  },
  {
    "prop": "optional",
    "type": "boolean",
    "notes": "Adds “(optional)” to the label. Mark the optional ones, not the required ones."
  },
  {
    "prop": "disabled",
    "type": "boolean",
    "notes": "Slate 100 fill, leaves the tab order, not submitted. Say why in the helper."
  },
  {
    "prop": "readOnly",
    "type": "boolean",
    "notes": "Slate 50 fill with a lock. Stays focusable, selectable and copyable."
  },
  {
    "prop": "value, defaultValue, onChange, placeholder, type, inputMode, autoComplete",
    "type": "native input props",
    "notes": "Passed to the real input. Use the right type, inputmode and autocomplete."
  }
]}
    />
  );
}
