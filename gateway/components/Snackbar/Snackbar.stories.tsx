import type { Meta, StoryObj } from '@storybook/react-vite';
import { Snackbar } from './Snackbar';
import { SnackbarGuidelines } from './docs/SnackbarGuidelines';

type PlaygroundArgs = { message: string; detail: string; action: string; undo: boolean; icon: boolean; dismissible: boolean };

const meta = {
  title: 'Gateway/Components/Snackbar',
  parameters: { spec: { source: 'specs/gateway/snackbar.pdf', version: '2026-12-16' } },
  component: Snackbar,
} satisfies Meta<typeof Snackbar>;
export default meta;
type Story = StoryObj<PlaygroundArgs>;

/** The full Snackbar page, as written in the spec. */
export const Guidelines: Story = {
  tags: ['guidelines'], // hides the addon panel (see .storybook/manager.ts)
  parameters: { layout: 'fullscreen' },
  render: () => <SnackbarGuidelines />,
};

export const Playground: Story = {
  parameters: { layout: 'centered' },
  args: { message: 'Question deleted', detail: '', action: 'View drafts', undo: true, icon: false, dismissible: true },
  argTypes: {
    message: { control: 'text' },
    detail: { control: 'text' },
    action: { control: 'text', description: 'Used when Undo is off.' },
    undo: { control: 'boolean' },
    icon: { control: 'boolean' },
    dismissible: { control: 'boolean' },
  },
  render: ({ message, detail, action, undo, icon, dismissible }) => (
    <Snackbar
      key={`${message}-${detail}-${action}-${undo}-${icon}-${dismissible}`}
      message={message}
      detail={detail || undefined}
      action={action ? { label: action } : undefined}
      onUndo={undo ? () => {} : undefined}
      undoneMessage="Question restored"
      icon={icon}
      dismissible={dismissible}
    />
  ),
};
