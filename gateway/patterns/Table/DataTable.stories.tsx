import type { Meta, StoryObj } from '@storybook/react-vite';
import { DataTable, type TableDensity, type TableState } from './DataTable';
import { DataTableGuidelines } from './docs/DataTableGuidelines';

type Args = { density: TableDensity; selectable: boolean; state: TableState };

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

const messages = {
  empty: { title: 'No drives yet', body: 'Upload a JD to create your first drive.', actionLabel: 'Upload JD' },
  'no-results': { title: 'No students match', body: 'Nobody in Passed has “Aptitude” as a gap.', actionLabel: 'Clear filters' },
  error: { title: 'Couldn’t load candidates', body: 'Check your connection and try again.', actionLabel: 'Try again' },
};

export const Playground: Story = {
  args: { density: 'md', selectable: true, state: 'ready' },
  argTypes: {
    density: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    selectable: { control: 'boolean' },
    state: { control: 'select', options: ['ready', 'loading', 'empty', 'no-results', 'error'] },
  },
  render: ({ density, selectable, state }) => (
    <div style={{ width: 720 }}>
      <DataTable
        caption="Round results" density={density} selectable={selectable} state={state}
        message={state === 'empty' || state === 'no-results' || state === 'error' ? messages[state] : undefined}
        columns={[
          { key: 'student', label: 'Student', type: 'identity', sortable: true },
          { key: 'score', label: 'Score', type: 'fraction', sortable: true, width: 100 },
          { key: 'result', label: 'Result', type: 'status', width: 150 },
          { key: 'act', label: '', type: 'action', width: 90 },
        ]}
        rows={state === 'ready' ? [
          { id: 'p', name: 'Priya R.', cells: { student: { value: 'Priya R.' }, score: '82 / 100', result: { value: 'Cleared', tone: 'success' }, act: 'Change' } },
          { id: 's', name: 'Sneha V.', cells: { student: { value: 'Sneha V.' }, score: '41 / 100', result: { value: 'Rejected', tone: 'danger' }, act: 'Change' } },
        ] : []}
        total={61}
        bulkActions={[{ label: () => 'Remove' }, { label: () => 'Assign prep' }, { label: (n) => `Shortlist ${n}` }]}
      />
    </div>
  ),
};
