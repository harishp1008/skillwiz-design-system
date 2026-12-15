import type { Meta, StoryObj } from '@storybook/react-vite';
import { TopNavigationLive } from './demo';
import { TopNavigationGuidelines } from './docs/TopNavigationGuidelines';
import { streakScenarios } from './streakScenarios';

type PlaygroundArgs = {
  scenario: (typeof streakScenarios)[number]['id'];
  chat: number;
  messages: number;
  notifications: number;
};

const meta = {
  title: 'Gateway/Patterns/Top navigation/Top navigation bar',
  parameters: { spec: { source: 'specs/gateway/top-navigation.pdf', version: '2026-12-09' } },
} satisfies Meta;
export default meta;
type Story = StoryObj<PlaygroundArgs>;

/** The full Top navigation page: overview, anatomy, item states, what each item opens, behaviour and layout, accessibility, the gaps against the foundations and tokens. */
export const Guidelines: Story = {
  tags: ['guidelines'], // hides the addon panel (see .storybook/manager.ts)
  parameters: { layout: 'fullscreen' },
  render: () => <TopNavigationGuidelines />,
};

/** The bar with its Search, Location and Streak popovers wired up. Chat, Messages and Notifications show their count and open state only: their popovers are on boards that were not supplied. */
export const Playground: Story = {
  args: { scenario: 'alert', chat: 3, messages: 3, notifications: 3 },
  argTypes: {
    scenario: { control: 'select', options: streakScenarios.map((s) => s.id) },
    chat: { control: { type: 'number', min: 0, max: 99 } },
    messages: { control: { type: 'number', min: 0, max: 99 } },
    notifications: { control: { type: 'number', min: 0, max: 99 } },
  },
  parameters: { layout: 'fullscreen' },
  render: ({ scenario, chat, messages, notifications }) => (
    <div style={{ minHeight: 720 }}>
      <TopNavigationLive scenario={scenario} counts={{ chat, messages, notifications }} />
    </div>
  ),
};
