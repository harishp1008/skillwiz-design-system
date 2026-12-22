import { SpecForCode } from '../../../components/shared/docs/SpecForCode';

export function DataTableSpec() {
  return (
    <SpecForCode
      sourceLabel="Data table source"
      sourcePath="gateway/patterns/Table"
      code={`import { DataTable, TableCell } from '@/patterns/Table';

<DataTable
  label="Round results"
  head={{ cells: [
    { key: 'student', content: 'Student', cellType: 'identity', isSortable: true },
    { key: 'score', content: 'Score', cellType: 'fraction', isSortable: true },
    { key: 'result', content: 'Result', cellType: 'status' },
  ] }}
  rows={[{ key: '1', cells: [
    { content: <TableCell type="identity" value="Priya R." meta="CSE" /> },
    { key: 82, content: '82 / 100' },
    { content: <TableCell type="status" value="Cleared" tone="success" /> },
  ] }]}
  defaultSortKey="score"
  defaultSortOrder="DESC"
  totalRows={61}
  onLoadMore={loadMore}
/>`}
      props={[
        { prop: 'head, rows', type: 'HeadType, RowType[]', notes: 'content is plain text, or a TableCell for the column’s type when the cell needs more. Full list in Properties.' },
        { prop: 'sortKey, sortOrder, onSort', type: "string, 'ASC' | 'DESC'", notes: 'Keep sort and tab in the URL.' },
        { prop: 'isSelectable, selectedRowKeys, onSelect', type: 'boolean, string[]', notes: 'Checkbox column and bulk bar.' },
        { prop: 'isRankable, onRankEnd', type: 'boolean, function', notes: 'The caller reorders rows.' },
        { prop: 'toolbar', type: 'ReactNode', notes: 'Composition slot for tabs, search, filters and Export. Not in the Properties list.' },
        { prop: 'bulkActions', type: '{ label, onClick }[]', notes: 'Composition slot for up to three bulk actions. Not in the Properties list.' },
      ]}
    />
  );
}
