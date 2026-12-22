import type { Meta, StoryObj } from '@storybook/react-vite';
import { DataTable, type TableSpacing } from './DataTable';
import { TableCell } from './TableCell';
import { DataTableGuidelines } from './docs/DataTableGuidelines';

type Args = { spacing: TableSpacing; isSelectable: boolean; state: 'ready' | 'loading' | 'empty' | 'no-results' | 'error' };

const meta = {
  title: 'Gateway/Patterns/Table/Data table',
  parameters: { spec: { source: 'specs/gateway/data-table.pdf', version: '2026-12-22' } },
  component: DataTable,
} satisfies Meta<typeof DataTable>;
export default meta;
type Story = StoryObj<Args>;

export const Guidelines: Story = {
  tags: ['guidelines'],
  parameters: { layout: 'fullscreen' },
  render: () => <DataTableGuidelines />,
};

const view = (title: string, body: string, action: string) => <><b>{title}</b><span>{body}</span><button type="button">{action}</button></>;
const views = {
  empty: view('No drives yet', 'Upload a JD to create your first drive.', 'Upload JD'),
  'no-results': view('No students match', 'Nobody in Passed has “Aptitude” as a gap.', 'Clear filters'),
  error: view('Couldn’t load candidates', 'Check your connection and try again.', 'Try again'),
};

export const Playground: Story = {
  args: { spacing: 'default', isSelectable: true, state: 'ready' },
  argTypes: {
    spacing: { control: 'inline-radio', options: ['compact', 'default', 'comfortable'] },
    isSelectable: { control: 'boolean' },
    state: { control: 'select', options: ['ready', 'loading', 'empty', 'no-results', 'error'] },
  },
  render: ({ spacing, isSelectable, state }) => (
    <div style={{ width: 720 }}>
      <DataTable
        label="Round results" spacing={spacing} isSelectable={isSelectable}
        isLoading={state === 'loading'}
        emptyView={state === 'empty' || state === 'no-results' ? views[state] : undefined}
        errorView={state === 'error' ? views.error : undefined}
        head={{ cells: [
          { key: 'student', content: 'Student', cellType: 'identity', isSortable: true },
          { key: 'score', content: 'Score', cellType: 'fraction', isSortable: true, width: 15 },
          { key: 'result', content: 'Result', cellType: 'status', width: 20 },
          { key: 'act', content: 'Actions', cellType: 'action', width: 14, isIconOnlyHeader: true },
        ] }}
        rows={state === 'ready' ? ([['p', 'Priya R.', '82 / 100', 'Cleared', 'success'], ['s', 'Sneha V.', '41 / 100', 'Rejected', 'danger']] as const).map(([key, name, score, result, tone]) => ({
          key, cells: [{ content: <TableCell type="identity" value={name} /> }, { content: score }, { content: <TableCell type="status" value={result} tone={tone} /> }, { content: 'Change' }],
        })) : []}
        totalRows={61}
        bulkActions={[{ label: () => 'Remove' }, { label: () => 'Assign prep' }, { label: (n) => `Shortlist ${n}` }]}
      />
    </div>
  ),
};
