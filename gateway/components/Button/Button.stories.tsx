import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button, type ButtonIconPosition, type ButtonSize, type ButtonVariant } from './Button';
import { ButtonGuidelines } from './docs/ButtonGuidelines';
import { icons } from './docs/icons';

type IconName = keyof typeof icons | 'none';
const iconNames: IconName[] = ['none', ...(Object.keys(icons) as (keyof typeof icons)[])];

const meta = {
  title: 'Gateway/Components/Button',
  parameters: { spec: { source: 'specs/gateway/button.pdf', version: null } },
  component: Button,
  args: { label: 'Add', variant: 'primary', size: 'md' },
  argTypes: {
    icon: { control: false },
    onClick: { control: false },
    variant: { control: 'select', options: ['primary', 'secondary', 'tertiary', 'destructive', 'link'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    iconPosition: { control: 'inline-radio', options: ['leading', 'trailing'] },
    forceState: { control: 'inline-radio', options: [undefined, 'hover', 'pressed', 'focus', 'done'] },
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

type PlaygroundArgs = {
  label: string;
  variant: ButtonVariant;
  size: ButtonSize;
  icon: IconName;
  iconPosition: ButtonIconPosition;
  trailingIcon: IconName;
  iconOnly: boolean;
  loading: boolean;
  done: boolean;
  disabled: boolean;
  disabledReason: string;
  fullWidth: boolean;
  menu: boolean;
  expanded: boolean;
  forceState: 'none' | 'hover' | 'pressed' | 'focus' | 'done';
};

/** One button with live controls for every prop and state: variant, size, icons, loading, disabled (with reason), menu, full width and the forced hover, pressed and focus states. */
export const Playground: StoryObj<PlaygroundArgs> = {
  parameters: { layout: 'centered' }, // addon panel visible, component centred
  args: {
    label: 'Add',
    variant: 'primary',
    size: 'md',
    icon: 'plus',
    iconPosition: 'leading',
    trailingIcon: 'none',
    iconOnly: false,
    loading: false,
    done: false,
    disabled: false,
    disabledReason: '',
    fullWidth: false,
    menu: false,
    expanded: false,
    forceState: 'none',
  },
  argTypes: {
    label: { control: 'text' },
    variant: { control: 'select', options: ['primary', 'secondary', 'tertiary', 'destructive', 'link'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    icon: { control: 'select', options: iconNames },
    iconPosition: { control: 'inline-radio', options: ['leading', 'trailing'] },
    trailingIcon: { control: 'select', options: iconNames, description: 'Second icon on the trailing side (a button with both).' },
    iconOnly: { control: 'boolean', description: 'Square icon button. Uses the label as its accessible name.' },
    loading: { control: 'boolean' },
    done: { control: 'boolean', description: 'The task succeeded: the tick draws, holds, then the label returns.' },
    disabled: { control: 'boolean', description: 'Unavailable with no reason. Prefer a reason.' },
    disabledReason: { control: 'text', description: 'Sets aria-disabled and the reason tooltip.' },
    fullWidth: { control: 'boolean' },
    menu: { control: 'boolean', description: 'Sets aria-haspopup. Pair with a chevron-down trailing icon.' },
    expanded: { control: 'boolean', description: 'Menu open state (the chevron flips).' },
    forceState: { control: 'inline-radio', options: ['none', 'hover', 'pressed', 'focus', 'done'], description: 'Docs only: shows a state without pointer or keyboard.' },
  },
  render: ({ icon, trailingIcon, iconOnly, forceState, label, disabledReason, ...rest }) => {
    const common = {
      ...rest,
      icon: icon === 'none' ? undefined : icons[icon],
      trailingIcon: trailingIcon === 'none' ? undefined : icons[trailingIcon],
      disabledReason: disabledReason || null,
      forceState: forceState === 'none' ? undefined : forceState,
    };
    return iconOnly ? (
      <Button {...common} iconOnly icon={icons[icon === 'none' ? 'plus' : icon]} ariaLabel={label} />
    ) : (
      <Button {...common} label={label} />
    );
  },
};
