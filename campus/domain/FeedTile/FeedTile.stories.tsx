import type { Meta, StoryObj } from '@storybook/react-vite';
import { FeedTile } from './FeedTile';
import { FeedTileGuidelines } from './docs/FeedTileGuidelines';
import { webcamFeed } from './docs/samples';

const meta = {
  title: 'Campus/Domain/Video feed tile',
  parameters: { spec: { source: 'specs/campus/video-feed-tile.pdf', version: null } },
  component: FeedTile,
  args: { camera: 'webcam', stream: webcamFeed, size: 'lg', status: 'live', alert: { reason: 'Looking away', count: 9, level: 'high' }, seen: false, current: false },
  argTypes: {
    camera: { control: 'inline-radio', options: ['webcam', 'thirdEye', 'screen'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg', 'full'] },
    status: { control: 'inline-radio', options: ['live', 'noSignal', 'notJoined', 'ended'] },
    alert: { control: 'object' },
    stream: { control: false },
  },
} satisfies Meta<typeof FeedTile>;
export default meta;
type Story = StoryObj<typeof meta>;

/** The full Video feed tile page, as written in the spec. */
export const Guidelines: Story = {
  tags: ['guidelines'], // hides the addon panel (see .storybook/manager.ts)
  parameters: { layout: 'fullscreen', docs: { source: { type: 'code' } } },
  render: () => <FeedTileGuidelines />,
};

/** One tile at the anatomy size, with live controls. */
export const Playground: Story = {
  parameters: { layout: 'centered', docs: { source: { type: 'code' } } },
  render: (args) => (
    <div style={{ width: 560, height: 315 }}>
      <FeedTile {...args} />
    </div>
  ),
};
