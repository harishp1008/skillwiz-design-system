import { SpecForCode } from '../../../components/shared/docs/SpecForCode';

export function TableCellSpec() {
  return (
    <SpecForCode
      sourceLabel="Table cell source"
      sourcePath="gateway/patterns/Table"
      code={`import { TableCell, cellAlign } from '@/patterns/Table';

<TableCell type="identity" value="Priya R." meta="CSE · 7.8 CGPA" />
<TableCell type="metric" value="82%" />
<TableCell type="status" value="Cleared" tone="success" />
<TableCell type="edit-on-click" value={74} max={100} label="Score for Priya R." onCellChange={save} />
<TableCell type="action" value="Shortlist" label="Shortlist Priya R." onAction={shortlist} />

cellAlign('number'); // 'right'`}
      props={[
        { prop: 'type', type: 'CellType', notes: 'One of the cell types listed above (plus checkbox, for row selection). Each has a fixed alignment.' },
        { prop: 'value, meta', type: 'string | number | boolean', notes: 'The value and the second line. Empty shows “—”.' },
        { prop: 'label', type: 'string', notes: 'Input and action cells: the column and row, “Result for Priya R.”.' },
        { prop: 'media, avatarTone', type: "'person' | 'company'", notes: 'Identity: avatar for people, logo square for companies.' },
        { prop: 'tone', type: 'StatusTone', notes: 'Status and level: the fixed tone of the pill.' },
        { prop: 'tags, people', type: 'array', notes: 'Two tags, three avatars, then “+N”.' },
        { prop: 'options, min, max', type: 'array, number', notes: 'Select options and the range of number inputs.' },
        { prop: 'onCellChange', type: '(value) => unknown', notes: 'Editable cells save on their own. Return a promise to show Saving… and the error state.' },
        { prop: 'onAction, icons, expanded', type: 'function, array, boolean', notes: 'Action cells. At most two icon buttons.' },
        { prop: 'state, error, onRetry', type: "'read' | 'hover' | 'editing' | 'saving' | 'saved' | 'error'", notes: 'Edit on click. Saving also applies to any cell while a row updates.' },
      ]}
    />
  );
}
