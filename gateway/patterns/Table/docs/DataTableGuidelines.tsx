import type { CSSProperties, ReactNode } from 'react';
import { Button } from '../../../components/Button';
import { Checkbox } from '../../../components/Checkbox';
import { Icon } from '../../../components/Icon';
import { Select } from '../../../components/Select';
import { Tabs } from '../../../components/Tabs';
import { BulkActionBar, DataTable, type DataTableProps, type HeadCellType, type RowCellType, type RowType } from '../DataTable';
import { TableCell, type TableCellProps } from '../TableCell';
import { Card, Code, Hero, New, Props, Rules, Section, Tokens, type PropRow, type TokenGroup } from './docKit';
import { DataTableSpec } from './DataTableSpec';
import s from './TableDocs.module.css';

/* The Data table page, written from the PDF: same sections, numbers, wording and order. */

/* ---------- Placement hub data ---------- */
const col = (key: string, content: string, cellType: HeadCellType['cellType'], rest: Partial<HeadCellType> = {}): HeadCellType => ({ key, content, cellType, ...rest });
const row = (key: string, cells: RowCellType[], rest: Partial<RowType> = {}): RowType => ({ key, cells, ...rest });
/** A cell that needs more than plain text: the TableCell for the column’s type. */
const cell = (p: TableCellProps, sort?: string | number): RowCellType => ({ key: sort, content: <TableCell {...p} /> });
const text = (content: string | number): RowCellType => ({ content });

const driveCols: HeadCellType[] = [
  col('company', 'Company · role', 'identity', { isSortable: true }),
  col('deadline', 'Deadline', 'datetime', { isSortable: true, width: 15 }),
  col('eligible', 'Eligible', 'number', { width: 8 }),
  col('registered', 'Registered', 'number', { width: 9 }),
  col('stage', 'Stage now', 'two-line', { width: 15 }),
  col('match', 'Avg match', 'metric', { isSortable: true, width: 10 }),
  col('status', 'Status', 'status', { width: 10 }),
];
const drive = (id: string, name: string, role: string, dl: string, dlMeta: string | undefined, order: number, el: number, reg: number, stage: string, stageMeta: string, match: string): RowType => row(id, [
  cell({ type: 'identity', value: name, meta: role, media: 'company' }, name),
  cell({ type: 'datetime', value: dl, meta: dlMeta }, order),
  text(el), text(reg),
  cell({ type: 'two-line', value: stage, meta: stageMeta }),
  text(match),
  cell({ type: 'status', value: 'Live', tone: 'brand' }),
]);
const drives = [
  drive('k', 'Kestrel Systems', 'Backend Developer · Startup', 'Closes in 4 days', '26 Dec', 1, 214, 96, 'Registration', 'until 26 Dec', '74%'),
  drive('z', 'Zentrix Technologies', 'Graduate Engineer Trainee · Consultancy', '18 Dec', undefined, 2, 402, 188, 'Round 2 · Coding', '64 in round', '82%'),
  drive('n', 'Northwind Analytics', 'Data Analyst Trainee · Consultancy', '22 Dec', undefined, 3, 156, 34, 'Round 1 · Aptitude', 'results due 19 Dec', '58%'),
];
const Search = () => (
  <label className={s.search}><Icon name="search" size="sm" /><input type="search" placeholder="Search drives" aria-label="Search drives" /></label>
);
const tabs = (all: boolean) => [
  { id: 'all', label: 'All', count: 9 }, { id: 'draft', label: 'Draft', count: 2 }, ...(all ? [{ id: 'scheduled', label: 'Scheduled', count: 1 }] : []),
  { id: 'live', label: 'Live', count: 4 }, { id: 'closed', label: 'Closed', count: 2 },
];
const Toolbar = ({ all }: { all?: boolean }) => (
  <>
    <Tabs label="Drive status" variant="compact" items={tabs(Boolean(all))} defaultValue="live" />
    <span className={s.inline}>
      <Search />
      {all ? null : <Select variant="pill" defaultValue="all" options={[{ value: 'all', label: 'Branch' }, { value: 'cse', label: 'CSE' }, { value: 'it', label: 'IT' }]} />}
      <Button size="sm" label="Export" icon={<Icon name="download" size="sm" />} />
    </span>
  </>
);
const Drives = ({ all }: { all?: boolean }) => (
  <DataTable label="Live drives" head={{ cells: driveCols }} rows={all ? drives : drives.slice(0, 2)} defaultSortKey="deadline" toolbar={<Toolbar all={all} />} totalRows={4} figure={{ shown: 4 }} forceRow={all ? undefined : { id: 'z', state: 'hover' }} />
);

