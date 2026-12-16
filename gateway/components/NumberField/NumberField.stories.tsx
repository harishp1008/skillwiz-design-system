import type { Meta, StoryObj } from '@storybook/react-vite';
import { NumberField, type NumberFieldSize, type NumberFieldVariant } from './NumberField';
import { NumberFieldGuidelines } from './docs/NumberFieldGuidelines';

type PlaygroundArgs = {
  variant: NumberFieldVariant;
  size: NumberFieldSize;
  state: 'default' | 'hover' | 'focused' | 'at minimum' | 'at maximum' | 'error' | 'disabled' | 'read-only' | 'empty';
  label: string;
  helper: string;
  min: number;
  max: number;
  step: number;
  unit: string;
  prefix: string;
  allowEmpty: boolean;
  optional: boolean;
};

const meta = {
  title: 'Gateway/Components/Number field',
  parameters: { spec: { source: 'specs/gateway/number-field.pdf', version: '2026-12-16' } },
  component: NumberField,
} satisfies Meta<typeof NumberField>;
export default meta;
type Story = StoryObj<PlaygroundArgs>;

/** The full Number field page: anatomy, variants, sizes, states, behaviour, context, usage, accessibility, foundations and tokens. */
export const Guidelines: Story = {
  tags: ['guidelines'], // hides the addon panel (see .storybook/manager.ts)
  parameters: { layout: 'fullscreen' },
  render: () => <NumberFieldGuidelines />,
};

export const Playground: Story = {
  args: { variant: 'stepper', size: 'md', state: 'default', label: 'Marks', helper: '0 to 100 · steps of 1', min: 0, max: 100, step: 1, unit: 'min', prefix: 'Neg.', allowEmpty: true, optional: false },
  argTypes: {
    variant: { control: 'inline-radio', options: ['stepper', 'unit', 'prefix', 'chip'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    state: { control: 'select', options: ['default', 'hover', 'focused', 'at minimum', 'at maximum', 'error', 'disabled', 'read-only', 'empty'] },
    label: { control: 'text' },
    helper: { control: 'text', description: 'An error replaces it.' },
    min: { control: 'number' },
    max: { control: 'number' },
    step: { control: 'number' },
    unit: { control: 'text', description: 'Unit variant: the suffix. Chip: the singular word.' },
    prefix: { control: 'text', description: 'Prefix variant only.' },
    allowEmpty: { control: 'boolean' },
    optional: { control: 'boolean' },
  },
  render: ({ state, min, max, ...a }) => {
    const v = state === 'at minimum' ? min : state === 'at maximum' ? max : state === 'error' ? max + 20 : state === 'empty' ? null : Math.min(max, Math.max(min, 2));
    return (
      <div style={{ width: 280 }}>
        <NumberField
          key={`${state}-${a.variant}`}
          {...a}
          min={min}
          max={max}
          defaultValue={v}
          disabled={state === 'disabled'}
          readOnly={state === 'read-only'}
          error={state === 'error' ? `Use ${min} to ${max}` : undefined}
          forceState={state === 'hover' ? 'hover' : state === 'focused' ? 'focus' : undefined}
        />
      </div>
    );
  },
};
