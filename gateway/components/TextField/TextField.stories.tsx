import type { Meta, StoryObj } from '@storybook/react-vite';
import { TextField, type TextFieldSize, type TextFieldTrailing } from './TextField';
import { TextFieldGuidelines } from './docs/TextFieldGuidelines';

type PlaygroundArgs = {
  label: string;
  size: TextFieldSize;
  state: 'default' | 'hover' | 'focused' | 'filled' | 'error' | 'error · focused' | 'disabled' | 'read-only';
  helper: string;
  error: string;
  leadingIcon: 'none' | 'mail' | 'user';
  trailing: TextFieldTrailing;
  prefix: string;
  suffix: string;
  maxLength: number;
  optional: boolean;
};

const meta = {
  title: 'Gateway/Components/Text field',
  parameters: { spec: { source: 'specs/gateway/text-field.pdf', version: '2026-12-15' } },
  component: TextField,
} satisfies Meta<typeof TextField>;
export default meta;
type Story = StoryObj<PlaygroundArgs>;

/** The full Text field page: anatomy, sizes, variants, states, validation, context, usage, accessibility, foundations and tokens. */
export const Guidelines: Story = {
  tags: ['guidelines'], // hides the addon panel (see .storybook/manager.ts)
  parameters: { layout: 'fullscreen' },
  render: () => <TextFieldGuidelines />,
};

export const Playground: Story = {
  args: { label: 'Assessment name', size: 'md', state: 'default', helper: 'Students see this name', error: 'Give the assessment a name', leadingIcon: 'none', trailing: 'clear', prefix: '', suffix: '', maxLength: 60, optional: false },
  argTypes: {
    label: { control: 'text' },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'], description: 'Never mix sizes in one form.' },
    state: { control: 'select', options: ['default', 'hover', 'focused', 'filled', 'error', 'error · focused', 'disabled', 'read-only'] },
    helper: { control: 'text', description: 'An error replaces it.' },
    error: { control: 'text', description: 'Shown in the error states.' },
    leadingIcon: { control: 'inline-radio', options: ['none', 'mail', 'user'] },
    trailing: { control: 'inline-radio', options: ['clear', 'reveal', 'none'], description: 'Clear shows once there is text. One trailing element at a time.' },
    prefix: { control: 'text' },
    suffix: { control: 'text' },
    maxLength: { control: 'number', description: 'Shows the counter. Turns red when over.' },
    optional: { control: 'boolean' },
  },
  parameters: { layout: 'centered' },
  render: ({ state, error, leadingIcon, prefix, suffix, maxLength, helper, ...rest }) => {
    const inError = state === 'error' || state === 'error · focused';
    const filled = state === 'filled' || state === 'disabled' || state === 'read-only';
    return (
      <div style={{ width: 360 }}>
        <TextField
          {...rest}
          key={`${state}-${rest.size}-${rest.trailing}`}
          placeholder="e.g. Number Series · Practice 1"
          defaultValue={state === 'read-only' ? 'Q-0019' : filled ? 'Number Series · Practice 1' : state === 'error · focused' ? 'N' : ''}
          leadingIcon={leadingIcon === 'none' ? undefined : leadingIcon}
          prefix={prefix || undefined}
          suffix={suffix || undefined}
          maxLength={maxLength || undefined}
          helper={helper}
          error={inError ? error : undefined}
          disabled={state === 'disabled'}
          readOnly={state === 'read-only'}
          forceState={state === 'hover' ? 'hover' : state === 'focused' || state === 'error · focused' ? 'focus' : undefined}
        />
      </div>
    );
  },
};
