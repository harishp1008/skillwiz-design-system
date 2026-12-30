import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { CommunityCardGuidelines } from './docs/CommunityCardGuidelines';
import { LiveCommunity, type CommunityView } from './docs/LiveCommunity';
import { PostCard } from './PostCard';

type PlaygroundArgs = { list: CommunityView; width: number };

const meta = {
  title: 'Gateway/Domain/Community card',
  parameters: { spec: { source: 'specs/gateway/community-card.pdf', version: '2026-12-26' } },
  component: PostCard,
} satisfies Meta<typeof PostCard>;
export default meta;
type Story = StoryObj<PlaygroundArgs>;

/** The full page: anatomy, composer states, post variants, list states, widths, behaviour, usage, accessibility, tokens, properties and the spec for code. */
export const Guidelines: Story = {
  tags: ['guidelines'], // hides the addon panel (see .storybook/manager.ts)
  parameters: { layout: 'fullscreen' },
  render: () => <CommunityCardGuidelines />,
};

function Play({ list, width }: PlaygroundArgs) {
  const [view, setView] = useState(list);
  return (
    <div style={{ width, maxWidth: '100%' }}>
      <LiveCommunity view={view} onRetry={() => setView('posts')} />
    </div>
  );
}

export const Playground: Story = {
  args: { list: 'posts', width: 938 },
  argTypes: {
    list: { control: 'select', options: ['posts', 'loading', 'empty', 'error'], description: 'The list’s state.' },
    width: { control: { type: 'range', min: 320, max: 1100, step: 1 }, description: 'The cards’ own width.' },
  },
  parameters: { layout: 'padded' },
  render: (args) => <Play key={args.list} {...args} />,
};
