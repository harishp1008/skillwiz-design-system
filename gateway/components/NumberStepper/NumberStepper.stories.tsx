import type { Meta, StoryObj } from '@storybook/react-vite';
import { NumberStepper, type NumberStepperSize } from './NumberStepper';
import { NumberStepperGuidelines } from './docs/NumberStepperGuidelines';

type PlaygroundArgs = {
  size: NumberStepperSize;
  state: 'default' | 'hover' | 'focus' | 'error' | 'disabled';
  unit: string;
  min: number;
  max: number;
  step: number;
};

const meta = {
  title: 'Gateway/Components/Number stepper',
  parameters: { spec: { source: 'specs/gateway/number-stepper.pdf', version: '2026-12-08' } },
  component: NumberStepper,
} satisfies Meta<typeof NumberStepper>;
export default meta;
type Story = StoryObj<PlaygroundArgs>;

/** The full Number stepper page: anatomy, variants, states, sizes, stepper or text input, behaviour, usage, accessibility, screens to align and tokens. */
export const Guidelines: Story = {
  tags: ['guidelines'], // hides the addon panel (see .storybook/manager.ts)
  parameters: { layout: 'fullscreen' },
  render: () => <NumberStepperGuidelines />,
};

/** One stepper with a control for every size and state. Type a number, use − / +, hold a button, or use the arrow keys. */
export const Playground: Story = {
  args: { size: 'md', state: 'default', unit: 'min', min: 1, max: 120, step: 5 },
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    state: { control: 'inline-radio', options: ['default', 'hover', 'focus', 'error', 'disabled'] },
  },
  parameters: { layout: 'centered' },
  render: ({ size, state, unit, min, max, step }) => (
    <NumberStepper
      key={state}
      label="Custom minutes"
      defaultValue={20}
      min={min}
      max={max}
      step={step}
      unit={unit || undefined}
      unitLabel={unit === 'min' ? 'minutes' : unit || undefined}
      size={size}
      disabled={state === 'disabled'}
      error={state === 'error' ? 'Past the limit.' : undefined}
      forceState={state === 'hover' || state === 'focus' ? state : undefined}
      helper={state === 'error' ? undefined : `${min}–${max} ${unit}`.trim()}
    />
  ),
};
