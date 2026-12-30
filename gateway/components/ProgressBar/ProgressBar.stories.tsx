import type { Meta, StoryObj } from '@storybook/react-vite';
import { ProgressBar } from './ProgressBar';
import { ProgressBarGuidelines } from './docs/ProgressBarGuidelines';

const meta = {
  title: 'Gateway/Components/Progress bar',
  parameters: { spec: { source: 'specs/gateway/progress-bar.pdf', version: '2026-12-27' } },
  component: ProgressBar,
} satisfies Meta<typeof ProgressBar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Guidelines: Story = {
  tags: ['guidelines'],
  parameters: { layout: 'fullscreen' },
  args: { valueText: '' },
  render: () => <ProgressBarGuidelines />,
};

export const Playground: Story = {
  parameters: { layout: 'centered' },
  args: { value: 0.22, label: 'Roadmap', valueText: '22%', appearance: 'default', size: 'small', valuePlacement: 'above', isIndeterminate: false },
  argTypes: {
    value: { control: { type: 'range', min: 0, max: 1, step: 0.01 } },
    appearance: { control: 'select', options: ['default', 'success', 'neutral', 'warning', 'inverse'] },
    size: { control: 'inline-radio', options: ['small', 'medium'] },
    valuePlacement: { control: 'inline-radio', options: ['above', 'beside', 'hidden'] },
    target: { control: { type: 'range', min: 0, max: 1, step: 0.01 } },
    previousValue: { control: { type: 'range', min: 0, max: 1, step: 0.01 } },
  },
  render: (args) => (
    <div style={{ width: 320, padding: 16, borderRadius: 14, background: args.appearance === 'inverse' ? 'var(--gw-color-purple-900)' : undefined }}>
      <ProgressBar {...args} />
    </div>
  ),
};
