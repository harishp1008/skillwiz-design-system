import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { FilterChips, type FilterChipOption } from './FilterChips';
import { FilterChipsGuidelines } from './docs/FilterChipsGuidelines';

type PlaygroundArgs = { multiple: boolean; size: 'sm' | 'md'; showCounts: boolean; disabled: boolean };

const meta = {
  title: 'Gateway/Components/Filter chips',
  parameters: { spec: { source: 'specs/gateway/filter-chips.pdf', version: '2026-12-21' } },
  component: FilterChips,
} satisfies Meta<typeof FilterChips>;
export default meta;
type Story = StoryObj<PlaygroundArgs>;

/** The full Filter chips page: anatomy, variants, sizes, states, behaviour, choosing between chips, tabs and select, in context, usage, accessibility, foundations and tokens. */
export const Guidelines: Story = {
  tags: ['guidelines'], // hides the addon panel (see .storybook/manager.ts)
  parameters: { layout: 'fullscreen' },
  render: () => <FilterChipsGuidelines />,
};

const TYPE: FilterChipOption[] = [
  { value: 'all', label: 'All', count: 24 },
  { value: 'practice', label: 'Practice', count: 18 },
  { value: 'exams', label: 'Exams', count: 6 },
];
const LEVEL: FilterChipOption[] = [
  { value: 'easy', label: 'Easy', count: 412 },
  { value: 'medium', label: 'Medium', count: 538 },
  { value: 'hard', label: 'Hard', count: 298 },
];

function Live({ multiple, size, showCounts, disabled }: PlaygroundArgs) {
  const [one, setOne] = useState('all');
  const [many, setMany] = useState<string[]>([]);
  return multiple ? (
    <FilterChips key="m" multiple aria-label="Filter by difficulty" options={LEVEL} value={many} onChange={(v) => setMany(v as string[])} onClear={() => setMany([])} size={size} showCounts={showCounts} disabled={disabled} />
  ) : (
    <FilterChips key="s" aria-label="Filter by type" options={TYPE} value={one} onChange={(v) => setOne(v as string)} size={size} showCounts={showCounts} disabled={disabled} />
  );
}

export const Playground: Story = {
  args: { multiple: false, size: 'md', showCounts: true, disabled: false },
  argTypes: {
    multiple: { control: 'boolean', description: 'Any number on, each with a tick. Off: single-select, where something is always on.' },
    size: { control: 'inline-radio', options: ['md', 'sm'] },
    showCounts: { control: 'boolean' },
    disabled: { control: 'boolean', description: 'Only while the list is loading the first time.' },
  },
  render: (args) => <Live {...args} />,
};
