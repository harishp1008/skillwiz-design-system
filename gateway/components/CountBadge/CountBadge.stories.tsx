import type { Meta, StoryObj } from '@storybook/react-vite';
import { CountBadge } from './CountBadge';
import { CountBadgeGuidelines } from './docs/CountBadgeGuidelines';

const meta = {
  title: 'Gateway/Components/Count badge',
  parameters: { spec: { source: 'specs/gateway/count-badge.pdf', version: '2026-12-24' } },
  component: CountBadge,
} satisfies Meta<typeof CountBadge>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Guidelines: Story = {
  tags: ['guidelines'],
  parameters: { layout: 'fullscreen' },
  args: { children: 0 },
  render: () => <CountBadgeGuidelines />,
};

export const Playground: Story = {
  args: { children: 3, appearance: 'neutral', isSelected: false, isDisabled: false },
  argTypes: {
    appearance: { control: 'select', options: ['neutral', 'brand', 'warning', 'danger', 'information'] },
    children: { control: 'number' },
    isSelected: { control: 'boolean' },
    isDisabled: { control: 'boolean' },
  },
};
