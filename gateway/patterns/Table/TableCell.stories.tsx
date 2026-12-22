import type { Meta, StoryObj } from '@storybook/react-vite';
import { TableCell, type CellType } from './TableCell';
import { TableCellGuidelines } from './docs/TableCellGuidelines';

const types: CellType[] = ['identity', 'text', 'two-line', 'preview', 'number', 'metric', 'fraction', 'progress', 'datetime', 'duration', 'status', 'level', 'boolean', 'tags', 'warning', 'people', 'file', 'id', 'text-input', 'number-input', 'select', 'date-input', 'switch', 'checkbox', 'edit-on-click', 'action', 'button', 'icons', 'menu', 'expand', 'drag'];
const sample: Partial<Record<CellType, object>> = {
  identity: { value: 'Priya R.', meta: 'CSE · 7.8 CGPA' }, text: { value: 'Data structures · trees' }, 'two-line': { value: 'Round 2 · Coding', meta: '64 in round' },
  preview: { value: 'Which data structure gives O(1) average lookup by key for a placement roster?' }, number: { value: 1284 }, metric: { value: '82%' }, fraction: { value: '82 / 100' },
  progress: { value: 64 }, datetime: { value: 'Closes in 4 days', meta: '26 Dec, 5:00 pm' }, duration: { value: '1 h 12 min' }, status: { value: 'Cleared', tone: 'success' }, level: { value: 'Proficient' },
  boolean: { value: 'Resume' }, tags: { tags: ['Test design', 'Selenium', 'SQL'] }, warning: { value: 'DSA · Partial' }, people: { people: [{ name: 'Anita K.' }, { name: 'Rahul M.' }, { name: 'Sara P.' }, { name: 'Dev S.' }] },
  file: { value: 'Zentrix_QA_JD.pdf' }, id: { value: 'LPU-12043' }, 'text-input': { value: 'Data structures' }, 'number-input': { value: 82, max: 100 }, select: { value: 'Cleared', options: ['Cleared', 'Rejected'] },
  'date-input': { value: '26 Dec 2026' }, switch: { value: true }, checkbox: { value: true }, 'edit-on-click': { value: 74, max: 100 }, action: { value: 'Shortlist' }, button: { value: 'Record result' },
  icons: { icons: [{ icon: 'eye', label: 'Preview' }, { icon: 'pencil', label: 'Edit' }] },
};

const meta = {
  title: 'Gateway/Patterns/Table/Table cell',
  parameters: { spec: { source: 'specs/gateway/table-cell.pdf', version: '2026-12-22' } },
  component: TableCell,
} satisfies Meta<typeof TableCell>;
export default meta;
type Story = StoryObj<{ type: CellType }>;

export const Guidelines: Story = {
  tags: ['guidelines'],
  parameters: { layout: 'fullscreen' },
  render: () => <TableCellGuidelines />,
};

export const Playground: Story = {
  args: { type: 'identity' },
  argTypes: { type: { control: 'select', options: types } },
  parameters: { layout: 'centered' },
  render: ({ type }) => <TableCell key={type} type={type} label="Value for Priya R." {...sample[type]} />,
};
