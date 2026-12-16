import { SpecForCode } from '../../shared/docs/SpecForCode';

export function TextareaSpec() {
  return (
    <SpecForCode
      sourceLabel="Textarea source"
      sourcePath="gateway/components/Textarea"
      code={`import { Textarea } from '@/components';

<Textarea label="Instruction" optional placeholder="e.g. Read the series carefully before you answer" helper="Shown above the question" value={text} onChange={(e) => setText(e.target.value)} />
<Textarea label="Model answer" limit={150} countBy="words" value={answer} onChange={(e) => setAnswer(e.target.value)} />
<Textarea label="Feedback for this student" rows={6} placeholder="What went well, and one thing to work on" />`}
      props={[
        { prop: 'label', type: 'string', notes: 'Always visible above the field, tied with a real label for. Never only a placeholder.' },
        { prop: 'rows', type: 'number', notes: 'Lines at the start. Default 3 (84 tall); 6 for fields where long answers are expected.' },
        { prop: 'maxRows', type: 'number', notes: 'Lines before it scrolls inside. Default 8 (184 tall). It grows by itself; there is no drag handle.' },
        { prop: 'limit', type: 'number', notes: 'Shows a counter only when there is a real limit. There is no maxlength: text over the limit is kept, shows the error and blocks save.' },
        { prop: 'countBy', type: "'characters' | 'words'", notes: 'Characters for short fields with a storage limit; words for answers marked by length. Default characters.' },
        { prop: 'helper', type: 'string', notes: 'Below the field: where the text shows. An error replaces it.' },
        { prop: 'error', type: 'string', notes: 'Message in red with an icon. Over the limit the component shows “Shorten to N characters” itself.' },
        { prop: 'optional', type: 'boolean', notes: 'Adds “(optional)” to the label in regular weight. Optional is marked; required isn’t.' },
        { prop: 'disabled / readOnly', type: 'boolean', notes: 'Disabled has a slate 100 fill and the helper says why. Read-only is slate 50, selectable, in tab order.' },
        { prop: 'value / defaultValue / onChange / placeholder', type: 'native textarea props', notes: 'Passed to the real <textarea>. The placeholder gives an example, never the instruction.' },
        { prop: 'forceState', type: "'hover' | 'focus'", notes: 'Documentation only: draws hover or focus without the pointer or keyboard.' },
      ]}
    />
  );
}
