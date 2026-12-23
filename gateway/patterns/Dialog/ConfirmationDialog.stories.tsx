import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Button } from '../../components/Button';
import { ConfirmationDialog, type ConfirmationAppearance } from './ConfirmationDialog';
import { ConfirmationDialogGuidelines } from './docs/ConfirmationDialogGuidelines';

type Args = { appearance: ConfirmationAppearance; isLoading: boolean };

const meta = {
  title: 'Gateway/Patterns/Dialog/Confirmation dialog',
  parameters: { spec: { source: 'specs/gateway/confirmation-dialog.pdf', version: '2026-12-23' } },
  component: ConfirmationDialog,
} satisfies Meta<typeof ConfirmationDialog>;
export default meta;
type Story = StoryObj<Args>;

export const Guidelines: Story = {
  tags: ['guidelines'],
  parameters: { layout: 'fullscreen' },
  render: () => <ConfirmationDialogGuidelines />,
};

const copy = {
  warning: { title: 'Leave this test?', description: 'If you exit now, you’ll have to start this test again, beginning with the system check.', confirmText: 'Exit test', cancelText: 'Stay on this test' },
  danger: { title: 'Delete this draft?', description: 'Number Series · 3 questions, 1 incomplete. You can’t get it back.', confirmText: 'Delete draft', cancelText: 'Cancel' },
};

function Demo({ appearance, isLoading }: Args) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <>
      <Button variant="secondary" label={copy[appearance].confirmText} onClick={() => setOpen(true)} />
      {open ? <ConfirmationDialog appearance={appearance} isLoading={isLoading} {...copy[appearance]} onConfirm={close} onCancel={close} /> : null}
    </>
  );
}

export const Playground: Story = {
  args: { appearance: 'warning', isLoading: false },
  argTypes: {
    appearance: { control: 'inline-radio', options: ['warning', 'danger'] },
    isLoading: { control: 'boolean' },
  },
  render: (args) => <Demo {...args} />,
};
