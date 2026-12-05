import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Radio, RadioGroup } from './Radio';
import { RadioGuidelines } from './docs/RadioGuidelines';

type PlaygroundArgs = {
  legend: string;
  layout: 'stacked' | 'inline';
  size: 'md' | 'sm';
  variant: 'default' | 'card';
  showDescriptions: boolean;
  showMarkers: boolean;
  shortcuts: boolean;
  error: string;
  disabled: boolean;
  disableSecond: boolean;
  preselect: boolean;
};

const meta = {
  title: 'Campus/Components/Radio',
  parameters: { spec: { source: 'specs/campus/radio.pdf', version: '2026-12-05' } },
  component: Radio,
} satisfies Meta<typeof Radio>;
export default meta;
type Story = StoryObj<typeof meta>;

/** The full Radio page: anatomy, variants, states, sizes, choosing a control, behaviour, usage, accessibility, tokens and the code spec. */
export const Guidelines: Story = {
  tags: ['guidelines'], // hides the addon panel (see .storybook/manager.ts)
  parameters: { layout: 'fullscreen' },
  render: () => <RadioGuidelines />,
};

const options = [
  { value: 'practice', label: 'Practice', description: 'Not recorded. Students can retry.' },
  { value: 'mock', label: 'Mock test', description: 'Timed, scored, one attempt.' },
  { value: 'final', label: 'Final exam', description: 'Proctored. Counts toward the grade.' },
];

function PlaygroundDemo(args: PlaygroundArgs) {
  const { legend, layout, size, variant, showDescriptions, showMarkers, shortcuts, error, disabled, disableSecond, preselect } = args;
  const [value, setValue] = useState<string | undefined>(preselect ? 'practice' : undefined);
  return (
    <div style={{ width: 420 }}>
      <RadioGroup
        key={`${preselect}`}
        legend={legend}
        layout={layout}
        size={size}
        error={error || undefined}
        disabled={disabled}
        shortcuts={shortcuts}
        value={value}
        onChange={setValue}
      >
        {options.map((o, i) => (
          <Radio
            key={o.value}
            value={o.value}
            label={o.label}
            description={showDescriptions ? o.description : undefined}
            variant={variant}
            marker={showMarkers ? 'ABC'[i] : undefined}
            disabled={disableSecond && i === 1}
          />
        ))}
      </RadioGroup>
    </div>
  );
}

/** One group with live controls for every prop and state: layout, size, option cards with key letters and shortcuts, descriptions, error, disabled and a preselected default. */
export const Playground: StoryObj<PlaygroundArgs> = {
  parameters: { layout: 'centered' },
  args: {
    legend: 'Assessment type',
    layout: 'stacked',
    size: 'md',
    variant: 'default',
    showDescriptions: false,
    showMarkers: false,
    shortcuts: false,
    error: '',
    disabled: false,
    disableSecond: false,
    preselect: true,
  },
  argTypes: {
    legend: { control: 'text', description: 'The group label, read by screen readers.' },
    layout: { control: 'inline-radio', options: ['stacked', 'inline'] },
    size: { control: 'inline-radio', options: ['md', 'sm'], description: 'Ring 20 (M) or 16 (S).' },
    variant: { control: 'inline-radio', options: ['default', 'card'], description: 'Card: the whole card is the hit area.' },
    showDescriptions: { control: 'boolean', description: 'One line under each label.' },
    showMarkers: { control: 'boolean', description: 'Key letter A to C. Cards only.' },
    shortcuts: { control: 'boolean', description: 'Keys A to C pick an option when focus is not in a text field. Needs key letters.' },
    error: { control: 'text', description: 'One message under the group. Turns every ring red.' },
    disabled: { control: 'boolean', description: 'The whole group.' },
    disableSecond: { control: 'boolean', description: 'Disable one option; say why in its description.' },
    preselect: { control: 'boolean', description: 'Start with the safest option selected. Leave off in exam questions.' },
  },
  render: (args) => <PlaygroundDemo {...args} />,
};
