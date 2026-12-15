import type { Meta, StoryObj } from '@storybook/react-vite';
import { StatusPill, Tag, type StatusPillSize, type StatusTone } from './StatusPill';
import { StatusPillGuidelines } from './docs/StatusPillGuidelines';

type PlaygroundArgs = {
  tone: StatusTone;
  label: string;
  size: StatusPillSize;
  withTag: boolean;
};

const meta = {
  title: 'Gateway/Components/Status pill',
  parameters: { spec: { source: 'specs/gateway/status-pill.pdf', version: '2026-12-15' } },
  component: StatusPill,
} satisfies Meta<typeof StatusPill>;
export default meta;
type Story = StoryObj<PlaygroundArgs>;

/** The full Status pill page: anatomy, tones, same tone with different words, sizes, choosing a tone, context, usage, accessibility, foundations and tokens. */
export const Guidelines: Story = {
  tags: ['guidelines'], // hides the addon panel (see .storybook/manager.ts)
  parameters: { layout: 'fullscreen' },
  render: () => <StatusPillGuidelines />,
};

export const Playground: Story = {
  args: { tone: 'success', label: 'Completed', size: 'md', withTag: false },
  argTypes: {
    tone: { control: 'select', options: ['neutral', 'brand', 'live', 'progress', 'success', 'danger', 'ended'], description: 'Neutral, Yours, Live, In progress, Done, Needs attention, Closed.' },
    label: { control: 'text', description: 'One to three words, sentence case.' },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    withTag: { control: 'boolean', description: 'A type or category goes in a tag beside the status, never in a tone.' },
  },
  parameters: { layout: 'centered' },
  render: ({ tone, label, size, withTag }) => (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      {withTag ? <Tag label="Exam · proctored" /> : null}
      <StatusPill tone={tone} label={label} size={size} />
    </div>
  ),
};
