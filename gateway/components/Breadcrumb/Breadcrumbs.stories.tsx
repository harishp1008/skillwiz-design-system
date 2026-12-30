import type { Meta, StoryObj } from '@storybook/react-vite';
import { Breadcrumbs } from './Breadcrumbs';
import { BreadcrumbGuidelines } from './docs/BreadcrumbGuidelines';

const meta = {
  title: 'Gateway/Components/Breadcrumb',
  parameters: { spec: { source: 'specs/gateway/breadcrumb.pdf', version: '2026-12-28' } },
  component: Breadcrumbs,
} satisfies Meta<typeof Breadcrumbs>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Guidelines: Story = {
  tags: ['guidelines'],
  parameters: { layout: 'fullscreen' },
  args: { children: [] },
  render: () => <BreadcrumbGuidelines />,
};

export const Playground: Story = {
  // The levels are data, not elements, so Storybook must not print them as JSX.
  parameters: { docs: { source: { type: 'code' } } },
  args: {
    size: 'medium',
    maxItems: 3,
    children: [
      { text: 'Question Bank', href: '#question-bank' },
      { text: 'Quantitative Aptitude', href: '#aptitude' },
      { text: 'Number Series', href: '#number-series' },
      { text: 'Sequences', isCurrent: true },
    ],
  },
  argTypes: { size: { control: 'inline-radio', options: ['medium', 'large'] } },
};
