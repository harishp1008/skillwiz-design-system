import type { Meta, StoryObj } from '@storybook/react-vite';
import { CodeEditor, type CodeEditorVariant } from './CodeEditor';
import { CodeEditorGuidelines } from './docs/CodeEditorGuidelines';

type PlaygroundArgs = {
  variant: CodeEditorVariant;
  state: 'default' | 'focused' | 'starter code' | 'error on a line' | 'disabled';
  autocomplete: boolean;
};

const meta = {
  title: 'Gateway/Domain/Code editor',
  parameters: { spec: { source: 'specs/gateway/code-editor.pdf', version: '2026-12-16' } },
  component: CodeEditor,
} satisfies Meta<typeof CodeEditor>;
export default meta;
type Story = StoryObj<PlaygroundArgs>;

/** The full Code editor page: anatomy, variants, syntax colours, states, behaviour, context, usage, accessibility, foundations and tokens. */
export const Guidelines: Story = {
  tags: ['guidelines'], // hides the addon panel (see .storybook/manager.ts)
  parameters: { layout: 'fullscreen' },
  render: () => <CodeEditorGuidelines />,
};

const PY = 'def nth_term(n):\n    # gaps grow by 2: 2, 4, 6, 8 …\n    return n * (n + 1)\n\nprint(nth_term(5))';
const STARTER_PY = 'def nth_term(n):\n    # write your code here\n    pass';
const BAD_C = '#include <stdio.h>\n\nint main() {\n    int n, sum = 0;\n    scanf("%d", &n);\n    for (int i = 0; i < n; i++) {\n        int x; scanf("%d", &x);\n        if (x % 2 == 0) sum += x\n    }\n}';

export const Playground: Story = {
  args: { variant: 'author', state: 'default', autocomplete: false },
  argTypes: {
    variant: { control: 'inline-radio', options: ['author', 'student', 'readOnly'] },
    state: { control: 'select', options: ['default', 'focused', 'starter code', 'error on a line', 'disabled'] },
    autocomplete: { control: 'boolean', description: 'Off in tests by default (proposal; product to confirm). Reserved: suggestions are not built yet.' },
  },
  render: ({ variant, state, autocomplete }) => {
    const c = state === 'error on a line';
    return (
      <div style={{ width: 560 }}>
        <CodeEditor
          key={`${variant}-${state}`}
          variant={variant}
          languages={c || variant === 'student' ? [{ id: 'c', label: 'C · GCC 11' }] : [{ id: 'python', label: 'Python', result: 'pass' }, { id: 'java', label: 'Java', result: 'none' }]}
          defaultValue={c ? { c: BAD_C } : { python: state === 'starter code' ? STARTER_PY : PY, java: '' }}
          starter={{ python: STARTER_PY }}
          errors={c ? [{ line: 8, message: 'expected ; before }' }] : []}
          status={state === 'disabled' ? 'Submitted' : c ? '1 compile error' : 'Saved'}
          statusLeft={state === 'disabled' ? 'Time is up' : undefined}
          disabled={state === 'disabled'}
          forceState={state === 'focused' ? 'focus' : undefined}
          autocomplete={autocomplete}
        />
      </div>
    );
  },
};
