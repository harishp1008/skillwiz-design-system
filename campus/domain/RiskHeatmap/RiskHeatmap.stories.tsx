import type { Meta, StoryObj } from '@storybook/react-vite';
import { RiskHeatmap } from './RiskHeatmap';
import { RiskHeatmapGuidelines } from './docs/RiskHeatmapGuidelines';
import { cohort } from './docs/samples';

const meta = {
  title: 'Campus/Domain/Heatmap cell',
  parameters: { spec: { source: 'specs/campus/heatmap-cell.pdf', version: null } },
  component: RiskHeatmap,
  args: { label: 'Cohort risk heatmap', students: cohort, currentId: cohort[0]?.id, legend: true },
  argTypes: { students: { control: 'object' } },
} satisfies Meta<typeof RiskHeatmap>;
export default meta;
type Story = StoryObj<typeof meta>;

/** The full Heatmap cell page, as written in the spec. */
export const Guidelines: Story = {
  tags: ['guidelines'], // hides the addon panel (see .storybook/manager.ts)
  parameters: { layout: 'fullscreen', docs: { source: { type: 'code' } } },
  render: () => <RiskHeatmapGuidelines />,
};

/** The grid at side panel width, with live controls. */
export const Playground: Story = {
  parameters: { layout: 'centered', docs: { source: { type: 'code' } } },
  render: (args) => (
    <div style={{ width: 303 }}>
      <RiskHeatmap {...args} />
    </div>
  ),
};
