import type { ReactNode } from 'react';
import { TableCell, type TableCellProps } from '../TableCell';
import { Card, Code, Hero, New, Props, Rules, Section, Tokens, type PropRow, type TokenGroup } from './docKit';
import { TableCellSpec } from './TableCellSpec';
import s from './TableDocs.module.css';

/* The Table cell page, written from the PDF: same sections, numbers, wording and order. */

const priya = [{ name: 'Anita K.', tone: 'violet' as const }, { name: 'Rahul M.', tone: 'green' as const }, { name: 'Sara P.', tone: 'yellow' as const }, ...['Dev', 'Isha', 'Kabir', 'Meera'].map((name) => ({ name }))];
const C = (p: TableCellProps) => <TableCell {...p} />;

type Row = [string, ReactNode, 'Left' | 'Right', string];
const display: Row[] = [
  ['Identity', <C type="identity" value="Priya R." meta="CSE · 7.8 CGPA" />, 'Left', 'Always the first column; the row header for screen readers. Avatar for people, logo square for companies. Ellipsis, full text in a tooltip.'],
  ['Text', <C type="text" value="Data structures · trees" />, 'Left', 'One line, ellipsis. Use “—” for empty, never blank.'],
  ['Two-line', <C type="two-line" value="Round 2 · Coding" meta="64 in round" />, 'Left', 'A value plus one detail line (stage, deadline, branch). Needs default or comfortable density.'],
  ['Rich preview', <C type="preview" value="Which data structure gives O(1) average lookup by key for a placement roster?" />, 'Left', 'Question text, JD lines. Two lines max, clamped; full text opens in the detail panel.'],
  ['Number', <C type="number" value={1284} />, 'Right', 'Tabular figures, thousands separator. Header label right-aligned too.'],
  ['Key metric', <C type="metric" value="82%" />, 'Right', 'One per table, 700. The column most people sort by.'],
  ['Fraction / score', <C type="fraction" value="82 / 100" />, 'Right', 'Marks, attempts (1 of 2), answered. Same unit in every row.'],
  ['Progress', <C type="progress" value={64} />, 'Left', 'Share of a whole: completion, coverage. Bar max 100 wide plus the number; never the bar alone.'],
  ['Date and time', <C type="datetime" value="Closes in 4 days" meta="26 Dec, 5:00 pm" />, 'Left', 'Relative under 7 days (“in 4 days”, “2 h ago”), date after. Student’s time zone. Sort by the real timestamp.'],
  ['Duration / countdown', <C type="duration" value="1 h 12 min" />, 'Right', 'Tabular figures so digits don’t jump. Live countdowns tick every minute, not second.'],
  ['Status', <span className={s.inline}><C type="status" value="Cleared" tone="success" /><C type="status" value="Result pending" tone="progress" /></span>, 'Left', 'Status pill (A-P06) with its fixed tone. Never plain text.'],
  ['Level', <C type="level" value="Proficient" tone="brand" />, 'Left', 'Learning · Practising · Proficient · Mastered from the Level scale (A-T14). Sorts by level, not A–Z.'],
  ['Boolean', <span className={s.inline}><C type="boolean" value="Resume" /><C type="boolean" value={false} /></span>, 'Left', 'Tick plus a word for yes, “—” for no. Never a red cross for a plain no.'],
  ['Tags', <C type="tags" tags={['Test design', 'Selenium', 'SQL']} />, 'Left', 'Up to 2 tags, then “+N”. Full list in the detail, not the cell.'],
  ['Warning', <C type="warning" value="DSA · Partial" />, 'Left', 'Amber icon and text for a gap or exception. One per cell.'],
  ['People', <C type="people" people={priya} />, 'Left', 'Mentors, reviewers. 3 avatars then “+N”; names in a tooltip.'],
  ['File / link', <C type="file" value="Zentrix_QA_JD.pdf" />, 'Left', 'Opens in a new tab or the preview. Truncate the middle of long file names.'],
  ['ID / code', <C type="id" value="LPU-12043" />, 'Left', 'Reg. no., question ID. Mono 12, slate 600. Copy on hover.'],
];
const inputs: Row[] = [
  ['Text field', <C type="text-input" value="Data structures" label="Topic" />, 'Left', 'Inline rename or note. 32 tall inside 48+ rows. Saves on Enter or blur; Esc cancels.'],
  ['Number field', <C type="number-input" value={82} max={100} label="Score" />, 'Right', 'Marks, score entry. Right-aligned value; min and max from the column; error border plus tooltip when out of range.'],
  ['Select', <C type="select" value="Cleared" options={['Cleared', 'Rejected', 'Result pending']} label="Result" />, 'Left', 'Result, round, branch. Same options for every row; the menu opens over the table.'],
  ['Date field', <C type="date-input" value="26 Dec 2026" label="Deadline" />, 'Left', 'Deadline per row. Not a dropdown: a calendar icon instead of a chevron, and it opens the date picker. Shows the date in the student’s format. Select is the only dropdown cell.'],
  ['Switch', <C type="switch" value label="Published" />, 'Left', 'Instant on/off with no save step (Published, Notify). Label is the column header.'],
  ['Checkbox', <C type="checkbox" value label="Select Priya R." />, 'Left', 'Row selection only, always the first column. Not for yes/no data; use Switch or Boolean.'],
  ['Edit on click', <C type="edit-on-click" value={74} max={100} state="hover" label="Score" />, 'Right', 'Read mode by default, pencil on hover; click turns it into the matching field. Use when edits are rare.'],
];
const actions: Row[] = [
  ['Text action', <C type="action" value="Shortlist" />, 'Right', 'The one thing most people do on this row. Last column.'],
  ['Primary button', <C type="button" value="Record result" />, 'Right', 'Only when the row is blocked until someone acts (result pending). At most one row type per table.'],
  ['Icon buttons', <C type="icons" icons={[{ icon: 'eye', label: 'Preview' }, { icon: 'pencil', label: 'Edit' }]} />, 'Right', 'Preview, edit. Max 2, with tooltips and aria-labels. Shown on every row, not only on hover.'],
  ['Overflow menu', <C type="menu" />, 'Right', 'Everything else (Remove, Duplicate, Move). Destructive items last, in red, with a confirm.'],
  ['Expand', <C type="expand" />, 'Left', 'Opens a detail row under this one (round history). Chevron rotates 90°; aria-expanded.'],
  ['Drag handle', <C type="drag" />, 'Left', 'Reorder rounds or questions. Keyboard: Space to pick up, arrows to move. Turns off sorting.'],
];

