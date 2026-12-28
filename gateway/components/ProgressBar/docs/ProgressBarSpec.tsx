import { SpecForCode } from '../../shared/docs/SpecForCode';

export function ProgressBarSpec() {
  return (
    <SpecForCode
      sourceLabel="Progress bar source"
      sourcePath="gateway/components/ProgressBar"
      code={`import { ProgressBar } from '@/components/ProgressBar';

// Label above, small: the normal layout
<ProgressBar label="Week 2 of 9" value={0.22} valueText="22%" />

// With a target
<ProgressBar size="medium" label="Placement readiness" value={39 / 75} valueText="39 / 75"
  target={60 / 75} helperText="21 points to your target of 60" />

// Before and after
<ProgressBar label="Personal readiness" previousValue={0.2} value={0.24} valueText="20% to 24%"
  helperText="This check added 4%" />

// Value beside, in a table cell
<ProgressBar ariaLabel="Progress" value={0.64} valueText="64%" valuePlacement="beside" />

// Total not known
<ProgressBar isIndeterminate label="Checking your file" valueText="Working…" />`}
      props={[
        { prop: 'value', type: 'number', notes: 'From 0 to 1.' },
        { prop: 'valueText', type: 'string', notes: 'Required. Whole numbers, rounded down.' },
        { prop: 'appearance', type: "'default' | 'success' | 'neutral' | 'warning' | 'inverse'", notes: 'Default turns into success at 1. Neutral uses meter.' },
        { prop: 'other props', type: 'see Properties', notes: 'Full list in Properties.' },
      ]}
    />
  );
}
