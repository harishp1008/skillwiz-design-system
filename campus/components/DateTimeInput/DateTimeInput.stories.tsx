import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { DateInput } from './DateInput';
import { TimeInput } from './TimeInput';
import { DateRangeInput } from './DateRangeInput';
import { DateTimeInput } from './DateTimeInput';
import { DateTimeInputGuidelines } from './docs/DateTimeInputGuidelines';

const meta = {
  title: 'Campus/Components/Date & time input',
  parameters: { spec: { source: 'specs/campus/date-time-input.pdf', version: '2026-11-26' } },
  component: DateInput,
  args: { label: 'Exam date', size: 'md', optional: false, clearable: false, disabled: false, readOnly: false, today: '2026-10-19', min: '2026-10-19', max: '2026-12-31' },
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    onChange: { control: false },
    forceState: { control: false },
    forceOpen: { control: false },
    showFocusRing: { control: false },
    value: { control: false },
    defaultValue: { control: false },
  },
} satisfies Meta<typeof DateInput>;
export default meta;
type Story = StoryObj<typeof meta>;

/** The full Date & time input page: anatomy, variants, states, behaviour, usage, accessibility, tokens and the code spec. */
export const Guidelines: Story = {
  tags: ['guidelines'], // hides the addon panel (see .storybook/manager.ts)
  parameters: { layout: 'fullscreen' },
  render: () => <DateTimeInputGuidelines />,
};

/** One date field with live controls. Type 21 oct, 21/10 or tomorrow; or open the calendar. Days before today are greyed out. */
export const Playground: Story = {
  parameters: { layout: 'centered' },
  render: (args) => <div style={{ width: 280, minHeight: 420 }}><DateInput {...args} /></div>,
};

/** A time of day in 15-minute steps, with the time zone under the field. Type 2pm, 10:15 or 1015. */
export const Time: Story = {
  parameters: { layout: 'centered' },
  render: () => <div style={{ width: 220, minHeight: 360 }}><TimeInput label="Start time" zone="IST (UTC+5:30)" from="07:00" to="20:00" defaultValue="10:00" /></div>,
};

/** Date and time side by side, as on the Reschedule dialog. Past times are disabled when the date is today. */
export const DateAndTime: Story = {
  parameters: { layout: 'centered' },
  render: () => (
    <div style={{ width: 440, minHeight: 420 }}>
      <DateTimeInput today="2026-10-19" now="09:40" min="2026-10-19" max="2026-10-31" zone="IST (UTC+5:30)" durationMinutes={180} defaultValue={{ date: '2026-10-21', time: '10:00' }} />
    </div>
  ),
};

/** Two dates in one field and one calendar: the first click sets the start, the second sets the end. Type “19 oct – 25 oct” too. */
export const DateRange: Story = {
  parameters: { layout: 'centered' },
  render: () => {
    const [range, setRange] = useState<{ from: string | null; to: string | null }>({ from: '2026-10-19', to: '2026-10-25' });
    return <div style={{ width: 320, minHeight: 420 }}><DateRangeInput label="Report period" today="2026-10-19" max="2026-12-31" value={range} onChange={setRange} clearable /></div>;
  },
};
