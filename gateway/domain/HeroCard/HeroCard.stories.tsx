import type { Meta, StoryObj } from '@storybook/react-vite';
import { HeroCard, type HeroCardStatus } from './HeroCard';
import { HeroCardGuidelines } from './docs/HeroCardGuidelines';
import { MissionList, scenes } from './docs/MissionDemo';

type PlaygroundArgs = { status: HeroCardStatus; width: number };

const meta = {
  title: 'Gateway/Domain/Hero card',
  parameters: { spec: { source: 'specs/gateway/hero-card.pdf', version: '2026-12-25' } },
  component: HeroCard,
} satisfies Meta<typeof HeroCard>;
export default meta;
type Story = StoryObj<PlaygroundArgs>;

/** The full page: anatomy, states, week, widths, main button, writing, usage, accessibility, tokens, properties and the spec for code. */
export const Guidelines: Story = {
  tags: ['guidelines'], // hides the addon panel (see .storybook/manager.ts)
  parameters: { layout: 'fullscreen' },
  render: () => <HeroCardGuidelines />,
};

export const Playground: Story = {
  args: { status: 'inProgress', width: 938 },
  argTypes: {
    status: { control: 'select', options: Object.keys(scenes), description: 'Which state to show.' },
    width: { control: { type: 'range', min: 320, max: 1100, step: 1 }, description: 'The card’s own width.' },
  },
  parameters: { layout: 'padded' },
  render: ({ status, width }) => (
    <div style={{ width, maxWidth: '100%' }}>
      <HeroCard key={status} {...scenes[status]}><MissionList /></HeroCard>
    </div>
  ),
};
