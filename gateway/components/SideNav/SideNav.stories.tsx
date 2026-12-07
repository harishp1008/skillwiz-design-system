import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { SideNav } from './SideNav';
import { demoItems } from './docs/demoItems';
import { SideNavGuidelines } from './docs/SideNavGuidelines';


type PlaygroundArgs = {
  collapsed: boolean;
  activeId: string;
  mentorsBadge: number;
};

const meta = {
  title: 'Gateway/Components/Side navigation',
  parameters: { spec: { source: 'specs/gateway/side-navigation.pdf', version: null } },
  component: SideNav,
} satisfies Meta<typeof SideNav>;
export default meta;
type Story = StoryObj<PlaygroundArgs>;

/** The full Side navigation page: overview, anatomy, item states, measurements, responsive behaviour, usage, accessibility and tokens. */
export const Guidelines: Story = {
  tags: ['guidelines'], // hides the addon panel (see .storybook/manager.ts)
  parameters: { layout: 'fullscreen' },
  render: () => <SideNavGuidelines />,
};

function Live({ collapsed: initial, activeId: initialActive, mentorsBadge }: PlaygroundArgs) {
  const [collapsed, setCollapsed] = useState(initial);
  const [active, setActive] = useState(initialActive);
  const items = demoItems.map((i) => (i.id === 'mentors' ? { ...i, badge: mentorsBadge } : i));
  return (
    <div style={{ height: 640 }}>
      <SideNav
        key={`${initial}-${initialActive}`}
        items={items}
        activeId={active}
        collapsed={collapsed}
        onCollapsedChange={setCollapsed}
        onNavigate={setActive}
        student={{ name: 'Divya K', detail: 'B.Tech CSE · 2027' }}
      />
    </div>
  );
}

/** The rail with controls. Click a destination to make it active, and the Collapse button to fold it. */
export const Playground: Story = {
  args: { collapsed: false, activeId: 'assessment', mentorsBadge: 2 },
  argTypes: {
    collapsed: { control: 'boolean' },
    activeId: { control: 'select', options: demoItems.map((i) => i.id) },
    mentorsBadge: { control: { type: 'number', min: 0, max: 99 }, description: 'Shown only above zero.' },
  },
  parameters: { layout: 'centered' },
  render: (args) => <Live {...args} />,
};
