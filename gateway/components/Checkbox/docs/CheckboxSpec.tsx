import { SpecForCode } from '../../shared/docs/SpecForCode';

export function CheckboxSpec() {
  return (
    <SpecForCode
      sourceLabel="Checkbox source"
      sourcePath="gateway/components/Checkbox"
      code={`import { Checkbox, CheckboxGroup } from '@/components';

<Checkbox label="Show explanations to students" checked={on} onChange={setOn} />
<Checkbox label="Select all" indeterminate onChange={toggleAll} />
<Checkbox aria-label="Select Aarav Nair" density="dense" onChange={pick} />      // table row
<CheckboxGroup legend="Question types" error="Pick at least one">
  <Checkbox label="MCQ" />
  <Checkbox label="Coding" />
</CheckboxGroup>`}
      props={[
  {
    "prop": "label",
    "type": "ReactNode",
    "notes": "Says what is true when it is checked. Leave out only when aria-label names the box (table rows)."
  },
  {
    "prop": "description",
    "type": "ReactNode",
    "notes": "Helper text under the label, for what happens on Save."
  },
  {
    "prop": "checked, defaultChecked",
    "type": "boolean",
    "notes": "Native input state."
  },
  {
    "prop": "onChange",
    "type": "(checked, event) => void",
    "notes": "Called with the new checked value."
  },
  {
    "prop": "indeterminate",
    "type": "boolean",
    "notes": "Only some children are on. Only on a parent that controls other checkboxes."
  },
  {
    "prop": "error",
    "type": "string",
    "notes": "What to do, in words. Shown under the label with an icon and linked with aria-describedby."
  },
  {
    "prop": "density",
    "type": "'default' | 'dense' | 'touch'",
    "notes": "Row padding for the context. The box is always the same size. Dense: table cell. Touch: student screens."
  },
  {
    "prop": "disabled",
    "type": "boolean",
    "notes": "Native disabled."
  },
  {
    "prop": "CheckboxGroup legend",
    "type": "ReactNode",
    "notes": "The group’s name for screen readers and the visible heading."
  },
  {
    "prop": "CheckboxGroup layout",
    "type": "'stack' | 'inline'",
    "notes": "Stack (default) or a row. Rows only for two or three one- or two-word labels."
  },
  {
    "prop": "CheckboxGroup helper, error",
    "type": "ReactNode, string",
    "notes": "Helper text under the options; one message for the whole group."
  }
]}
    />
  );
}
