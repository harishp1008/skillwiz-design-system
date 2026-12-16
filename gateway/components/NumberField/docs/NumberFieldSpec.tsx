import { SpecForCode } from '../../shared/docs/SpecForCode';

export function NumberFieldSpec() {
  return (
    <SpecForCode
      sourceLabel="Number field source"
      sourcePath="gateway/components/NumberField"
      code={`import { NumberField } from '@/components';

<NumberField label="Marks" min={0} max={100} step={1} helper="0 to 100 · steps of 1" defaultValue={2} onChange={setMarks} />
<NumberField variant="unit" label="Duration" unit="min" min={1} max={300} step={5} defaultValue={25} />
<NumberField variant="prefix" label="Negative marks" prefix="Neg." min={0} step={0.25} defaultValue={0.25} />
<NumberField variant="chip" label="Marks for option A" unit="mark" min={-10} max={10} defaultValue={1} />`}
      props={[
        { prop: 'label', type: 'string', notes: 'Always visible above the field. With a unit it becomes part of the accessible name (“Duration, min”).' },
        { prop: 'variant', type: "'stepper' | 'unit' | 'prefix' | 'chip'", notes: 'Stepper for small whole numbers, unit for values with a unit, prefix for paired fields, chip for dense rows. Default stepper.' },
        { prop: 'size', type: "'sm' | 'md' | 'lg'", notes: 'Heights 36, 44 and 52, as Text field. Large on every screen under 768 px. Default md.' },
        { prop: 'value / defaultValue', type: 'number | null', notes: 'Null or empty means not set, not zero. Zero must be typed.' },
        { prop: 'onChange', type: '(value: number | null) => void', notes: 'Called with the typed number as it is, even outside the range. It is flagged on blur, never clamped.' },
        { prop: 'min / max', type: 'number', notes: 'The range. The buttons stop at the limits and get aria-disabled; typing past them shows the error.' },
        { prop: 'step', type: 'number', notes: 'What the buttons and ↑ ↓ move by (Shift ↑ ↓ by ten steps). Default 1.' },
        { prop: 'unit', type: 'string', notes: 'Suffix in the unit variant (min, %, sec, MB). In the chip variant, the singular word (mark).' },
        { prop: 'prefix', type: 'string', notes: 'Short label inside the left edge in the prefix variant (Neg.).' },
        { prop: 'allowEmpty', type: 'boolean', notes: 'Default true. Set false for required fields: an empty value shows an error on blur.' },
        { prop: 'helper / error', type: 'string', notes: 'Helper holds the range and step. An error replaces it, with an icon.' },
        { prop: 'optional', type: 'boolean', notes: 'Adds “(optional)” to the label.' },
        { prop: 'disabled / readOnly', type: 'boolean', notes: 'Disabled greys the fill and buttons; the helper says why. Read-only removes the buttons and keeps the value copyable.' },
        { prop: 'forceState', type: "'hover' | 'focus' | 'edit'", notes: 'Documentation only: draws hover, focus or the chip’s edit mode without input.' },
      ]}
    />
  );
}
