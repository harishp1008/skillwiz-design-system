import type { Meta, StoryObj } from '@storybook/react-vite';
import { AlertBanner } from './AlertBanner';
import { AlertBannerGuidelines } from './docs/AlertBannerGuidelines';

const meta = {
  title: 'Gateway/Patterns/Alert banner',
  parameters: { spec: { source: 'specs/gateway/alert-banner.pdf', version: '2026-12-24' } },
  component: AlertBanner,
} satisfies Meta<typeof AlertBanner>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Guidelines: Story = {
  tags: ['guidelines'],
  parameters: { layout: 'fullscreen' },
  args: { title: '' },
  render: () => <AlertBannerGuidelines />,
};

export const Playground: Story = {
  args: { appearance: 'information', title: 'Drafts are private to you.', children: 'Students and other trainers can’t see them.', isDismissible: false, isLoading: false, layout: 'auto' },
  argTypes: {
    appearance: { control: 'select', options: ['information', 'warning', 'error', 'success', 'neutral'] },
    layout: { control: 'inline-radio', options: ['auto', 'inline', 'stacked'] },
    children: { control: 'text' },
  },
};
