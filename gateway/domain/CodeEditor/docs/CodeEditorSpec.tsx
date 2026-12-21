import { SpecForCode } from '../../../components/shared/docs/SpecForCode';

export function CodeEditorSpec() {
  return (
    <SpecForCode
      sourceLabel="Code editor source"
      sourcePath="gateway/domain/CodeEditor"
      code={`import { CodeEditor } from '@/domain';

// Author: a tab per language with a status dot, Copy from, full screen.
<CodeEditor
  variant="author"
  languages={[{ id: 'python', label: 'Python', result: 'pass' }, { id: 'java', label: 'Java', result: 'none' }]}
  value={solutions}
  onChange={(language, code) => setSolutions((s) => ({ ...s, [language]: code }))}
  status="Python passes 6/6 · Java not written yet"
/>

// Student: language picker, reset to the starter, Run code with Ctrl ↵.
<CodeEditor variant="student" languages={[{ id: 'c', label: 'C · GCC 11' }]} starter={{ c: starterC }} onRun={run} status="Saved" errors={[{ line: 8, message: 'expected ; before }' }]} />

// Viewing a submission or the starter a student will see.
<CodeEditor variant="readOnly" languages={[{ id: 'python', label: 'Python' }]} defaultValue={{ python: code }} status="View only" />`}
      props={[
        { prop: 'variant', type: "'author' | 'student' | 'readOnly'", notes: 'Author: language tabs, Copy from, full screen. Student: language picker, reset, Run code. Read-only: no header, no caret, slate 50. Default author.' },
        { prop: 'languages', type: '{ id, label, result? }[]', notes: 'One entry per language. result is pass (green dot), fail (red) or none (grey, not written); it is part of the tab’s accessible name.' },
        { prop: 'language / onLanguageChange', type: 'string / (id) => void', notes: 'The language being edited. Each language keeps its own code; switching never clears.' },
        { prop: 'value / defaultValue', type: 'Record<string, string>', notes: 'The code of each language, by language id.' },
        { prop: 'onChange', type: '(language, code) => void', notes: 'Called as you type. Autosave from here and say “Saving…” or “Saved” in status.' },
        { prop: 'starter', type: 'Record<string, string>', notes: 'What Reset brings back, for the current language only.' },
        { prop: 'copyFrom', type: 'string', notes: 'Author only: the language whose solution Copy from copies. Default: the first language.' },
        { prop: 'onRun', type: '() => void', notes: 'Run code button and Ctrl/⌘ ↵. Results belong to the Code console (A-T30).' },
        { prop: 'status / statusLeft', type: 'ReactNode', notes: 'Right of the status bar: one line about the code (passes, saved, errors). Left defaults to Ln, Col and indent, or the language when read-only.' },
        { prop: 'errors', type: '{ line, message }[]', notes: 'A red dot in the gutter, a red line tint, a wavy underline, and the message under the code in words.' },
        { prop: 'autocomplete', type: 'boolean', notes: 'Off in tests by default (proposal; product to confirm), on for trainers. Reserved: suggestions are not built yet.' },
        { prop: 'disabled', type: 'boolean', notes: 'Slate 50, code greyed. Put the reason in the status bar (“Time is up · Submitted”).' },
        { prop: 'forceState / caret / selection / startLine / minHeight', type: 'documentation only', notes: 'Draw the focused frame, a caret, a selection, a first line number and a shorter least height without input.' },
      ]}
    />
  );
}
