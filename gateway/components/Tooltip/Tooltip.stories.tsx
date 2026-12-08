import type { Meta, StoryObj } from '@storybook/react-vite';
import { Icon } from '../Icon';
import { Tooltip, type TooltipPlacement } from './Tooltip';
import { TooltipGuidelines } from './docs/TooltipGuidelines';

type PlaygroundArgs = {
  content: string;
  description: string;
  placement: TooltipPlacement;
  shown: boolean;
};

const meta = {
  title: 'Gateway/Components/Tooltip',
  parameters: { spec: { source: 'specs/gateway/tooltip.pdf', version: '2026-12-08' } },
  component: Tooltip,
} satisfies Meta<typeof Tooltip>;
export default meta;
type Story = StoryObj<PlaygroundArgs>;

/** The full Tooltip page: anatomy, variants, placement, states and timing, tooltip or popover, behaviour, usage, accessibility and tokens. */
export const Guidelines: Story = {
  tags: ['guidelines'], // hides the addon panel (see .storybook/manager.ts)
  parameters: { layout: 'fullscreen' },
  render: () => <TooltipGuidelines />,
};

/** A real tooltip on an icon button: hover for 300ms, or Tab to it. Set shown to pin it open. */
export const Playground: Story = {
  args: { content: 'Watch live here', description: '', placement: 'top', shown: false },
  argTypes: { placement: { control: 'inline-radio', options: ['top', 'bottom', 'right', 'left'] } },
  parameters: { layout: 'centered' },
  render: ({ content, description, placement, shown }) => (
    <div style={{ padding: 80 }}>
      <Tooltip content={content} description={description || undefined} placement={placement} open={shown || undefined}>
        <button type="button" aria-label={content} style={{ display: 'inline-flex', padding: 8 }}>
          <Icon name="eye" size="sm" />
        </button>
      </Tooltip>
    </div>
  ),
};
