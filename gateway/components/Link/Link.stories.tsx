import type { Meta, StoryObj } from '@storybook/react-vite';
import { Link, type LinkKind, type LinkSize } from './Link';
import { LinkGuidelines } from './docs/LinkGuidelines';

type PlaygroundArgs = {
  kind: LinkKind;
  size: LinkSize;
  state: 'default' | 'hover' | 'pressed' | 'focus';
  label: string;
  chevron: boolean;
};

const meta = {
  title: 'Gateway/Components/Link',
  parameters: { spec: { source: 'specs/gateway/link.pdf', version: '2026-12-08' } },
  component: Link,
} satisfies Meta<typeof Link>;
export default meta;
type Story = StoryObj<PlaygroundArgs>;

/** The full Link page: anatomy, variants, states, sizes, link or button, behaviour, usage, accessibility and tokens. */
export const Guidelines: Story = {
  tags: ['guidelines'], // hides the addon panel (see .storybook/manager.ts)
  parameters: { layout: 'fullscreen' },
  render: () => <LinkGuidelines />,
};

/** One link with a control for every form, size and state. */
export const Playground: Story = {
  args: { kind: 'back', size: 'md', state: 'default', label: 'Back to Live board', chevron: false },
  argTypes: {
    kind: { control: 'inline-radio', options: ['inline', 'standalone', 'back', 'external'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    state: { control: 'inline-radio', options: ['default', 'hover', 'pressed', 'focus'] },
  },
  parameters: { layout: 'centered' },
  render: ({ kind, size, state, label, chevron }) => (
    <Link href="#" kind={kind} size={size} chevron={chevron} forceState={state === 'default' ? undefined : state} onClick={(e) => e.preventDefault()}>
      {label}
    </Link>
  ),
};
