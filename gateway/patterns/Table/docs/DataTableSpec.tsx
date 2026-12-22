import { SpecForCode } from '../../../components/shared/docs/SpecForCode';

export function DataTableSpec() {
  return (
    <SpecForCode
      sourceLabel="Data table source"
      sourcePath="gateway/patterns/Table"
      code={`import { DataTable } from '@/patterns/Table';

<DataTable
  caption="Round results"
  columns={[
    { key: 'student', label: 'Student', type: 'identity', sortable: true },
    { key: 'score', label: 'Score', type: 'fraction', sortable: true },
    { key: 'result', label: 'Result', type: 'status' },
  ]}
  rows={[{ id: '1', name: 'Priya R.', cells: { student: { value: 'Priya R.', meta: 'CSE' }, score: '82 / 100', result: { value: 'Cleared', tone: 'success' } } }]}
  defaultSort={{ key: 'score', direction: 'descending' }}
  total={61}
  onLoadMore={loadMore}
/>`}
      props={[
        { prop: 'columns', type: '{ key, label, type, align?, sortable?, width?, editable? }[]', notes: 'The first identity column is the row header. Status, tags and actions are never sortable.' },
        { prop: 'rows', type: '{ id, name, cells }[]', notes: 'name labels the row’s controls. Each cell takes a value or TableCell props.' },
        { prop: 'density', type: "'sm' | 'md' | 'lg'", notes: '48, 64 (default) or 72.' },
        { prop: 'sort, defaultSort, onSortChange', type: '{ key, direction }', notes: 'One column at a time. Ties break by row name A to Z. Keep sort and tab in the URL.' },
        { prop: 'selectable, selected, onSelectionChange', type: 'boolean, string[]', notes: 'Adds the checkbox column. Pass bulkActions for the bulk bar.' },
        { prop: 'state, message', type: "'ready' | 'loading' | 'empty' | 'no-results' | 'error'", notes: 'The header stays in every state. message carries the title, body and one action.' },
        { prop: 'total, onLoadMore, loadingMore', type: 'number, function, boolean', notes: 'Footer: “Showing N of total” and “Load 25 more”.' },
        { prop: 'caption', type: 'string', notes: 'Required. Visually hidden.' },
        { prop: 'toolbar, bulkActions, onCellChange', type: 'ReactNode, array, function', notes: 'Tabs, search, filters and Export; up to three bulk actions; inline saves.' },
      ]}
    />
  );
}
