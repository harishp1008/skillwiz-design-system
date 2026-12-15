import type { Meta, StoryObj } from '@storybook/react-vite';
import { Select, type SelectOption } from './Select';
import { SelectGuidelines } from './docs/SelectGuidelines';

type PlaygroundArgs = {
  variant: 'pill' | 'bar' | 'field';
  state: 'default' | 'hover' | 'focus' | 'open' | 'applied' | 'disabled' | 'error';
  menu: 'short list' | 'long list with search' | 'loading';
  prefix: string;
  label: string;
};

const meta = {
  title: 'Gateway/Components/Select',
  parameters: { spec: { source: 'specs/gateway/select.pdf', version: '2026-12-14' } },
  component: Select,
} satisfies Meta<typeof Select>;
export default meta;
type Story = StoryObj<PlaygroundArgs>;

/** The full Select page: anatomy, variants, states, menu, size and spacing, patterns, usage, placement, accessibility, foundations and tokens. */
export const Guidelines: Story = {
  tags: ['guidelines'], // hides the addon panel (see .storybook/manager.ts)
  parameters: { layout: 'fullscreen' },
  render: () => <SelectGuidelines />,
};

const SHORT: SelectOption[] = [
  { value: 'newest', label: 'Newest' }, { value: 'oldest', label: 'Oldest' }, { value: 'shortest', label: 'Shortest first' }, { value: 'most', label: 'Most questions' },
];
const LONG: SelectOption[] = [
  'All subjects', 'Artificial Intelligence', 'Basic Coding', 'Calculus 1', 'Data Structure', 'Embedded Systems', 'Excel', 'Operating Systems', 'Physics',
].map((label, i) => ({ value: String(i), label, count: [58, 4, 9, 6, 7, 3, 2, 5, 8][i] }));

function Live({ variant, state, menu, prefix, label }: PlaygroundArgs) {
  const options = menu === 'long list with search' ? LONG : menu === 'loading' ? [] : SHORT;
  const first = options[0]?.value;
  const applied = state === 'applied' && variant === 'pill';
  const value = state === 'error' ? undefined : applied ? options[1]?.value : variant === 'field' && state === 'default' ? undefined : first;
  return (
    <div style={{ minHeight: 360, width: variant === 'field' ? 320 : undefined, paddingBottom: 280 }}>
      <Select
        key={`${variant}-${state}-${menu}`}
        variant={variant}
        prefix={variant === 'pill' ? prefix : undefined}
        label={variant === 'field' ? label : undefined}
        placeholder="Choose one"
        options={options}
        defaultValue={value}
        neutralValue={variant === 'pill' ? first : undefined}
        loading={menu === 'loading'}
        defaultOpen={state === 'open'}
        forceState={state === 'hover' || state === 'focus' ? state : undefined}
        disabled={state === 'disabled'}
        error={state === 'error' && variant === 'field' ? 'Pick one to continue' : undefined}
        helper={variant === 'field' && state === 'default' ? 'You can change it any time.' : undefined}
      />
    </div>
  );
}

/** Every variant and state. Open one to try the menu: ↑ ↓, Home, End, typing a letter, Enter and Esc all work. */
export const Playground: Story = {
  args: { variant: 'pill', state: 'default', menu: 'short list', prefix: 'Sort:', label: 'Target role' },
  argTypes: {
    variant: { control: 'inline-radio', options: ['pill', 'bar', 'field'] },
    state: { control: 'select', options: ['default', 'hover', 'focus', 'open', 'applied', 'disabled', 'error'], description: 'Applied is pill only. Error is field only.' },
    menu: { control: 'inline-radio', options: ['short list', 'long list with search', 'loading'], description: 'Over 7 options adds search. Loading shows skeleton rows after 300 ms.' },
    prefix: { control: 'text', description: 'Pill only.' },
    label: { control: 'text', description: 'Field only.' },
  },
  parameters: { layout: 'centered' },
  render: (args) => <Live {...args} />,
};
