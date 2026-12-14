import type { Meta, StoryObj } from '@storybook/react-vite';
import { Accordion, Disclosure, DisclosureCard } from './Disclosure';
import { DisclosureGuidelines } from './docs/DisclosureGuidelines';

type PlaygroundArgs = {
  variant: 'row accordion' | 'card' | 'inline';
  state: 'default' | 'hover' | 'focus' | 'open' | 'disabled';
  exclusive: boolean;
  rows: number;
  marker: boolean;
  value: boolean;
  headingLevel: 2 | 3 | 4;
};

const meta = {
  title: 'Gateway/Components/Disclosure',
  parameters: { spec: { source: 'specs/gateway/disclosure-accordion.pdf', version: '2026-12-14' } },
  component: Accordion,
} satisfies Meta<typeof Accordion>;
export default meta;
type Story = StoryObj<PlaygroundArgs>;

/** The full Disclosure / Accordion page: anatomy, variants, states, size and spacing, patterns, usage, placement, accessibility, foundations and tokens. */
export const Guidelines: Story = {
  tags: ['guidelines'], // hides the addon panel (see .storybook/manager.ts)
  parameters: { layout: 'fullscreen' },
  render: () => <DisclosureGuidelines />,
};

const SUBJECTS = [
  { label: 'Quantitative Aptitude', value: 6, marker: 'var(--gw-color-violet-800)' },
  { label: 'Logical Reasoning', value: 4, marker: 'var(--gw-color-paper-blue-800)' },
  { label: 'Verbal Ability', value: 3, marker: 'var(--gw-color-paper-green-800)' },
  { label: 'Data Interpretation', value: 2, marker: 'var(--gw-color-paper-pink-800)' },
  { label: 'General Awareness', value: 2, marker: 'var(--gw-color-amber-600)' },
  { label: 'Computer Science', value: 5, marker: 'var(--gw-color-teal-600)' },
];
const aiText = 'Strong on loops and conditions. Two answers missed edge cases with empty input; try the practice set on input checks.';

function Live({ variant, state, exclusive, rows, marker, value, headingLevel }: PlaygroundArgs) {
  const forced = state === 'hover' || state === 'focus' ? state : undefined;
  const open = state === 'open';
  const disabled = state === 'disabled';
  if (variant === 'card') {
    return (
      <div style={{ width: 420 }}>
        <DisclosureCard
          key={String(open)}
          title="4 question types"
          meta="No marks lost for wrong answers"
          chips={[{ label: 'MCQ', value: '+1' }, { label: 'Coding', value: '+0' }, { label: 'Fill in the blanks', value: '+1' }]}
          defaultOpen={open}
          forceState={forced}
        >
          MCQ +1 · Coding +0 · Fill in the blanks +1
        </DisclosureCard>
      </div>
    );
  }
  if (variant === 'inline') {
    return (
      <div style={{ width: 360 }}>
        <Disclosure key={String(open)} label="Show the AI review" openLabel="Hide the AI review" defaultOpen={open} disabled={disabled} forceState={forced}>{aiText}</Disclosure>
      </div>
    );
  }
  const items = SUBJECTS.slice(0, rows).map((r, i) => ({
    id: String(i),
    label: r.label,
    value: value ? r.value : undefined,
    marker: marker ? r.marker : undefined,
    content: `${r.label}: ${r.value} questions.`,
    disabled: disabled && i === 0,
    forceState: i === 0 ? forced : undefined,
  }));
  return (
    <div style={{ width: 380 }}>
      <Accordion key={`${open}-${exclusive}`} items={items} exclusive={exclusive} defaultOpen={open ? ['0'] : []} headingLevel={headingLevel} />
    </div>
  );
}

/** Every variant and state in one place. Hover and focus are drawn without the pointer; use Tab and the arrow keys to try the real thing. */
export const Playground: Story = {
  args: { variant: 'row accordion', state: 'default', exclusive: false, rows: 4, marker: true, value: true, headingLevel: 3 },
  argTypes: {
    variant: { control: 'inline-radio', options: ['row accordion', 'card', 'inline'] },
    state: { control: 'select', options: ['default', 'hover', 'focus', 'open', 'disabled'], description: 'Row accordion: the first row. Disabled only when the content isn’t ready yet.' },
    exclusive: { control: 'boolean', description: 'One open at a time. Only when two open panels wouldn’t fit.' },
    rows: { control: { type: 'range', min: 2, max: 6, step: 1 }, description: 'Row accordion only.' },
    marker: { control: 'boolean', description: 'Leading 10px dot. Row accordion only.' },
    value: { control: 'boolean', description: 'Summary value. Row accordion only.' },
    headingLevel: { control: 'inline-radio', options: [2, 3, 4], description: 'Heading wrapped around each row trigger.' },
  },
  parameters: { layout: 'centered' },
  render: (args) => <Live {...args} />,
};
