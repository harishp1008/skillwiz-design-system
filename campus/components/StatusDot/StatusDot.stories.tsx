import type { Meta, StoryObj } from '@storybook/react-vite';
import { StatusDot } from './StatusDot';
import { StatusDotGuidelines } from './docs/StatusDotGuidelines';

const meta = {
  title: 'Campus/Components/Status dot',
  parameters: { spec: { source: 'specs/campus/status-dot.pdf', version: '2026-11-25' } },
  component: StatusDot,
  args: { status: 'active', size: 'sm', label: 'Active now', ring: false },
  argTypes: {
    status: { control: 'select', options: ['active', 'idle', 'reconnecting', 'offline', 'submitted', 'not-joined', 'error', 'warning', 'info', 'live', 'unread'] },
    size: { control: 'inline-radio', options: ['xs', 'sm', 'md', 'lg', 'xl'] },
    label: { control: 'text' },
    tooltip: { control: 'text' },
    className: { control: false },
  },
} satisfies Meta<typeof StatusDot>;
export default meta;
type Story = StoryObj<typeof meta>;

/** The full Status dot page: anatomy, presence, severity and live, placements, sizes, behaviour, accessibility and tokens. */
export const Guidelines: Story = {
  tags: ['guidelines'], // hides the addon panel (see .storybook/manager.ts)
  parameters: { layout: 'fullscreen' },
  render: () => <StatusDotGuidelines />,
};

/** One status dot with live controls. Clear the label to see the dot-only form, which needs a tooltip. */
export const Playground: Story = {
  parameters: { layout: 'centered' },
};
