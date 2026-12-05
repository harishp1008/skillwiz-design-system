import type { Meta, StoryObj } from '@storybook/react-vite';
import { Breadcrumb, BackLink } from './Breadcrumb';
import { BreadcrumbGuidelines } from './docs/BreadcrumbGuidelines';
import { stopDemoLinks } from '../shared/docs/demoLinks';

const items = [
  { label: 'Assessment', href: '#' },
  { label: 'coding test_13der', href: '#' },
  { label: 'System check' },
];

const meta = {
  title: 'Campus/Components/Breadcrumb',
  parameters: { spec: { source: 'specs/campus/breadcrumb.pdf', version: null } },
  component: Breadcrumb,
  // Demo links point at "#": clicking shows the states without jumping the page.
  decorators: [(Story) => <div style={{ display: 'contents' }} onClickCapture={stopDemoLinks}>{Story()}</div>],
  args: { items, maxItems: 4, size: 'md' },
  argTypes: { size: { control: 'inline-radio', options: ['md', 'sm'] }, forceState: { control: false }, menuOpen: { control: false } },
} satisfies Meta<typeof Breadcrumb>;
export default meta;
type Story = StoryObj<typeof meta>;

/** The full Breadcrumb page: anatomy, variants, states, sizes, behaviour, do and don’t, screens to align, accessibility, API and tokens. */
export const Guidelines: Story = {
  tags: ['guidelines'], // hides the addon panel (see .storybook/manager.ts)
  parameters: { layout: 'fullscreen' },
  render: () => <BreadcrumbGuidelines />,
};

/** Live controls. Add levels to the list in Controls to see it collapse past maxItems. */
export const Playground: Story = { parameters: { layout: 'centered' } };

/** Five levels collapse to the first, “…” and the current page. */
export const Collapsed: Story = {
  parameters: { layout: 'centered' },
  args: { items: [...items.slice(0, 2), { label: 'Result', href: '#' }, { label: 'Instructions', href: '#' }, { label: 'System check' }] },
};

/** One level back to a working view. */
export const Back: Story = {
  parameters: { layout: 'centered' },
  render: () => <BackLink href="#" keepState>Back to Live board</BackLink>,
};
