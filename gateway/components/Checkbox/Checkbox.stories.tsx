import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Checkbox, type CheckboxDensity } from './Checkbox';
import { CheckboxGuidelines } from './docs/CheckboxGuidelines';

type PlaygroundArgs = {
  value: 'off' | 'on' | 'indeterminate';
  state: 'default' | 'hover' | 'focused' | 'error' | 'disabled';
  label: string;
  helper: string;
  density: CheckboxDensity;
};

const meta = {
  title: 'Gateway/Components/Checkbox',
  parameters: { spec: { source: 'specs/gateway/checkbox.pdf', version: '2026-12-06' } },
  component: Checkbox,
} satisfies Meta<typeof Checkbox>;
export default meta;
type Story = StoryObj<PlaygroundArgs>;

/** The full Checkbox page: anatomy, values, states, size and hit area, groups, usage, placement, accessibility and tokens. */
export const Guidelines: Story = {
  tags: ['guidelines'], // hides the addon panel (see .storybook/manager.ts)
  parameters: { layout: 'fullscreen' },
  render: () => <CheckboxGuidelines />,
};

function Live({ value, state, label, helper, density }: PlaygroundArgs) {
  const [on, setOn] = useState(value === 'on');
  return (
    <div style={{ width: 360 }}>
      <Checkbox
        key={`${value}-${state}`}
        label={label}
        description={helper || undefined}
        density={density}
        checked={value === 'indeterminate' ? false : on}
        indeterminate={value === 'indeterminate'}
        disabled={state === 'disabled'}
        error={state === 'error' ? 'Say what to do to fix this.' : undefined}
        forceState={state === 'hover' ? 'hover' : state === 'focused' ? 'focus' : undefined}
        onChange={setOn}
      />
    </div>
  );
}

/** One checkbox with a control for every value and state. Click it or press Space. */
export const Playground: Story = {
  args: { value: 'off', state: 'default', label: 'Show explanations to students', helper: '', density: 'default' },
  argTypes: {
    value: { control: 'inline-radio', options: ['off', 'on', 'indeterminate'] },
    state: { control: 'inline-radio', options: ['default', 'hover', 'focused', 'error', 'disabled'] },
    density: { control: 'inline-radio', options: ['default', 'dense', 'touch'] },
  },
  parameters: { layout: 'centered' },
  render: (args) => <Live {...args} />,
};
