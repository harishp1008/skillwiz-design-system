import type { Meta, StoryObj } from '@storybook/react-vite';
import { StreakPopover } from './StreakPopover';
import { StreakPopoverGuidelines } from './docs/StreakPopoverGuidelines';
import { streakScenarios } from './streakScenarios';

type PlaygroundArgs = { scenario: (typeof streakScenarios)[number]['id'] };

const meta = {
  title: 'Gateway/Patterns/Top navigation/Streak popover',
  parameters: { spec: { source: 'specs/gateway/streak-popover.pdf', version: '2026-12-09' } },
} satisfies Meta;
export default meta;
type Story = StoryObj<PlaygroundArgs>;

/** The full Streak popover page: in context, anatomy, mascot states, states, content rules, behaviour and accessibility. */
export const Guidelines: Story = {
  tags: ['guidelines'], // hides the addon panel (see .storybook/manager.ts)
  parameters: { layout: 'fullscreen' },
  render: () => <StreakPopoverGuidelines />,
};

/** The card in each of its six states. */
export const Playground: Story = {
  args: { scenario: 'alert' },
  argTypes: { scenario: { control: 'select', options: streakScenarios.map((x) => x.id) } },
  render: ({ scenario }) => <StreakPopover {...streakScenarios.find((x) => x.id === scenario)!.popover} />,
};
