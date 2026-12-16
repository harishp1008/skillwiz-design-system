import type { Meta, StoryObj } from '@storybook/react-vite';
import { Textarea, type TextareaCountBy } from './Textarea';
import { TextareaGuidelines } from './docs/TextareaGuidelines';

type PlaygroundArgs = {
  label: string;
  state: 'empty' | 'hover' | 'focused' | 'filled' | 'error' | 'disabled' | 'read-only';
  rows: number;
  maxRows: number;
  limit: number;
  countBy: TextareaCountBy;
  helper: string;
  placeholder: string;
  optional: boolean;
};

const meta = {
  title: 'Gateway/Components/Textarea',
  parameters: { spec: { source: 'specs/gateway/textarea.pdf', version: '2026-12-16' } },
  component: Textarea,
} satisfies Meta<typeof Textarea>;
export default meta;
type Story = StoryObj<PlaygroundArgs>;

/** The full Textarea page: anatomy, height, counters, states, choosing between Textarea and the Rich-text editor, context, usage, accessibility, foundations and tokens. */
export const Guidelines: Story = {
  tags: ['guidelines'], // hides the addon panel (see .storybook/manager.ts)
  parameters: { layout: 'fullscreen' },
  render: () => <TextareaGuidelines />,
};

export const Playground: Story = {
  args: { label: 'Instruction', state: 'empty', rows: 3, maxRows: 8, limit: 200, countBy: 'characters', helper: 'Shown above the question', placeholder: 'e.g. Read the series carefully before you answer', optional: true },
  argTypes: {
    label: { control: 'text' },
    state: { control: 'select', options: ['empty', 'hover', 'focused', 'filled', 'error', 'disabled', 'read-only'] },
    rows: { control: { type: 'number', min: 1, max: 12 }, description: 'Lines at the start. Default 3.' },
    maxRows: { control: { type: 'number', min: 1, max: 20 }, description: 'Lines before it scrolls. Default 8.' },
    limit: { control: 'number', description: 'Zero hides the counter.' },
    countBy: { control: 'inline-radio', options: ['characters', 'words'] },
    helper: { control: 'text', description: 'An error replaces it.' },
    placeholder: { control: 'text', description: 'An example, never the instruction.' },
    optional: { control: 'boolean' },
  },
  render: ({ state, limit, ...a }) => (
    <div style={{ width: 320 }}>
      <Textarea
        key={state}
        {...a}
        limit={limit || undefined}
        defaultValue={state === 'filled' || state === 'read-only' || state === 'disabled' ? 'Read the series carefully before you answer.' : state === 'error' ? 'Read the series carefully.' : ''}
        error={state === 'error' ? 'Write an instruction' : undefined}
        disabled={state === 'disabled'}
        readOnly={state === 'read-only'}
        forceState={state === 'hover' ? 'hover' : state === 'focused' ? 'focus' : undefined}
      />
    </div>
  ),
};
