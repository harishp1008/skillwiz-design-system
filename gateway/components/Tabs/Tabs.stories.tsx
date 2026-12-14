import type { Meta, StoryObj } from '@storybook/react-vite';
import { Tabs, type TabItem, type TabsActivation, type TabsVariant } from './Tabs';
import { TabsGuidelines } from './docs/TabsGuidelines';

type PlaygroundArgs = {
  variant: TabsVariant;
  counts: boolean;
  disabledTab: boolean;
  activation: TabsActivation;
};

const meta = {
  title: 'Gateway/Components/Tabs',
  parameters: { spec: { source: 'specs/gateway/tabs.pdf', version: '2026-12-14' } },
  component: Tabs,
} satisfies Meta<typeof Tabs>;
export default meta;
type Story = StoryObj<PlaygroundArgs>;

/** The full Tabs page: anatomy, variants, states, size and spacing, patterns, usage, placement, accessibility and tokens. */
export const Guidelines: Story = {
  tags: ['guidelines'], // hides the addon panel (see .storybook/manager.ts)
  parameters: { layout: 'fullscreen' },
  render: () => <TabsGuidelines />,
};

const Body = ({ children }: { children: string }) => <p style={{ margin: 0, padding: '16px 0', color: 'var(--gw-color-text-secondary)', fontFamily: 'var(--gw-font-family-base)', fontSize: 14 }}>{children}</p>;

const sections: TabItem[] = [
  { id: 'overview', label: 'Overview', panel: <Body>What is this assessment all about?</Body> },
  { id: 'marking', label: 'Marking scheme', count: 4, panel: <Body>How each question is marked.</Body> },
  { id: 'questions', label: 'Questions', count: 15, panel: <Body>Every question in the set.</Body> },
];

/** Page, boards 18, 20, 21: the sections of an assessment. 52 tall, 14px, up to six tabs, counts allowed. */
export const Page: Story = {
  parameters: { layout: 'centered' },
  render: () => <div style={{ width: 640 }}><Tabs label="Assessment sections" items={sections} syncHash={false} /></div>,
};

/** Compact, board 31: filters inside a popover or side panel. 36 tall, 13px, two or three tabs. */
export const Compact: Story = {
  parameters: { layout: 'centered' },
  render: () => (
    <div style={{ width: 360 }}>
      <Tabs variant="compact" label="Notifications" items={[
        { id: 'all', label: 'All', panel: <Body>Everything, newest first.</Body> },
        { id: 'unread', label: 'Unread', count: 1, panel: <Body>One notification you have not opened.</Body> },
      ]} />
    </div>
  ),
};

/** Segmented, boards 20 and 21: two or three ways to view the same data in one card. Short labels, no counts. */
export const Segmented: Story = {
  parameters: { layout: 'centered' },
  render: () => (
    <Tabs variant="segmented" label="Question distribution" defaultValue="category" items={[
      { id: 'subject', label: 'By subject' },
      { id: 'category', label: 'By category' },
    ]} />
  ),
};

function Live({ variant, counts, disabledTab, activation }: PlaygroundArgs) {
  const base = variant === 'segmented'
    ? [{ id: 'a', label: 'By subject' }, { id: 'b', label: 'By category' }, { id: 'c', label: 'By topic' }]
    : [{ id: 'a', label: 'Overview', count: 0 }, { id: 'b', label: 'Marking scheme', count: 4 }, { id: 'c', label: 'Questions', count: 15 }, { id: 'd', label: 'Your result' }];
  const items: TabItem[] = base.map((t, i) => ({
    id: t.id,
    label: t.label,
    count: counts && variant !== 'segmented' && i > 0 && i < 3 ? (t as { count?: number }).count : undefined,
    disabled: disabledTab && i === base.length - 1,
    disabledReason: disabledTab && i === base.length - 1 ? 'Opens on 18 Dec' : undefined,
    panel: variant === 'segmented' ? undefined : <Body>{`Panel for ${t.label}.`}</Body>,
  }));
  return <div style={{ width: variant === 'segmented' ? 'auto' : 640 }}><Tabs label="Playground tabs" variant={variant} activation={activation} items={items} /></div>;
}

/** One set of tabs with controls for variant, counts, a disabled tab and the activation mode. */
export const Playground: Story = {
  args: { variant: 'page', counts: true, disabledTab: false, activation: 'automatic' },
  argTypes: {
    variant: { control: 'inline-radio', options: ['page', 'compact', 'segmented'] },
    activation: { control: 'inline-radio', options: ['automatic', 'manual'] },
  },
  parameters: { layout: 'centered' },
  render: (args) => <Live {...args} />,
};
