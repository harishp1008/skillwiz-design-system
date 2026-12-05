import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Icon, type IconProps } from './Icon';
import { iconNames } from './icons';
import { IconGuidelines } from './docs/IconGuidelines';

const meta = {
  title: 'Campus/Icons/Icon set',
  parameters: { spec: { source: null, version: null } },
  component: Icon,
  args: { name: 'book-open', size: 'md' },
  argTypes: {
    name: { control: 'select', options: iconNames },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
  },
} satisfies Meta<typeof Icon>;
export default meta;
type Story = StoryObj<typeof meta>;

/** The full Icon set page: anatomy, every icon, sizes, colour, usage, accessibility, tokens and the code spec. */
export const Guidelines: Story = {
  tags: ['guidelines'], // hides the addon panel (see .storybook/manager.ts)
  parameters: { layout: 'fullscreen' },
  render: () => <IconGuidelines />,
};

/** One icon with live controls. */
export const Playground: Story = {
  parameters: { layout: 'centered' },
  render: (args: IconProps) => <Icon {...args} />,
};

function GalleryDemo({ size }: { size?: IconProps['size'] }) {
  const [q, setQ] = useState('');
  const shown = iconNames.filter((n) => n.includes(q.trim().toLowerCase()));
  return (
    <div style={{ fontFamily: 'var(--cmp-font-family-base)', width: 640 }}>
      <input aria-label="Search icons" placeholder="Search icons" value={q} onChange={(e) => setQ(e.target.value)} style={{ width: '100%', boxSizing: 'border-box', height: 'var(--cmp-size-control-md)', marginBottom: 'var(--cmp-space-16)', padding: '0 var(--cmp-space-12)', border: '1px solid var(--cmp-color-border-control)', borderRadius: 'var(--cmp-radius-control)', font: 'inherit' }} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', gap: 'var(--cmp-space-12)' }}>
        {shown.map((n) => (
          <div key={n} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--cmp-space-8)', padding: 'var(--cmp-space-16)', border: '1px solid var(--cmp-color-border-default)', borderRadius: 'var(--cmp-radius-card)', color: 'var(--cmp-color-text-heading)' }}>
            <Icon name={n} size={size} />
            <code style={{ fontSize: 'var(--cmp-type-caption-size)', color: 'var(--cmp-color-text-muted)' }}>{n}</code>
          </div>
        ))}
        {shown.length === 0 ? <p>No icons match.</p> : null}
      </div>
    </div>
  );
}
/** Every icon, searchable. */
export const Gallery: Story = {
  parameters: { layout: 'centered' },
  render: (args: IconProps) => <GalleryDemo size={args.size} />,
};
