import type { Meta, StoryObj } from '@storybook/react-vite';
import { Stepper, type StepperDensity, type StepperOrientation, type StepperStep } from './Stepper';
import { StepperGuidelines } from './docs/StepperGuidelines';

type PlaygroundArgs = {
  orientation: StepperOrientation;
  density: StepperDensity;
  current: number;
  gate: boolean;
  descriptions: boolean;
};

const meta = {
  title: 'Gateway/Components/Progress/Stepper',
  parameters: { spec: { source: 'specs/gateway/stepper.pdf', version: '2026-12-14' } },
  component: Stepper,
} satisfies Meta<typeof Stepper>;
export default meta;
type Story = StoryObj<PlaygroundArgs>;

/** The full Stepper page: anatomy, orientations, step states, size and spacing, patterns, usage, placement, accessibility and tokens. */
export const Guidelines: Story = {
  tags: ['guidelines'], // hides the addon panel (see .storybook/manager.ts)
  parameters: { layout: 'fullscreen' },
  render: () => <StepperGuidelines />,
};

const noop = () => {};
const phase: StepperStep[] = [
  { id: 'a', state: 'done', title: 'Control flow and Boolean logic', action: 'Revisit', onActivate: noop },
  { id: 'b', state: 'current', number: 5, tag: 'In progress · you’re here', title: 'Modules, packages, pip and virtual environments' },
  { id: 'c', state: 'upcoming', number: 6, title: 'Git and GitHub version control workflow' },
  { id: 'd', state: 'upcoming', number: 7, title: 'Classes, objects and instance methods' },
];
const explainer: StepperStep[] = [
  { id: 'a', state: 'current', number: 1, title: 'Learn your baseline', description: 'Take it once. See what you know in each subject.' },
  { id: 'b', state: 'upcoming', number: 2, title: 'Practise the gaps', description: 'Get a short set on your weakest topic.' },
  { id: 'c', state: 'upcoming', number: 3, title: 'Beat your best', description: 'Retake and watch each subject grow.' },
];

/** Vertical, board 14: milestones of a phase. Marker 32. */
export const Vertical: Story = {
  parameters: { layout: 'centered' },
  render: () => <div style={{ width: 520 }}><Stepper label="Milestones, 4 of 11 done" stepNoun="Milestone" steps={phase} /></div>,
};

/** Horizontal, board 20d: a short process explained at a glance. Marker 28. */
export const Horizontal: Story = {
  parameters: { layout: 'centered' },
  render: () => <div style={{ width: 720 }}><Stepper label="Beat your own best" orientation="horizontal" steps={explainer} /></div>,
};

const TITLES = ['Learn your baseline', 'Practise the gaps', 'Beat your best', 'Retake and compare'];
const DESCS = ['Take it once. See what you know in each subject.', 'Get a short set on your weakest topic.', 'Retake and watch each subject grow.', 'See how far each subject has moved.'];

function Live({ orientation, density, current, gate, descriptions }: PlaygroundArgs) {
  const steps: StepperStep[] = TITLES.map((title, i) => ({
    id: String(i),
    title,
    number: i + 1,
    description: descriptions && density !== 'dense' ? DESCS[i] : undefined,
    state: i < current ? 'done' : i === current ? 'current' : 'upcoming',
    tag: i === current && orientation === 'vertical' ? 'In progress · you’re here' : undefined,
    onActivate: i <= current ? noop : undefined,
  }));
  if (gate) steps[steps.length - 1] = { id: 'gate', title: TITLES[TITLES.length - 1], state: 'gate', caption: 'Checkpoint', description: 'Opens when every step is done' };
  return <div style={{ width: orientation === 'horizontal' ? 760 : 420 }}><Stepper label={`Steps, ${current} of ${TITLES.length} done`} orientation={orientation} density={density} steps={steps} /></div>;
}

/** One stepper with a control for orientation, density, the current step, a closing gate and descriptions. */
export const Playground: Story = {
  args: { orientation: 'vertical', density: 'default', current: 1, gate: false, descriptions: true },
  argTypes: {
    orientation: { control: 'inline-radio', options: ['vertical', 'horizontal'] },
    density: { control: 'inline-radio', options: ['default', 'dense', 'touch'] },
    current: { control: { type: 'range', min: 0, max: 3, step: 1 } },
  },
  parameters: { layout: 'centered' },
  render: (args) => <Live {...args} />,
};
