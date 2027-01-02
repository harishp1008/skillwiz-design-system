import type { Meta, StoryObj } from '@storybook/react-vite';
import { DateTimeField, type DateTimeFieldSpacing, type DateTimeFieldType } from './DateTimeField';
import { DateTimeFieldGuidelines } from './docs/DateTimeFieldGuidelines';

type PlaygroundArgs = { type: DateTimeFieldType; label: string; spacing: DateTimeFieldSpacing; isRequired: boolean; isDisabled: boolean; isReadOnly: boolean; errorMessage: string };

const meta = {
  title: 'Gateway/Components/Date time field',
  parameters: { spec: { source: 'specs/gateway/date-time-field.pdf', version: '2027-01-02' } },
  component: DateTimeField,
} satisfies Meta<typeof DateTimeField>;
export default meta;
type Story = StoryObj<PlaygroundArgs>;

/** The full Date and time field page, as written in the spec. */
export const Guidelines: Story = {
  tags: ['guidelines'], // hides the addon panel (see .storybook/manager.ts)
  parameters: { layout: 'fullscreen' },
  render: () => <DateTimeFieldGuidelines />,
};

export const Playground: Story = {
  parameters: { layout: 'centered' },
  args: { type: 'datetime', label: 'Opens', spacing: 'default', isRequired: false, isDisabled: false, isReadOnly: false, errorMessage: '' },
  argTypes: {
    type: { control: 'inline-radio', options: ['datetime', 'date', 'time'] },
    label: { control: 'text' },
    spacing: { control: 'inline-radio', options: ['default', 'compact'] },
    isRequired: { control: 'boolean' },
    isDisabled: { control: 'boolean' },
    isReadOnly: { control: 'boolean' },
    errorMessage: { control: 'text' },
  },
  render: ({ type, errorMessage, ...args }) => (
    <div style={{ width: 'min(360px, calc(100vw - 32px))', minHeight: 440 }}>
      <DateTimeField key={type} type={type} errorMessage={errorMessage || undefined} {...args} />
    </div>
  ),
};