/* ---------- Small student tables ---------- */
const basic: HeadCellType[] = [col('student', 'Student', 'identity'), col('score', 'Score', 'fraction', { width: 15 }), col('result', 'Result', 'status', { width: 18 })];
const changeCol = col('act', 'Actions', 'action', { width: 15, isIconOnlyHeader: true });
const student = (name: string, meta?: string) => cell({ type: 'identity', value: name, meta });
const cleared = () => cell({ type: 'status', value: 'Cleared', tone: 'success' });
const person = (name: string, score: string, meta?: string, change?: boolean): RowType => row(name, [student(name, meta), text(score), cleared(), ...(change ? [text('Change')] : [])]);
const Mini = ({ columns = basic, ...p }: Partial<DataTableProps> & { columns?: HeadCellType[]; rows: RowType[] }) => <DataTable label="Round results" head={{ cells: columns }} {...p} />;
const one = [person('Priya R.', '82 / 100', undefined, true)];
const withChange = [...basic, changeCol];

/* ---------- 01 ---------- */
/** Pin, its position in the figure, the direction of its line and the line’s length, as the PDF draws them. */
const leaders: [number, number, number, 'right' | 'left' | 'down' | 'up', number][] = [
  [1, 32, 80, 'right', 59], [2, 32, 137, 'right', 59], [5, 32, 187, 'right', 76], [4, 32, 251, 'right', 59], [8, 32, 309, 'right', 59],
  [3, 506, 20, 'down', 99], [6, 734, 362, 'up', 93], [7, 1181, 187, 'left', 110],
];
const parts: [string, string][] = [
  ['Toolbar', 'Underline tabs with counts on the left; search, up to 3 filter menus and Export on the right. Optional.'],
  ['Header row', 'Slate 100 fill, 10 radius, 10 / 16 padding. Labels 12/16 medium, slate 600, sentence case.'],
  ['Sort control', 'Only on sortable columns. Arrow on the active column in violet 800; up-down glyph in slate 400 on the others.'],
  ['Row', 'One record. 1px slate 200 bottom border, 16 side padding, 16 column gap. Height by density.'],
  ['Identity cell', 'First column and row header. Spec in Table cell (52).'],
  ['Number cell', 'Right-aligned, tabular figures. One key metric per table may be bold. See 52.'],
  ['Status cell', 'Status pill (A-P06). All 31 cell types are in Table cell (52).'],
  ['Footer', '“Showing 25 of 214” on the left, “Load 25 more” on the right. Hidden when everything fits.'],
];

/* ---------- 04 ---------- */
const Head = ({ label, dir, sortable = true }: { label: string; dir?: 'up' | 'down'; sortable?: boolean }) => (
  <span className={s.head} data-on={dir ? '' : undefined}>{label}{sortable ? <Icon name={dir === 'up' ? 'chevron-up' : dir === 'down' ? 'chevron-down' : 'chevrons-up-down'} size="sm" className={dir ? undefined : s.idle} /> : null}</span>
);

/* ---------- 06 ---------- */
const Msg = ({ title, body, action }: { title: string; body: string; action: string }) => (
  <div className={s.msg}><b>{title}</b><span>{body}</span><button type="button" className={s.link}>{action}</button></div>
);
const Skeleton = () => <DataTable label="Loading results" head={{ cells: basic }} rows={[]} isLoading />;

