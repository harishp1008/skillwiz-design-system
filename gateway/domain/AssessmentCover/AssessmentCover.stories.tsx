import type { Meta, StoryObj } from '@storybook/react-vite';
import { AssessmentCover, coverColors, type CoverColor } from './AssessmentCover';
import { AssessmentCoverGuidelines } from './docs/AssessmentCoverGuidelines';
import { SampleBanner, SampleCard } from './docs/Samples';

type PlaygroundArgs = { shape: 'card cover' | 'card with cover' | 'header banner' | 'banner with card joined'; color: CoverColor; tag: string };

const meta = {
  title: 'Gateway/Domain/Assessment cover and header banner',
  parameters: { spec: { source: 'specs/gateway/assessment-cover-and-header-banner.pdf', version: '2026-12-16' } },
  component: AssessmentCover,
} satisfies Meta<typeof AssessmentCover>;
export default meta;
type Story = StoryObj<PlaygroundArgs>;

/** The full page: overview, anatomy, colours, sizes, content on top, usage, accessibility, tokens and the spec for code. */
export const Guidelines: Story = {
  tags: ['guidelines'], // hides the addon panel (see .storybook/manager.ts)
  parameters: { layout: 'fullscreen' },
  render: () => <AssessmentCoverGuidelines />,
};

export const Playground: Story = {
  args: { shape: 'card with cover', color: 'indigo', tag: 'Practice' },
  argTypes: {
    shape: { control: 'select', options: ['card cover', 'card with cover', 'header banner', 'banner with card joined'], description: 'The same illustration in its two shapes.' },
    color: { control: 'select', options: coverColors, description: 'One colour per subject, kept on the card, the banner and any related chip.' },
    tag: { control: 'text', description: 'The type tag. Leave empty for none.' },
  },
  parameters: { layout: 'centered' },
  render: ({ shape, color, tag }) => (
    <div style={{ width: shape.startsWith('header') || shape.startsWith('banner') ? 1000 : 320 }}>
      {shape === 'card cover' ? <AssessmentCover color={color} tag={tag || undefined} />
        : shape === 'card with cover' ? <SampleCard color={color} tag={tag} />
        : <SampleBanner color={color} tag={tag} joined={shape.startsWith('banner with')} />}
    </div>
  ),
};
