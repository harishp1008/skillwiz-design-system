import type { Meta, StoryObj } from '@storybook/react-vite';
import { AssessmentCard } from './AssessmentCard';
import { stopDemoLinks } from '../../components/shared/docs/demoLinks';
import { AssessmentCardGuidelines } from './docs/AssessmentCardGuidelines';

const meta = {
  title: 'Campus/Domain/Assessment card',
  parameters: { spec: { source: 'specs/campus/assessment-card.pdf', version: null } },
  component: AssessmentCard,
  args: {
    id: 'as_13der',
    title: 'Coding Practice Test',
    subjects: ['Data Structure'],
    iconKey: 'code',
    type: 'practice',
    proctored: false,
    status: 'available',
    questions: 6,
    minutes: 30,
    opensAt: null,
    endedAt: null,
    href: '#assessment',
  },
  argTypes: {
    type: { control: 'inline-radio', options: ['practice', 'exam'] },
    status: { control: 'inline-radio', options: ['available', 'attempted', 'closed'] },
    attempts: { control: 'object' },
    className: { control: false },
  },
} satisfies Meta<typeof AssessmentCard>;
export default meta;
type Story = StoryObj<typeof meta>;

/** The full Assessment card page: anatomy, variants, states, grid, behaviour, accessibility, API and tokens. */
export const Guidelines: Story = {
  tags: ['guidelines'], // hides the addon panel (see .storybook/manager.ts)
  parameters: { layout: 'fullscreen' },
  render: () => <AssessmentCardGuidelines />,
};

/** One card with live controls. Change the ID to change the cover tone. */
export const Playground: Story = {
  parameters: { layout: 'centered' },
  render: (args) => <div style={{ width: 280 }} onClickCapture={stopDemoLinks}><AssessmentCard {...args} /></div>,
};