/* ---------- 07 ---------- */
const candCols: HeadCellType[] = [
  col('student', 'Student', 'identity'),
  col('avail', 'Availability', 'two-line', { width: 12 }),
  col('rules', 'Rules', 'boolean', { width: 15 }),
  col('match', 'Match', 'metric', { isSortable: true, width: 9 }),
  col('gap', 'Biggest gap', 'warning', { width: 22 }),
  col('act', 'Actions', 'action', { width: 9, isIconOnlyHeader: true }),
];
const cand = (name: string, meta: string, avail: string, availMeta: string | undefined, rules: TableCellProps, match: string, gap: string): RowType => row(name, [
  student(name, meta), cell({ type: 'two-line', value: avail, meta: availMeta }), cell(rules), text(match), text(gap), text('Shortlist'),
]);
const passed: TableCellProps = { type: 'boolean', value: 'Passed' };
const cands = [
  cand('Priya R.', 'CSE · 7.8', 'Available', undefined, passed, '86%', 'Aptitude · Not assessed'),
  cand('Karthik M.', 'IT · 8.1', 'Placed', 'Zentrix', passed, '81%', 'DSA · Partial'),
  cand('Rohit S.', 'IT · 6.9', 'Available', undefined, { type: 'warning', value: 'Exception · CGPA' }, '77%', 'Aptitude · Not assessed'),
];
const resultCols: HeadCellType[] = [
  col('student', 'Student', 'identity'),
  col('score', 'Score', 'fraction', { isSortable: true, width: 10 }),
  col('result', 'Result', 'status', { width: 15 }),
  col('on', 'Rejected on', 'text', { width: 22 }),
  col('act', 'Actions', 'action', { width: 14, isIconOnlyHeader: true }),
];
const res = (name: string, score: string | null, result: string, tone: 'success' | 'danger' | 'progress', why: string | null, act: string): RowType => row(name, [
  student(name, 'CSE'), { key: score ? parseFloat(score) : -1, content: <TableCell type="fraction" value={score} /> },
  cell({ type: 'status', value: result, tone }), cell({ type: 'text', value: why }), text(act),
]);
const results = [
  res('Priya R.', '82 / 100', 'Cleared', 'success', null, 'Change'),
  res('Sneha V.', '41 / 100', 'Rejected', 'danger', 'Data structures · trees', 'Change'),
  res('Divya N.', null, 'Result pending', 'progress', null, 'Record result'),
];

/* ---------- 08 ---------- */
const Usage = ({ ok, note, children }: { ok: boolean; note: ReactNode; children: ReactNode }) => (
  <div className={s.uCell}>
    <div className={s.uWell}><div className={s.uTable}>{children}</div></div>
    <div className={`${s.uRule} ${ok ? s.uDo : s.uDont}`} />
    <p className={s.foot}><b className={ok ? s.okText : s.noText}>{ok ? 'Do.' : 'Don’t.'}</b> {note}</p>
  </div>
);
const numCols = (ok: boolean): HeadCellType[] => [
  col('d', 'Drive', 'text'),
  col('e', 'Eligible', ok ? 'number' : 'metric', { align: ok ? 'end' : 'start', width: 25 }),
  col('m', 'Avg match', 'metric', { align: ok ? 'end' : 'start', width: 25 }),
];
const numRows: RowType[] = ([['Kestrel', 214, '74%'], ['Zentrix', 1402, '82%'], ['Northwind', 56, '58%']] as const).map(([name, e, m]) => row(name, [text(name), text(e), text(m)]));
const resultRows = (asText: boolean): RowType[] => ([['Priya R.', 'Cleared', 'success'], ['Sneha V.', 'Rejected', 'danger'], ['Divya N.', 'Result pending', 'progress']] as const).map(([n, r, tone]) => row(n, [text(n), asText ? text(r) : cell({ type: 'status', value: r, tone })]));
const resultMini: HeadCellType[] = [col('n', 'Student', 'text'), col('r', 'Result', 'status', { width: 35 })];
const Actions = ({ buttons }: { buttons?: boolean }) => (
  <div className={s.actMini}>
    <span className={s.actHead}>Student</span>
    <span className={s.actRow}>
      <span>Priya R.</span>
      {buttons
        ? <span className={s.inline}>{['Shortlist', 'Assign', 'Remove'].map((l) => <Button key={l} size="sm" label={l} />)}</span>
        : <><TableCell type="action" value="Shortlist" label="Shortlist Priya R." /><TableCell type="menu" label="More actions for Priya R." /></>}
    </span>
  </div>
);

