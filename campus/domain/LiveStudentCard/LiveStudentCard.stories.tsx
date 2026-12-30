import type { Meta, StoryObj } from '@storybook/react-vite';
import { LiveStudentCard } from './LiveStudentCard';
import { LiveStudentCardGuidelines } from './docs/LiveStudentCardGuidelines';
import { achintya } from './docs/samples';

const meta = {
  title: 'Campus/Domain/Proctor student card',
  parameters: { spec: { source: 'specs/campus/proctor-student-card.pdf', version: null } },
  component: LiveStudentCard,
  args: { ...achintya, seen: false, watching: false, handRaisedAt: null, talkingSince: null, attention: 'normal' },
  argTypes: {
    risk: { control: { type: 'range', min: 0, max: 100 } },
    attention: { control: 'inline-radio', options: ['normal', 'next', 'quiet'] },
    handRaisedAt: { control: 'number' },
    talkingSince: { control: 'number' },
    alert: { control: 'object' },
    feeds: { control: false },
  },
} satisfies Meta<typeof LiveStudentCard>;
export default meta;
type Story = StoryObj<typeof meta>;

/** The full Proctor student card page, as written in the spec. */
export const Guidelines: Story = {
  tags: ['guidelines'], // hides the addon panel (see .storybook/manager.ts)
  parameters: { layout: 'fullscreen', docs: { source: { type: 'code' } } },
  render: () => <LiveStudentCardGuidelines />,
};

/** One card at its main width, with live controls. */
export const Playground: Story = {
  parameters: { layout: 'centered', docs: { source: { type: 'code' } } },
  render: (args) => (
    <div style={{ width: 700 }}>
      <LiveStudentCard {...args} />
    </div>
  ),
};
