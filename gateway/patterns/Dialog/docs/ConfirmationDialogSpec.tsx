import { SpecForCode } from '../../../components/shared/docs/SpecForCode';

export function ConfirmationDialogSpec() {
  return (
    <SpecForCode
      sourceLabel="Confirmation dialog source"
      sourcePath="gateway/patterns/Dialog"
      code={`import { ConfirmationDialog } from '@/patterns/Dialog';

{asking && (
  <ConfirmationDialog
    appearance="danger"
    title="Delete this draft?"
    description="Number Series · 3 questions, 1 incomplete. You can’t get it back."
    confirmText={deleting ? 'Deleting…' : 'Delete draft'}
    isLoading={deleting}
    onConfirm={remove}
    onCancel={() => setAsking(false)}
  />
)}`}
      props={[
        { prop: 'mounted', type: 'open state', notes: 'Open for as long as it is rendered. Remove it when the action is done.' },
        { prop: 'title, description, confirmText, cancelText', type: 'string', notes: 'Full list in Properties.' },
        { prop: 'appearance, isLoading', type: "'warning' | 'danger', boolean", notes: 'Warning is the default.' },
      ]}
    />
  );
}