/* ---------- 09 ---------- */
const a11y: ReactNode[][] = [
  ['Element', <><Code>&lt;table&gt;</Code> with <Code>&lt;caption&gt;</Code> (can be visually hidden), <Code>&lt;th scope=&quot;col&quot;&gt;</Code> for headers and <Code>&lt;th scope=&quot;row&quot;&gt;</Code> for the identity cell. The boards use div grids, which screen readers read as loose text.</>],
  ['Sorting', <>Sortable headers hold a <Code>&lt;button&gt;</Code>; the column gets <Code>aria-sort=&quot;ascending|descending&quot;</Code>. Announce “Sorted by Match, highest first”.</>],
  ['Selection', 'Each checkbox is labelled with the row’s name (“Select Priya R.”); header checkbox “Select all 25 shown”. Selected count read by the bulk bar’s live region.'],
  ['Row click', 'If the whole row opens a detail, the name is the link; the rest of the row is a larger click target for pointers, not a second tab stop.'],
  ['Truncation', 'Ellipsised text has the full value in a tooltip and in the accessible name.'],
  ['Contrast', 'Header labels slate 600 on slate 100 are 6.9:1; meta text slate 600 on white 7.6:1.'],
  ['Narrow screens', 'Under 1024 the table scrolls sideways inside its container; the identity column stays fixed on the left with a shadow edge when scrolled.'],
];
const settled: [string, string][] = [
  ['Numbers left-aligned', 'Eligible, Registered, Offers and Score are left-aligned while Avg match and Match are right-aligned. All numbers go right.'],
  ['Three row heights', 'Rows are 58, 66 and 72 tall across boards. Settles on 48 / 64 / 72 by density, 64 default.'],
  ['Status as plain text', 'Live, Cleared, Rejected and Result pending are plain text. They become status pills (A-P06).'],
  ['Two bulk bars', 'Eligible candidates puts “2 selected” above the table; Find candidates puts “3 selected · Clear” at the bottom. One bar: the bottom Bulk action bar (A-T26).'],
  ['Div grids', 'Every table is a CSS grid of spans. Build as a semantic table.'],
  ['Weights', 'Header labels and meta are already 500 / 400; row names use 700 on some boards. Names are 500, only the key metric is 700.'],
];
const tokens: TokenGroup[] = [
  { group: 'Header', rows: [
    ['Fill / radius', <>--table-header-bg · -radius <New /></>, '--color-bg-subtle · --radius-md', '--slate-100 · 10', '#F1F5F9', 'slate-100'],
    ['Label', '--table-header-fg', '--color-text-secondary', '--slate-600 · 12/16 · 500', '#475569', 'slate-600'],
    ['Sorted label', '--table-header-fg-sorted', '--color-text-brand', '--violet-800', '#3A23B3', 'violet-800'],
  ] },
  { group: 'Row', rows: [
    ['Height', '--table-row-h-sm · md · lg', '—', '48 · 64 · 72', '64'],
    ['Divider', '--table-row-border', '--color-border-subtle', '--slate-200', '#E2E8F0', 'slate-200'],
    ['Hover', '--table-row-bg-hover', '--color-bg-subtle-hover', '--slate-50', '#F8FAFC', 'slate-50'],
    ['Selected', '--table-row-bg-selected · -bar', '--color-bg-brand-wash · --color-action-primary', '--violet-50 · --purple-500 3px', '#F5F1FF', 'purple-50'],
    ['Padding / gap', '--table-cell-px · --table-col-gap', '--space-4', '16 · 16', '16'],
  ] },
];

