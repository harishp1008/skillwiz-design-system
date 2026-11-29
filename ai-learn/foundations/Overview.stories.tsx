import type { Meta, StoryObj } from '@storybook/react-vite';

/** Placeholder for the AI Learn section. It carries no design values: those come from the AI Learn audit. */
function Overview() {
  return (
    <div>
      <h1>AI Learn</h1>
      <p>A separate design system. It shares no tokens and no components with Campus.</p>
      <p>No foundations or components yet. Tokens go in <code>ai-learn/tokens</code> (prefix <code>--ail-</code>) once the AI Learn audit values are supplied.</p>
    </div>
  );
}

const meta = {
  title: 'AI Learn/Overview',
  component: Overview,
  parameters: { spec: { source: null, version: null }, layout: 'padded' },
} satisfies Meta<typeof Overview>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Overview_: Story = { name: 'Overview' };
