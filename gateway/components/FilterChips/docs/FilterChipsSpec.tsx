import { SpecForCode } from '../../shared/docs/SpecForCode';

export function FilterChipsSpec() {
  return (
    <SpecForCode
      sourceLabel="Filter chips source"
      sourcePath="gateway/components/FilterChips"
      code={`import { FilterChips } from '@/components';

// Single-select: the main split. “All” first and on by default; something is always on.
<FilterChips
  aria-label="Filter by type"
  options={[{ value: 'all', label: 'All', count: 24 }, { value: 'practice', label: 'Practice', count: 18 }, { value: 'exams', label: 'Exams', count: 6 }]}
  value={type}
  onChange={(v) => setType(v as string)}
/>

// Multi-select: facets. Any number on, each with a tick; “Clear” appears once one is on.
<FilterChips
  multiple
  aria-label="Filter by difficulty"
  options={[{ value: 'easy', label: 'Easy', count: 412 }, { value: 'medium', label: 'Medium', count: 538 }, { value: 'hard', label: 'Hard', count: 298 }]}
  value={levels}
  onChange={(v) => setLevels(v as string[])}
  onClear={() => setLevels([])}
/>

// Without counts, and the small size for panels and dialogs.
<FilterChips size="sm" showCounts={false} aria-label="Filter by date" options={dateRanges} value={range} onChange={(v) => setRange(v as string)} />`}
      props={[
        { prop: 'options', type: '{ value, label, count? }[]', notes: 'Fixed order the team sets (All, then the most used). Never re-sorted by count. Each count is what the person would see after tapping it, given the other filters.' },
        { prop: 'value', type: 'string | string[]', notes: 'Single-select: the chip that is on. Multi-select: the chips that are on; none on means no filter.' },
        { prop: 'onChange', type: '(value: string | string[]) => void', notes: 'Gives the chosen value (single) or the chips that are on (multi). Update the list in place, under 300ms, and put the selection in the address.' },
        { prop: 'multiple', type: 'boolean', notes: 'Any number on, with a tick. Default single-select, where picking another chip turns the last one off and something is always on.' },
        { prop: 'size', type: "'sm' | 'md'", notes: 'md is 36 tall, on pages. sm is 28 tall, inside panels, dialogs and the Genie rail; pointer-only. Default md.' },
        { prop: 'showCounts', type: 'boolean', notes: 'Default true. Leave counts out only when they would cost a slow query or never change the decision (date ranges).' },
        { prop: 'aria-label', type: 'string', notes: 'Names the group: “Filter by type”. Each chip is a button with aria-pressed inside role="group".' },
        { prop: 'onClear', type: '() => void', notes: 'Multi-select: “Clear” shows once a chip is on and calls this.' },
        { prop: 'disabled', type: 'boolean', notes: 'Only while the list is loading the first time.' },
        { prop: 'FilterChip · forceState', type: "'hover' | 'focus'", notes: 'Documentation only: one chip drawn in hover or focus without the pointer or keyboard.' },
      ]}
    />
  );
}