const properties: PropRow[] = [
  ["caption", "ReactNode", "—", "Heading for the table, read by screen readers. Hide it visually if the page title already says it."],
  ["label", "string", "—", "Accessible name when there’s no caption."],
  ["head", "HeadType", "—", "Header cells; each one makes a column. See HeadCellType on Table cell (52)."],
  ["rows", "RowType[]", "—", "Body rows. Each cell’s key must be unique within its column."],
  ["*spacing", "'compact' | 'default' | 'comfortable'", "'default'", "Row height 48 / 64 / 72."],
  ["sortKey", "string", "—", "Column key to sort by (controlled). Matches a head cell key."],
  ["sortOrder", "'ASC' | 'DESC'", "—", "Sort direction (controlled)."],
  ["defaultSortKey", "string", "—", "Starting sort column (uncontrolled). Drives: deadline; candidates: match."],
  ["defaultSortOrder", "'ASC' | 'DESC'", "'ASC'", "Starting direction (uncontrolled)."],
  ["onSort", "({ key, sortOrder }) => void", "—", "Fires when a header is sorted."],
  ["*isSelectable", "boolean", "false", "Adds the checkbox column and the bulk action bar."],
  ["*selectedRowKeys", "string[]", "[]", "Selected rows (controlled)."],
  ["*onSelect", "(keys: string[]) => void", "—", "Fires when selection changes, including select all."],
  ["isLoading", "boolean", "false", "Shows skeleton rows (Gateway) instead of Atlaskit’s spinner overlay."],
  ["loadingLabel", "string", "'Loading table'", "Accessible name for the loading state."],
  ["emptyView", "ReactElement", "—", "Shown when there are no rows: first use or no results."],
  ["*errorView", "ReactElement", "—", "Shown when loading fails, with Try again."],
  ["rowsPerPage", "number", "25", "Rows per load."],
  ["totalRows", "number", "—", "Total for “Showing X of Y”."],
  ["*onLoadMore", "() => void", "—", "Fires on “Load 25 more”. Gateway uses load more, not page numbers; page and onSetPage are not used."],
  ["isRankable", "boolean", "false", "Drag rows to reorder (rounds, questions). Turns sorting off."],
  ["onRankEnd", "({ sourceIndex, sourceKey, destination }) => void", "—", "Fires when a dragged row is dropped."],
  ["highlightedRowIndex", "number | number[]", "—", "Brief attention highlight (row just added). Not selection, not focus."],
  ["isFixedSize", "boolean", "false", "Keeps column widths fixed as data changes (live drive tables)."],
  ["testId", "string", "—", "Prefix for data-testid on table, head, rows and cells."],
];

