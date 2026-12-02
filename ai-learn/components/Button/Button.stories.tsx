import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from './Button';
import { ButtonGuidelines } from './docs/ButtonGuidelines';
import { icons } from './docs/icons';

const meta = {
  title: 'AI Learn/Components/Button',
  parameters: { spec: { source: 'specs/ai-learn/button.pdf', version: null } },
  component: Button,
  args: { label: 'Add to bank', variant: 'primary', size: 'md' },
  argTypes: {
    icon: { control: false },
    onClick: { control: false },
    variant: { control: 'select', options: ['primary', 'secondary', 'tertiary', 'destructive', 'link'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    iconPosition: { control: 'inline-radio', options: ['leading', 'trailing'] },
    forceState: { control: 'inline-radio', options: [undefined, 'hover', 'pressed', 'focus'] },
  },
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;

/** The full Button page: anatomy, variants, states, sizes, icons, usage, placement, accessibility and tokens. */
export const Guidelines: Story = {
  tags: ['guidelines'], // hides the addon panel (see .storybook/manager.ts)
  parameters: { layout: 'fullscreen' },
  render: () => <ButtonGuidelines />,
};

/** One button with live controls. */
export const Playground: Story = {
  parameters: { layout: 'centered' }, // addon panel visible, component centred
  args: { icon: icons.plus },
};
