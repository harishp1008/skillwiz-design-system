import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { RichTextEditor, type RichTextSize } from './RichTextEditor';
import { RichTextEditorGuidelines } from './docs/RichTextEditorGuidelines';

type PlaygroundArgs = {
  size: RichTextSize;
  state: 'empty' | 'hover' | 'focused' | 'error' | 'disabled' | 'read-only';
  label: string;
  wordLimit: number;
  helper: string;
};

const meta = {
  title: 'Gateway/Components/Rich-text editor',
  parameters: { spec: { source: 'specs/gateway/rich-text-editor.pdf', version: '2026-12-16' } },
  component: RichTextEditor,
} satisfies Meta<typeof RichTextEditor>;
export default meta;
type Story = StoryObj<PlaygroundArgs>;

/** The full Rich-text editor page: anatomy, sizes, field states, toolbar, inserts, content styles, context, usage, accessibility, foundations and tokens. */
export const Guidelines: Story = {
  tags: ['guidelines'], // hides the addon panel (see .storybook/manager.ts)
  parameters: { layout: 'fullscreen' },
  render: () => <RichTextEditorGuidelines />,
};

const SAMPLE = 'What comes next in the series <b>3, 8, 15, 24, 35, …</b>?';

function Live({ size, state, label, wordLimit, helper }: PlaygroundArgs) {
  const [html, setHtml] = useState(state === 'empty' || state === 'hover' || state === 'error' ? '' : SAMPLE);
  return (
    <div style={{ width: 560 }}>
      <RichTextEditor
        key={state}
        label={label}
        size={size}
        value={html}
        onChange={setHtml}
        placeholder="Type the question students will see"
        helper={state === 'error' ? undefined : state === 'disabled' ? 'Locked: 1,240 students have attempted this' : state === 'read-only' ? 'Shared from Question Bank · view only' : helper || undefined}
        error={state === 'error' ? 'Write the question before saving' : undefined}
        wordLimit={wordLimit > 0 ? wordLimit : undefined}
        disabled={state === 'disabled'}
        readOnly={state === 'read-only'}
        forceState={state === 'hover' ? 'hover' : state === 'focused' ? 'focus' : undefined}
        forceToolbar={state === 'focused' && size === 'compact'}
      />
    </div>
  );
}

export const Playground: Story = {
  args: { size: 'full', state: 'empty', label: 'Question', wordLimit: 0, helper: '' },
  argTypes: {
    size: { control: 'inline-radio', options: ['full', 'compact'], description: 'Full for question text and model answers; compact for options, match pairs and blank hints.' },
    state: { control: 'select', options: ['empty', 'hover', 'focused', 'error', 'disabled', 'read-only'], description: 'Only focus and error change the border colour. Type in it: the tools are live.' },
    label: { control: 'text' },
    wordLimit: { control: { type: 'number', min: 0, step: 10 }, description: 'Shows the word count. 0 for none.' },
    helper: { control: 'text' },
  },
  parameters: { layout: 'centered' },
  render: (args) => <Live {...args} />,
};
