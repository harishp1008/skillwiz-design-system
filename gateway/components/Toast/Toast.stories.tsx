import type { Meta, StoryObj } from '@storybook/react-vite';
import { Toast, type ToastTone } from './Toast';
import { ToastGuidelines } from './docs/ToastGuidelines';

type PlaygroundArgs = {
  tone: ToastTone;
  title: string;
  detail: string;
  action: string;
  undo: boolean;
  reward: string;
  dismissible: boolean;
};

const meta = {
  title: 'Gateway/Components/Toast',
  parameters: { spec: { source: 'specs/gateway/toast.pdf', version: '2026-12-16' } },
  component: Toast,
} satisfies Meta<typeof Toast>;
export default meta;
type Story = StoryObj<PlaygroundArgs>;

/** The full Toast page: anatomy, choosing between toast and snackbar, tones, variants, behaviour, states, placement, usage, accessibility, foundations and tokens. */
export const Guidelines: Story = {
  tags: ['guidelines'], // hides the addon panel (see .storybook/manager.ts)
  parameters: { layout: 'fullscreen' },
  render: () => <ToastGuidelines />,
};

export const Playground: Story = {
  args: { tone: 'success', title: '48 questions uploaded', detail: '3 duplicates skipped', action: 'Review', undo: false, reward: '', dismissible: true },
  argTypes: {
    tone: { control: 'inline-radio', options: ['success', 'info', 'warning', 'error'] },
    title: { control: 'text' },
    detail: { control: 'text' },
    action: { control: 'text', description: 'One text button. Leave empty for none.' },
    undo: { control: 'boolean', description: 'Adds Undo and the timer bar. Only for something the system changed on its own.' },
    reward: { control: 'text', description: 'PRS reward gain shown as the icon, for example +4.' },
    dismissible: { control: 'boolean' },
  },
  render: ({ tone, title, detail, action, undo, reward, dismissible }) => (
    <Toast
      key={`${tone}-${title}-${detail}-${action}-${undo}-${reward}-${dismissible}`}
      tone={tone}
      title={title}
      detail={detail || undefined}
      action={!undo && action ? { label: action } : undefined}
      onUndo={undo ? () => {} : undefined}
      reward={reward || undefined}
      dismissible={dismissible}
      duration={null}
      progress={undo ? 0.62 : undefined}
    />
  ),
};
