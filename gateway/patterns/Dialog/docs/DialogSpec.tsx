import { SpecForCode } from '../../../components/shared/docs/SpecForCode';

export function DialogSpec() {
  return (
    <SpecForCode
      sourceLabel="Dialog source"
      sourcePath="gateway/patterns/Dialog"
      code={`import { ModalDialog, ModalHeader, ModalTitle, ModalBody, ModalFooter } from '@/patterns/Dialog';

{open && (
  <ModalDialog onClose={close} isLoading={saving} hasUnsavedChanges={dirty}
    discardDescription="The 3 tags you picked won’t be added.">
    <ModalHeader description="Applies to the 5 selected questions">
      <ModalTitle>Add tags</ModalTitle>
    </ModalHeader>
    <ModalBody>
      <TextField label="Tags" />
    </ModalBody>
    <ModalFooter note="Repeats are skipped">
      <Button label="Cancel" onClick={close} />
      <Button variant="primary" label="Add tags" onClick={save} />
    </ModalFooter>
  </ModalDialog>
)}`}
      props={[
        { prop: 'mounted', type: 'open state', notes: 'The dialog is open for as long as it is rendered.' },
        { prop: 'width', type: "'small' | 'medium' | 'large' | 'full'", notes: 'Default medium.' },
        { prop: 'onClose, isLoading, hasUnsavedChanges', type: 'function, boolean, boolean', notes: 'Full list in Properties.' },
        { prop: 'discardDescription', type: 'string', notes: 'What would be lost, shown under “Discard your changes?”. Not in the Properties list.' },
      ]}
    />
  );
}
