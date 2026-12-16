import { SpecForCode } from '../../shared/docs/SpecForCode';

export function SwitchSpec() {
  return (
    <SpecForCode
      sourceLabel="Switch source"
      sourcePath="gateway/components/Switch"
      code={`import { Switch } from '@/components';

<Switch label="Shuffle questions" description="Each student gets the questions in a different order" checked={shuffle} onChange={setShuffle} />
<Switch label="Timer per section" description="Needs 2 or more sections" disabled />
<Switch label="Notify students" showStateText checked={notify} onChange={setNotify} />
<Switch size="sm" labelPosition="end" label="Case sensitive" checked={caseSensitive} onChange={setCaseSensitive} />
<Switch label="Allow going back" saving checked={back} />`}
      props={[
        { prop: 'label', type: 'ReactNode', notes: 'Names the setting, not the action: “Shuffle questions”, not “Turn on shuffle”. Never a negative: off must not mean on.' },
        { prop: 'description', type: 'ReactNode', notes: 'Optional 12/16 slate 600 line. Says what happens when it is on, or why a disabled switch is disabled. Wired with aria-describedby.' },
        { prop: 'checked / defaultChecked', type: 'boolean', notes: 'Controlled or uncontrolled. On means it is happening.' },
        { prop: 'onChange', type: '(checked: boolean) => void', notes: 'Called with the new value as soon as the row is clicked or Space / Enter is pressed. It takes effect straight away.' },
        { prop: 'size', type: "'sm' | 'md'", notes: 'M 36 × 20 for settings lists and dialogs; S 28 × 16 inside answer rows and table cells. Default md.' },
        { prop: 'labelPosition', type: "'start' | 'end'", notes: 'Start: label left, switch right, the default in settings lists. End: switch first, only in short inline rows.' },
        { prop: 'showStateText', type: 'boolean', notes: 'Adds “On / Off” only where colour and position alone are a risk (projected screens, very long lists).' },
        { prop: 'saving', type: 'boolean', notes: 'While a remote save runs: spinner in the thumb, row inert, aria-busy. If the save fails, flip checked back and show an error toast.' },
        { prop: 'disabled', type: 'boolean', notes: 'Slate 200 track off, violet 200 on, label slate 400. The description says why.' },
        { prop: 'forceState', type: "'hover' | 'focus'", notes: 'Documentation only: draws hover or focus without the pointer or keyboard.' },
      ]}
    />
  );
}