function Types({ rows }: { rows: Row[] }) {
  return (
    <div className={`${s.tableWrap} ${s.plain}`}>
      <table className={`${s.table} ${s.types}`}>
        <thead><tr><th>Type</th><th>Example</th><th>Align</th><th>Rule</th></tr></thead>
        <tbody>
          {rows.map(([t, ex, al, rule]) => (
            <tr key={t}><td className={s.strong}>{t}</td><td><div className={s.ex} data-align={al}>{ex}</div></td><td>{al}</td><td>{rule}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const edit: { name: string; note: string; node: ReactNode }[] = [
  { name: 'Read', note: 'Default. Looks like a display cell.', node: <C type="edit-on-click" value={74} max={100} label="Score" /> },
  { name: 'Hover', note: 'Pencil appears; whole cell is the target.', node: <C type="edit-on-click" value={74} max={100} state="hover" label="Score" /> },
  { name: 'Editing', note: 'Field with the value selected. Enter saves, Esc cancels.', node: <C type="edit-on-click" value={74} state="editing" label="Score" /> },
  { name: 'Saving', note: 'In the cell; the row stays put.', node: <C type="edit-on-click" value={74} max={100} state="saving" label="Score" /> },
  { name: 'Saved', note: 'Tick for 1s, then back to read.', node: <C type="edit-on-click" value={78} max={100} state="saved" label="Score" /> },
  { name: 'Error', note: 'Typed value kept, red border, reason and Retry.', node: <C type="edit-on-click" value={140} max={100} state="error" label="Score" /> },
];

const parts: [string, string][] = [
  ['Padding', '16 left and right; the row’s 16 column gap sits between cells.'],
  ['Content', 'One value, centred vertically. Two lines max, in two-line and rich preview types only.'],
  ['Alignment', 'Left for text and everything else; right for numbers, inputs that hold numbers, and actions.'],
  ['Overflow', 'Ellipsis at the end (middle for file names); full value in a tooltip and the accessible name.'],
];
const Slot = ({ caption, right, children }: { caption: string; right?: boolean; children: ReactNode }) => (
  <figure className={s.slot}>
    <div className={s.slotBox}><i /><div data-align={right ? 'Right' : 'Left'}>{children}</div><i /></div>
    <figcaption>{caption}</figcaption>
  </figure>
);

const choose: ReactNode[][] = [
  ['is the thing the row is about', <><b>Identity</b>, first column</>],
  ['is a count, amount or score people compare', <><b>Number</b> or <b>Fraction</b>, right-aligned; the most-sorted one is the <b>Key metric</b></>],
  ['is one of a fixed set of states', <><b>Status</b> (workflow) or <b>Level</b> (learning progress)</>],
  ['is a list of skills or topics', <><b>Tags</b>, max 2 then +N</>],
  ['is time', <><b>Date and time</b> for a moment, <b>Duration</b> for a length</>],
  ['is changed often by the person looking', <><b>Input</b> cell, max 2 per table</>],
  ['is changed rarely', <><b>Edit on click</b>, or the detail panel</>],
  ['is yes / no', <><b>Boolean</b> to show it, <b>Switch</b> to change it. Never a checkbox</>],
];
const a11y: ReactNode[][] = [
  ['Row header', <>The identity cell is <Code>&lt;th scope=&quot;row&quot;&gt;</Code>; screen readers announce it before every other cell in the row.</>],
  ['Labels', 'Input and action cells take their label from the column and row: “Result for Priya R.”, “Shortlist Priya R.”. Icon buttons need an aria-label.'],
  ['Status and level', 'The pill’s word carries the meaning; colour is never the only cue.'],
  ['Truncation', 'Ellipsised text has the full value in a tooltip and in the accessible name.'],
  ['Editing', 'Saving and errors are announced in a polite live region (“Score saved”, “Score not saved, max 100”).'],
  ['Targets', 'Icon buttons are 32 visible with a 40 hit area; checkboxes 18 visible with a 40 hit area.'],
];
const tokens: TokenGroup[] = [{ rows: [
  ['Padding', <>--table-cell-px <New /></>, '--space-4', '16', '16'],
  ['Body', '--table-cell-fg', '--color-text-primary', '--slate-900 · 14/20 · 400', '#0F172A', 'slate-900'],
  ['Meta', '--table-cell-meta', '--color-text-secondary', '--slate-600 · 12/16', '#475569', 'slate-600'],
  ['Key metric', '--table-cell-metric', '--color-text-primary', '--slate-900 · 14/20 · 700', '#0F172A', 'slate-900'],
  ['Empty value', '--table-cell-empty', '--color-text-tertiary', '--slate-500 · “—”', '#64748B', 'slate-500'],
  ['Warning', '--table-cell-warning', '--color-text-warning', '--amber-700', '#B45309', 'amber-700'],
  ['Action text', '--table-cell-action', '--color-text-brand', '--purple-500 · 14 · 500', '#5E27F5', 'purple-500'],
  ['Input control', '--table-input-h · -radius', '--control-h-sm · --radius-sm', '32 · 8', '32'],
  ['Input border', '--table-input-border', '--color-border-field', '--slate-300', '#CBD5E1', 'slate-300'],
] }];

const headCellProps: PropRow[] = [
  ["key", "string", "—", "Column id. Used by sortKey and to match body cells."],
  ["content", "ReactNode | string", "—", "Header label. Plain text only; no links or buttons in headers."],
  ["*cellType", "'identity' | 'text' | 'two-line' | 'preview' | 'number' | 'metric' | 'fraction' | 'progress' | 'datetime' | 'duration' | 'status' | 'level' | 'boolean' | 'tags' | 'warning' | 'people' | 'file' | 'id' | 'text-input' | 'number-input' | 'select' | 'date-input' | 'switch' | 'edit-on-click' | 'action' | 'button' | 'icons' | 'menu' | 'expand' | 'drag'", "'text'", "Cell type for the whole column. Sets alignment, truncation and the editor."],
  ["*align", "'start' | 'end'", "from cellType", "Override only if the type’s default is wrong for this column."],
  ["isSortable", "boolean", "false", "Shows the sort control."],
  ["width", "number", "—", "Column width as a percentage of the table."],
  ["shouldTruncate", "boolean", "true for text", "Ellipsis when the cell is too narrow; full value in a tooltip."],
  ["isIconOnlyHeader", "boolean", "false", "For icon or action columns with no label; sort button shows on hover."],
  ["ascendingSortTooltip", "string", "'Sort ascending'", "Accessible tooltip for the ascending button."],
  ["descendingSortTooltip", "string", "'Sort descending'", "Accessible tooltip for the descending button."],
];
const rowProps: PropRow[] = [
  ["key", "string", "—", "Row id; also the value in selectedRowKeys."],
  ["cells", "RowCellType[]", "—", "One per head cell, same order."],
  ["onClick", "MouseEventHandler", "—", "Opens the row’s detail. The identity cell is the link."],
  ["onKeyPress", "KeyboardEventHandler", "—", "Keyboard twin of onClick."],
  ["isHighlighted", "boolean", "false", "Attention highlight only (row just added). Not selection."],
  ["*isSelected", "boolean", "false", "Selected state: violet 50 wash, 3px bar, checkbox on."],
  ["*isDisabled", "boolean", "false", "Row can’t be selected or edited (already placed). Slate 500 text, reason in a tooltip."],
  ["testId", "string", "—", "data-testid hook."],
];
const rowCellProps: PropRow[] = [
  ["key", "string | number", "—", "Sort value for this cell (timestamp for dates, number for scores), not the shown text."],
  ["content", "ReactNode | string", "—", "What the cell shows, built from the column’s cellType."],
  ["colSpan", "number", "1", "Spans columns (an expanded detail row)."],
  ["*isEditable", "boolean", "false", "Turns an input cellType on for this row only (e.g. Record result for pending rows)."],
  ["*onChange", "(value) => void", "—", "Fires on save from an input cell; return a promise to show Saving… and the error state."],
  ["testId", "string", "—", "data-testid hook."],
];

export function TableCellGuidelines() {
  return (
    <div className={s.page}>
      <Hero title="Table cell" lead="What goes inside one cell of a Data table (51). Thirty-one types in three groups: display cells show a value, input cells let people change it in the row, action cells do something to the row. Each type has a fixed alignment, so a column reads the same in every table." meta="From Placement hub, QB and student boards · 22 Dec 2026 · Proposed" />

      <Section n="01" title="Anatomy" lead="A cell is a slot in the row grid: 16 side padding (hatched), content centred vertically, height set by the row’s density.">
        <div className={`${s.slots} ${s.dots}`}>
          <Slot caption="Left-aligned · identity · 64 row"><C type="identity" value="Priya R." meta="CSE · 7.8 CGPA" /></Slot>
          <Slot caption="Right-aligned · key metric" right><C type="metric" value="82%" /></Slot>
          <Slot caption="Input · 32 control in a 64 row"><C type="select" value="Cleared" options={['Cleared', 'Rejected']} label="Result for Priya R." /></Slot>
          <Slot caption="Action · last column" right><C type="action" value="Shortlist" label="Shortlist Priya R." /><C type="menu" label="More actions for Priya R." /></Slot>
        </div>
        <ol className={s.legend4}>
          {parts.map(([t, b], i) => <li key={t}><span className={s.pnumLight}>{i + 1}</span><div><h3>{t}</h3><p>{b}</p></div></li>)}
        </ol>
      </Section>

      <Section n="02" title="Display cells" lead="Eighteen read-only types. Use the narrowest one that says enough."><Types rows={display} /></Section>

      <Section n="03" title="Input cells" lead="Seven types people can change without leaving the table. Controls are the S size (32 tall) so they fit a 48 row.">
        <Types rows={inputs} />
        <div className={s.cards3}>
          {edit.map((e) => <Card key={e.name} name={e.name} note={e.note}>{e.node}</Card>)}
        </div>
        <Rules head={['Rule for editable cells', 'Detail']} rows={[
          ['How many', 'At most 2 editable columns per table; more than that is a form, so open the row in a panel.'],
          ['Saving', 'Each cell saves on its own: “Saving…” in the cell, then a 1s tick. Failed saves keep the typed value with a red border and Retry.'],
          ['Keyboard', 'Tab moves between editable cells in reading order; Enter saves and moves down a row, like a sheet.'],
          ['Bulk edit', 'Same value for many rows goes through the bulk bar (Set result for 12), not by editing each row.'],
        ]} />
      </Section>

      <Section n="04" title="Action cells" lead="Six types. One visible text action per row; everything else goes in the ⋯ menu."><Types rows={actions} /></Section>

      <Section n="05" title="Choosing a cell type" lead="Questions to ask for each column."><Rules head={['If the column…', 'Use']} rows={choose} /></Section>

      <Section n="06" title="Accessibility" lead="Per cell."><Rules head={['Topic', 'Rule']} rows={a11y} /></Section>

      <Section n="07" title="Tokens" lead="Component → semantic → primitive.">
        <Tokens groups={tokens} />
        <p className={s.foot}>Story ID: <Code>gateway-components-table-cell--guidelines</Code>. Inventory row A-P31. Props below.</p>
      </Section>

      <Section n="08" title="Properties" lead="Named after Atlassian’s Dynamic table types: HeadCellType for header cells, RowType for rows, RowCellType for body cells. GATEWAY marks our additions, in the same naming style.">
        <h3 className={s.h3}>HeadCellType</h3>
        <Props rows={headCellProps} />
        <h3 className={s.h3}>RowType</h3>
        <Props rows={rowProps} />
        <h3 className={s.h3}>RowCellType</h3>
        <Props rows={rowCellProps} />
      </Section>

      <Section n="09" title="Spec for code" lead="Machine-readable version of this page. Engineers and code assistants read this first: where the source is, copy-paste code, and every prop."><TableCellSpec /></Section>
    </div>
  );
}