export function DataTableGuidelines() {
  return (
    <div className={s.page}>
      <Hero title="Data table" lead="Rows of records people scan, compare and act on: drives, candidates, round results. One header row, one record per row, numbers right-aligned so they compare down the column; cells can show data, take input or trigger an action. Built from the Placement hub boards, where seven tables use the same shape with small differences this spec settles. This board covers the table and its rows; what goes inside each cell is Table cell (52)." meta="From Placement hub boards · 22 Dec 2026 · Proposed" />

      <Section n="01" title="Anatomy" lead="Eight parts. The toolbar and footer are optional; header, rows and cells are not.">
        <div className={`${s.anatomy} ${s.dots}`}>
          <div className={s.tcard}><Drives /></div>
          {leaders.map(([n, x, y, side, length]) => <span key={n} className={s.leader} data-side={side} style={{ left: x, top: y, '--len': `${length}px` } as CSSProperties} aria-hidden="true">{n}</span>)}
          <ol className={s.pins}>{parts.map(([t], i) => <li key={t}><span>{i + 1}</span>{t}</li>)}</ol>
        </div>
        <ol className={s.legend4}>
          {parts.map(([t, b], i) => <li key={t}><span className={s.pnumLight}>{i + 1}</span><div><h3>{t}</h3><p>{b}</p></div></li>)}
        </ol>
      </Section>

      <Section n="02" title="Density" lead="Three row heights, matching the earlier Table row rule (48 / 64 / 72). Pick one per table; never mix inside a table.">
        <div className={s.cols3}>
          {([['compact', 'Compact · 48', 'One-line cells only. Long admin lists (question bank, upload check).', undefined, undefined],
            ['default', 'Default · 64', 'Identity or two-line cells. The default for every Placement hub table.', 'CSE', 'IT'],
            ['comfortable', 'Comfortable · 72', 'Rows with tags or two lines in several cells.', 'CSE · 7.8', 'IT · 8.1']] as const).map(([d, name, note, a, b]) => (
            <div key={d}>
              <h3 className={s.h3}>{name}</h3>
              <Mini spacing={d} rows={[person('Priya R.', '82 / 100', a), person('Karthik M.', '74 / 100', b)]} />
              <p className={s.note2}>{note}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section n="03" title="Row states" lead="Hover is a quiet slate 50; selected adds a 3px purple bar as well as the wash, so it doesn’t rely on colour.">
        <div className={s.cards2}>
          <Card name="Default" note="Transparent on the page or card."><Mini columns={withChange} rows={one} /></Card>
          <Card name="Hover" note="Slate 50, pointer devices only. Whole row clickable when it opens a detail."><Mini columns={withChange} rows={one} forceRow={{ id: 'Priya R.', state: 'hover' }} /></Card>
          <Card name="Selected" note="Violet 50 wash, 3px purple 500 inset bar, checkbox on."><Mini columns={withChange} rows={one} isSelectable selectedRowKeys={['Priya R.']} figure={{ header: 'none' }} /></Card>
          <Card name="Focused" note="2px purple 500 ring inside the row when the row itself is the focus target."><Mini columns={withChange} rows={one} forceRow={{ id: 'Priya R.', state: 'focus' }} /></Card>
        </div>
      </Section>

      <Section n="04" title="Sorting" lead="Click a sortable header to sort; click again to reverse. One column sorted at a time.">
        <div className={s.cards4}>
          <Card name="Sortable, not active" note="Up-down glyph in slate 400."><Head label="Avg match" /></Card>
          <Card name="Ascending" note="Label and arrow violet 800. Dates: soonest first."><Head label="Deadline" dir="up" /></Card>
          <Card name="Descending" note="Numbers: highest first on first click."><Head label="Avg match" dir="down" /></Card>
          <Card name="Not sortable" note="No glyph. Status, tags and actions aren’t sortable; filter them instead."><Head label="Status" sortable={false} /></Card>
        </div>
        <Rules head={['Rule', 'Detail']} rows={[
          ['Default sort', 'Each table names one: drives by Deadline ascending, candidates by Match descending, results by Score descending.'],
          ['First click', 'Numbers and percentages sort high to low; text A to Z; dates soonest first.'],
          ['Ties', 'Break ties by the identity column A to Z so the order never jumps between loads.'],
          ['Keep', <>Sort and tab go in the URL ( <Code>?tab=live&amp;sort=deadline</Code> ) so Back and shared links keep them.</>],
        ]} />
      </Section>

      <Section n="05" title="Selection and bulk actions" lead="Only on tables people act on in bulk (candidates). The bar is the Bulk action bar (A-T26), the same one the Question Bank uses.">
        <div className={s.cards2}>
          <Card name="Header checkbox · none" note="Selects every row on the loaded pages."><Checkbox className={s.cbx} aria-label="Select all" checked={false} onChange={() => {}} /></Card>
          <Card name="Header checkbox · some" note="Dash. Clicking selects all."><Checkbox className={s.cbx} aria-label="Select all" indeterminate checked={false} onChange={() => {}} /></Card>
          <Card name="Header checkbox · all" note="Clicking clears all. Offer “Select all 214” in the bar when more exist."><Checkbox className={s.cbx} aria-label="Select all" checked onChange={() => {}} /></Card>
          <Card name="Bulk action bar" note="Slides up from the bottom, centred, when one row is selected. Count, Clear, up to 3 actions, the main one filled."><BulkActionBar inline count={2} actions={[{ label: 'Remove' }, { label: 'Assign prep' }, { label: 'Shortlist 2' }]} /></Card>
        </div>
      </Section>

      <Section n="06" title="Table states" lead="Keep the header in every state so the columns don’t jump when data arrives.">
        <div className={s.cards3}>
          <Card name="Loading" note="Skeleton rows after 300ms, as many as fit (max 8). No spinner."><Skeleton /></Card>
          <Card name="Empty · nothing yet" note="The first-use message with one action."><Msg title="No drives yet" body="Upload a JD to create your first drive." action="Upload JD" /></Card>
          <Card name="No results" note="Filters or search left nothing. Name what’s applied, offer Clear."><Msg title="No students match" body="Nobody in Passed has “Aptitude” as a gap." action="Clear filters" /></Card>
          <Card name="Error" note="Keeps loaded rows if it was Load more that failed."><Msg title="Couldn’t load candidates" body="Check your connection and try again." action="Try again" /></Card>
          <Card name="Loading more" note="Footer text changes; new rows append below, scroll stays put."><span className={s.more}>Loading 25 more…</span></Card>
          <Card name="Row updating" note="After an inline action (Change result). Row stays; the cell shows the state."><Mini rows={[row('s', [text('Sneha V.'), text('41 / 100'), cell({ type: 'status', state: 'saving' })])]} /></Card>
        </div>
      </Section>

      <Section n="07" title="In context" lead="Three Placement hub tables redrawn with this spec.">
        <div className={s.ctx}>
          <h3 className={s.h3}>Placements home · Live drives (P01)</h3>
          <div className={s.tcard}><Drives all /></div>
          <p className={s.note2}>Status is a pill; Eligible and Registered now right-aligned with Avg match.</p>
        </div>
        <div className={s.ctx}>
          <h3 className={s.h3}>Drive · Eligible candidates (P04)</h3>
          <div className={s.tcard}><DataTable label="Eligible candidates" head={{ cells: candCols }} rows={cands} isSelectable selectedRowKeys={['Rohit S.']} defaultSortKey="match" defaultSortOrder="DESC" totalRows={214} figure={{ shown: 25 }} /></div>
          <p className={s.note2}>Selection column, Match as the key metric, one text action. The top “2 selected” strip becomes the bottom bulk bar.</p>
        </div>
        <div className={s.ctx}>
          <h3 className={s.h3}>Round results (P05)</h3>
          <div className={s.tcard}><DataTable label="Round results" head={{ cells: resultCols }} rows={results} defaultSortKey="score" defaultSortOrder="DESC" totalRows={61} figure={{ shown: 5 }} /></div>
          <p className={s.note2}>Result becomes a pill; Score right-aligned; empty score “—” in slate 500.</p>
        </div>
      </Section>

      <Section n="08" title="Usage guidelines" lead="Three do/don’t pairs.">
        <div className={s.usage}>
          <Usage ok note="Numbers right-aligned with tabular figures, so 56, 214 and 1,402 line up by place value."><DataTable label="Drives" spacing="compact" head={{ cells: numCols(true) }} rows={numRows} /></Usage>
          <Usage ok={false} note="Left-aligned and all bold: nothing lines up and nothing stands out. (Eligible and Registered on the Placements home board.)"><DataTable label="Drives" spacing="compact" head={{ cells: numCols(false) }} rows={numRows} /></Usage>
          <Usage ok note="Result as a status pill: the tone answers before the word is read."><DataTable label="Results" spacing="compact" head={{ cells: resultMini }} rows={resultRows(false)} /></Usage>
          <Usage ok={false} note="Result as plain text: every row looks the same until you read it."><DataTable label="Results" spacing="compact" head={{ cells: resultMini }} rows={resultRows(true)} /></Usage>
          <Usage ok note="One text action per row plus ⋯ for the rest."><Actions /></Usage>
          <Usage ok={false} note="A row of outlined buttons repeated in every row: the actions outweigh the data."><Actions buttons /></Usage>
        </div>
      </Section>

      <Section n="09" title="Accessibility" lead="A real table, not a grid of divs."><Rules head={['Topic', 'Rule']} rows={a11y} /></Section>

      <Section n="10" title="Against Gateway foundations" lead="What the Placement hub boards do differently, and what this spec settles.">
        <div className={s.cards2}>
          {settled.map(([t, b]) => <div key={t} className={s.warn}><h3>{t}</h3><p>{b}</p></div>)}
        </div>
      </Section>

      <Section n="11" title="Tokens" lead="Component → semantic → primitive.">
        <Tokens groups={tokens} />
        <p className={s.foot}>Story IDs when built: <Code>gateway-components-data-table--guidelines</Code>, <Code>--playground</Code>. Inventory row A-T22. Props below.</p>
      </Section>

      <Section n="12" title="Properties" lead="Named after Atlassian’s Dynamic table (head, rows, sortKey, sortOrder, isLoading, emptyView…) so engineers who know Atlaskit read it at once. Props marked GATEWAY are ours, named in the same style: is- for booleans, on- for handlers, default- for uncontrolled starting values.">
        <Props rows={properties} />
      </Section>

      <Section n="13" title="Spec for code" lead="Machine-readable version of this page. Engineers and code assistants read this first: where the source is, copy-paste code, and every prop."><DataTableSpec /></Section>
    </div>
  );
}
