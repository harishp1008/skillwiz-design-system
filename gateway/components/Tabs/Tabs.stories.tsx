import type { Meta, StoryObj } from '@storybook/react-vite';
import { Tabs, type TabItem, type TabsActivation, type TabsVariant } from './Tabs';
import { TabsGuidelines } from './docs/TabsGuidelines';

type PlaygroundArgs = {
  variant: TabsVariant;
  tabCount: number;
  counts: boolean;
  selected: number;
  previewState: 'none' | 'hover' | 'focus';
  disabledTab: boolean;
  activation: TabsActivation;
  width: number;
  rtl: boolean;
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

const PAGE = ['Overview', 'Marking scheme', 'Questions', 'Your result', 'Leaderboard', 'Review'];
const COUNTS = [undefined, 4, 15, undefined, 8, 2];
const SEG = ['By subject', 'By category', 'By topic'];

function Live({ variant, tabCount, counts, selected, previewState, disabledTab, activation, width, rtl }: PlaygroundArgs) {
  const names = variant === 'segmented' ? SEG : PAGE;
  const n = Math.min(tabCount, variant === 'segmented' ? 3 : variant === 'compact' ? 3 : 6, names.length);
  const sel = Math.min(selected, n - 1);
  const items: TabItem[] = names.slice(0, n).map((label, i) => ({
    id: `t${i}`,
    label,
    count: counts && variant !== 'segmented' ? COUNTS[i] : undefined,
    disabled: disabledTab && i === n - 1 && i !== sel,
    disabledReason: disabledTab && i === n - 1 && i !== sel ? 'Opens on 18 Dec' : undefined,
    forceState: previewState !== 'none' && i === (sel === 1 ? 0 : 1) && i < n ? previewState : undefined,
    panel: variant === 'segmented' ? undefined : <Body>{`Panel for ${label}.`}</Body>,
  }));
  return (
    <div dir={rtl ? 'rtl' : 'ltr'} style={{ width: variant === 'segmented' ? 'auto' : width, maxWidth: '100%' }}>
      <Tabs key={`${variant}-${n}-${sel}`} label="Playground tabs" variant={variant} activation={activation} defaultValue={`t${sel}`} items={items} />
    </div>
  );
}

/** One set of tabs with controls for variant, number of tabs, counts, selected tab, a previewed hover or focus state, a disabled tab, activation mode, container width and direction. Narrow the width to see the row scroll. */
export const Playground: Story = {
  args: { variant: 'page', tabCount: 3, counts: true, selected: 0, previewState: 'none', disabledTab: false, activation: 'automatic', width: 640, rtl: false },
  argTypes: {
    variant: { control: 'inline-radio', options: ['page', 'compact', 'segmented'], description: 'Page 52 tall, compact 36, segmented 32 in a 40 track.' },
    tabCount: { control: { type: 'range', min: 2, max: 6, step: 1 }, description: 'Compact and segmented cap at three.' },
    counts: { control: 'boolean', description: 'Not on the segmented variant.' },
    selected: { control: { type: 'range', min: 0, max: 5, step: 1 } },
    previewState: { control: 'inline-radio', options: ['none', 'hover', 'focus'], description: 'Draws the state on an unselected tab without the pointer or keyboard.' },
    disabledTab: { control: 'boolean', description: 'Disables the last tab, with a reason.' },
    activation: { control: 'inline-radio', options: ['automatic', 'manual'] },
    width: { control: { type: 'range', min: 240, max: 800, step: 20 }, description: 'Container width. Narrow it to see scroll, fade and chevron.' },
    rtl: { control: 'boolean' },
  },
  parameters: { layout: 'centered' },
  render: (args) => <Live {...args} />,
};
