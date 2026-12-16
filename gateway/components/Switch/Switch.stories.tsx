import type { Meta, StoryObj } from '@storybook/react-vite';
import { Switch, type SwitchLabelPosition, type SwitchSize } from './Switch';
import { SwitchGuidelines } from './docs/SwitchGuidelines';

type PlaygroundArgs = {
  label: string;
  description: string;
  size: SwitchSize;
  labelPosition: SwitchLabelPosition;
  state: 'off' | 'on' | 'hover · off' | 'hover · on' | 'focused' | 'saving' | 'disabled · off' | 'disabled · on';
  showStateText: boolean;
};

const meta = {
  title: 'Gateway/Components/Switch',
  parameters: { spec: { source: 'specs/gateway/switch.pdf', version: '2026-12-16' } },
  component: Switch,
} satisfies Meta<typeof Switch>;
export default meta;
type Story = StoryObj<PlaygroundArgs>;

/** The full Switch page: anatomy, sizes, states, layouts, choosing between switch, checkbox and radio, context, usage, accessibility, foundations and tokens. */
export const Guidelines: Story = {
  tags: ['guidelines'], // hides the addon panel (see .storybook/manager.ts)
  parameters: { layout: 'fullscreen' },
  render: () => <SwitchGuidelines />,
};

export const Playground: Story = {
  args: { label: 'Shuffle questions', description: 'Each student gets the questions in a different order', size: 'md', labelPosition: 'start', state: 'off', showStateText: false },
  argTypes: {
    label: { control: 'text', description: 'Names the setting, not the action.' },
    description: { control: 'text', description: 'Optional. Says what happens when it is on, or why it is disabled.' },
    size: { control: 'inline-radio', options: ['sm', 'md'] },
    labelPosition: { control: 'inline-radio', options: ['start', 'end'] },
    state: { control: 'select', options: ['off', 'on', 'hover · off', 'hover · on', 'focused', 'saving', 'disabled · off', 'disabled · on'] },
    showStateText: { control: 'boolean' },
  },
  render: ({ state, description, ...a }) => (
    <div style={{ width: 360 }}>
      <Switch
        key={state}
        {...a}
        description={description || undefined}
        defaultChecked={state === 'on' || state === 'hover · on' || state === 'disabled · on' || state === 'saving'}
        saving={state === 'saving'}
        disabled={state.startsWith('disabled')}
        forceState={state.startsWith('hover') ? 'hover' : state === 'focused' ? 'focus' : undefined}
      />
    </div>
  ),
};
