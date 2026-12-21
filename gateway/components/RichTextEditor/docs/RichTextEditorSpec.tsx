import { SpecForCode } from '../../shared/docs/SpecForCode';

export function RichTextEditorSpec() {
  return (
    <SpecForCode
      sourceLabel="Rich-text editor source"
      sourcePath="gateway/components/RichTextEditor"
      code={`import { RichTextEditor } from '@/components';

<RichTextEditor label="Question" placeholder="Type the question students will see" value={html} onChange={setHtml} />
<RichTextEditor label="Option A" size="compact" value={optionHtml} onChange={setOptionHtml} />
<RichTextEditor label="Model answer" wordLimit={150} helper="Graders compare answers to this" />
<RichTextEditor label="Question" error="Write the question before saving" />
<RichTextEditor label="Question" disabled helper="Locked: 1,240 students have attempted this" />
<RichTextEditor label="Question" readOnly helper="Shared from Question Bank · view only" value={html} />`}
      props={[
        { prop: 'label', type: 'string', notes: 'Always visible above the field, 13/16 medium, like Text field. Names the textbox.' },
        { prop: 'size', type: "'full' | 'compact'", notes: 'Full: toolbar 44, content min 140, all seven tools. Compact: toolbar 36, content min 64, toolbar only while focused, no image or table. Default full.' },
        { prop: 'tools', type: "('bold' | 'italic' | 'list' | 'maths' | 'code' | 'image' | 'table')[]", notes: 'Which of the seven tools to show. Compact never shows image or table.' },
        { prop: 'helper', type: 'string', notes: '12/16 below, same rules as Text field. When disabled, say why.' },
        { prop: 'error', type: 'string', notes: 'Red border, message below. Show it on save, not while typing.' },
        { prop: 'wordLimit', type: 'number', notes: 'Shows the word count on the right, “16 / 150 words”. Only where a limit applies (descriptive answers).' },
        { prop: 'disabled', type: 'boolean', notes: 'Slate 100 fill, tools greyed. Helper says why.' },
        { prop: 'readOnly', type: 'boolean', notes: 'No toolbar; the text stays selectable.' },
        { prop: 'value', type: 'string (HTML)', notes: 'The content as HTML. A maths chip is a span with data-latex.' },
        { prop: 'onChange', type: '(html: string) => void', notes: 'Called with the new HTML on every edit.' },
        { prop: 'placeholder', type: 'string', notes: 'Slate 500. Says what goes here.' },
      ]}
    />
  );
}
