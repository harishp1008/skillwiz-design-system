import type { Meta, StoryObj } from '@storybook/react-vite';
import { Avatar, type AvatarSize } from './Avatar';
import { AvatarGroup } from './AvatarGroup';
import { tones, type AvatarTone } from './tones';
import { AvatarGuidelines, placeholderPhoto } from './docs/AvatarGuidelines';

type PlaygroundArgs = {
  type: 'avatar' | 'group';
  size: AvatarSize;
  name: string;
  userId: string;
  tone: 'from user ID' | AvatarTone;
  photo: 'none' | 'photo' | 'fails to load';
  online: boolean;
  asButton: boolean;
  people: number;
};

const meta = {
  title: 'Gateway/Components/Avatar',
  parameters: { spec: { source: 'specs/gateway/avatar.pdf', version: '2026-12-14' } },
  component: Avatar,
} satisfies Meta<typeof Avatar>;
export default meta;
type Story = StoryObj<PlaygroundArgs>;

/** The full Avatar page: anatomy, background set, types, sizes, initials, status and groups, in context, usage, accessibility and tokens. */
export const Guidelines: Story = {
  tags: ['guidelines'], // hides the addon panel (see .storybook/manager.ts)
  parameters: { layout: 'fullscreen' },
  render: () => <AvatarGuidelines />,
};

const ROSTER = ['Aarav Mehta', 'Riya Shah', 'Meera Iyer', 'Ishaan Sen', 'Nisha Kapoor', 'Kabir Rao', 'Anita Sharma', 'Dev Patel', 'Priya Nair', 'Arjun Das', 'Sana Khan', 'Tara Roy'];

function Live({ type, size, name, userId, tone, photo, online, asButton, people }: PlaygroundArgs) {
  if (type === 'group') {
    const list = ROSTER.slice(0, people).map((n) => ({ name: n, userId: n }));
    return <AvatarGroup people={list} size={size === 'xs' ? 'xs' : 'sm'} />;
  }
  const src = photo === 'photo' ? placeholderPhoto : photo === 'fails to load' ? 'https://invalid.invalid/photo.jpg' : undefined;
  return (
    <Avatar
      name={name}
      userId={userId}
      tone={tone === 'from user ID' ? undefined : tone}
      src={src}
      size={size}
      online={online}
      onClick={asButton ? () => {} : undefined}
    />
  );
}

/** One avatar or a group, with controls for size, name, user ID or a forced tone, photo, online dot, button and group size. Clear the name to see the no-name icon. */
export const Playground: Story = {
  args: { type: 'avatar', size: 'md', name: 'Divya K', userId: 'divya-17', tone: 'from user ID', photo: 'none', online: false, asButton: false, people: 6 },
  argTypes: {
    type: { control: 'inline-radio', options: ['avatar', 'group'] },
    size: { control: 'inline-radio', options: ['xs', 'sm', 'md', 'lg', 'xl', '2xl'], description: '24, 32, 40, 56, 80, 120. Groups use 24 or 32.' },
    name: { control: 'text', description: 'Empty shows the user icon.' },
    userId: { control: 'text', description: 'The tone is the sum of its character codes, mod 8.' },
    tone: { control: 'select', options: ['from user ID', ...tones] },
    photo: { control: 'inline-radio', options: ['none', 'photo', 'fails to load'] },
    online: { control: 'boolean' },
    asButton: { control: 'boolean', description: 'Tab to it to see the focus ring.' },
    people: { control: { type: 'range', min: 2, max: 12, step: 1 }, description: 'Group only. Up to four show, then +N.' },
  },
  parameters: { layout: 'centered' },
  render: (args) => <Live {...args} />,
};
