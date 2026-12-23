import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Button } from '../../components/Button';
import { TextField } from '../../components/TextField';
import { DialogGuidelines } from './docs/DialogGuidelines';
import { ModalBody, ModalDialog, ModalFooter, ModalHeader, ModalTitle, type ModalWidth } from './ModalDialog';

type Args = { width: ModalWidth; isLoading: boolean; hasUnsavedChanges: boolean };

const meta = {
  title: 'Gateway/Patterns/Dialog/Dialog',
  parameters: { spec: { source: 'specs/gateway/dialog.pdf', version: '2026-12-23' } },
  component: ModalDialog,
} satisfies Meta<typeof ModalDialog>;
export default meta;
type Story = StoryObj<Args>;

export const Guidelines: Story = {
  tags: ['guidelines'],
  parameters: { layout: 'fullscreen' },
  render: () => <DialogGuidelines />,
};

function Demo({ width, isLoading, hasUnsavedChanges }: Args) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <>
      <Button variant="secondary" label="Add tags" onClick={() => setOpen(true)} />
      {open ? (
        <ModalDialog width={width} isLoading={isLoading} hasUnsavedChanges={hasUnsavedChanges} discardDescription="The 3 tags you picked won’t be added." onClose={close}>
          <ModalHeader description="Applies to the 5 selected questions"><ModalTitle>Add tags</ModalTitle></ModalHeader>
          <ModalBody><TextField label="Tags" placeholder="Search or create a tag…" /></ModalBody>
          <ModalFooter>
            <Button variant="secondary" label="Cancel" onClick={close} />
            <Button variant="primary" label="Add tags" onClick={close} />
          </ModalFooter>
        </ModalDialog>
      ) : null}
    </>
  );
}

export const Playground: Story = {
  args: { width: 'medium', isLoading: false, hasUnsavedChanges: false },
  argTypes: {
    width: { control: 'inline-radio', options: ['small', 'medium', 'large', 'full'] },
    isLoading: { control: 'boolean' },
    hasUnsavedChanges: { control: 'boolean' },
  },
  render: (args) => <Demo {...args} />,
};
