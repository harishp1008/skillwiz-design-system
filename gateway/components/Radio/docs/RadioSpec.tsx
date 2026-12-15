import { SpecForCode } from '../../shared/docs/SpecForCode';

export function RadioSpec() {
  return (
    <SpecForCode
      sourceLabel="Radio source"
      sourcePath="gateway/components/Radio"
      code={`import { Radio, RadioGroup } from '@/components';

<RadioGroup legend="Test mode" name="mode" value={mode} onValueChange={setMode}>
  <Radio value="timed" label="Timed test" />
  <Radio value="practice" label="Practice" description="No timer, answers shown after each question." />
</RadioGroup>
<RadioGroup legend="Plan" error="Choose a plan">
  <Radio variant="card" value="a" label="Weekly" description="3 sessions" />
</RadioGroup>`}
      props={[
  {
    "prop": "label",
    "type": "ReactNode",
    "notes": "What this option is. Always give it; the whole label is the target."
  },
  {
    "prop": "value",
    "type": "string",
    "notes": "The option’s value inside a group."
  },
  {
    "prop": "description",
    "type": "ReactNode",
    "notes": "Helper under the label, for the option it explains."
  },
  {
    "prop": "variant",
    "type": "'plain' | 'card'",
    "notes": "Card for options that need a second line. Never mix cards and plain radios in one group."
  },
  {
    "prop": "density",
    "type": "'default' | 'touch'",
    "notes": "Row padding for the context. The ring is always the same size. Touch: student screens."
  },
  {
    "prop": "RadioGroup legend",
    "type": "ReactNode",
    "notes": "The question, read with every option. Always visible."
  },
  {
    "prop": "RadioGroup name, value, defaultValue, onValueChange",
    "type": "string, string, string, (value) => void",
    "notes": "Shared by every option; makes them one group for the keyboard."
  },
  {
    "prop": "RadioGroup layout",
    "type": "'stack' | 'inline'",
    "notes": "Stack (default) or a row. Rows only for two or three one- or two-word options."
  },
  {
    "prop": "RadioGroup helper, error, disabled",
    "type": "ReactNode, string, boolean",
    "notes": "Helper under the options. One message under the group saying what to do; every ring turns red."
  }
]}
    />
  );
}
