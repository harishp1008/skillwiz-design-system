import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Radio, RadioGroup, type RadioDensity } from './Radio';
import { RadioGuidelines } from './docs/RadioGuidelines';

type PlaygroundArgs = {
  value: 'off' | 'on';
  state: 'default' | 'hover' | 'focused' | 'error' | 'disabled';
  label: string;
  helper: string;
  density: RadioDensity;
};

const meta = {
  title: 'Gateway/Components/Radio',
  parameters: { spec: { source: 'specs/gateway/radio.pdf', version: '2026-12-07' } },
  component: Radio,
} satisfies Meta<typeof Radio>;
export default meta;
type Story = StoryObj<PlaygroundArgs>;

/** The full Radio page: anatomy, values and states, size and hit area, groups, usage, placement, accessibility and tokens. */
export const Guidelines: Story = {
  tags: ['guidelines'], // hides the addon panel (see .storybook/manager.ts)
  parameters: { layout: 'fullscreen' },
  render: () => <RadioGuidelines />,
};

function Live({ value, state, label, helper, density }: PlaygroundArgs) {
  const [pick, setPick] = useState(value === 'on' ? 'a' : '');
  return (
    <div style={{ width: 360 }}>
      <RadioGroup legend="Assessment mode" value={pick} onValueChange={setPick} disabled={state === 'disabled'}>
        <Radio
          key={`${value}-${state}`}
          value="a"
          label={label}
          description={helper || undefined}
          density={density}
          invalid={state === 'error'}
          forceState={state === 'hover' ? 'hover' : state === 'focused' ? 'focus' : undefined}
        />
        <Radio value="b" label="Timed test" density={density} />
      </RadioGroup>
    </div>
  );
}

/** One group with a control for every value and state. Click an option or use the arrow keys. */
export const Playground: Story = {
  args: { value: 'off', state: 'default', label: 'Practice', helper: '', density: 'default' },
  argTypes: {
    value: { control: 'inline-radio', options: ['off', 'on'] },
    state: { control: 'inline-radio', options: ['default', 'hover', 'focused', 'error', 'disabled'] },
    density: { control: 'inline-radio', options: ['default', 'touch'] },
  },
  parameters: { layout: 'centered' },
  render: (args) => <Live {...args} />,
};
