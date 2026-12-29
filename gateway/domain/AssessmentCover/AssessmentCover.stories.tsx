import type { Meta, StoryObj } from '@storybook/react-vite';
import { AssessmentCover, coverColors, type CoverColor } from './AssessmentCover';
import { AssessmentCoverGuidelines } from './docs/AssessmentCoverGuidelines';
import { SampleBanner, SampleCard } from './docs/Samples';

type PlaygroundArgs = { shape: 'card cover' | 'ongoing cover' | 'card with cover' | 'header banner' | 'banner with card joined'; color: CoverColor; tag: string };

const meta = {
  title: 'Gateway/Domain/Assessment cover and header banner',
  parameters: { spec: { source: 'specs/gateway/assessment-cover-and-header-banner.pdf', version: '2026-12-29' } },
  component: AssessmentCover,
} satisfies Meta<typeof AssessmentCover>;
export default meta;
type Story = StoryObj<PlaygroundArgs>;

export const Guidelines: Story = {
  tags: ['guidelines'], // hides the addon panel (see .storybook/manager.ts)
  parameters: { layout: 'fullscreen' },
  render: () => <AssessmentCoverGuidelines />,
};

export const Playground: Story = {
  args: { shape: 'card with cover', color: 'indigo', tag: 'Practice' },
  argTypes: {
    shape: { control: 'select', options: ['card cover', 'ongoing cover', 'card with cover', 'header banner', 'banner with card joined'], description: 'The same illustration in its two shapes.' },
    color: { control: 'select', options: coverColors, description: 'The admin’s choice, or the system’s.' },
    tag: { control: 'text', description: '“Practice” or “Exam · proctored”. Leave empty for none.' },
  },
  parameters: { layout: 'centered' },
  render: ({ shape, color, tag }) => {
    const wide = shape.startsWith('header') || shape.startsWith('banner');
    return (
      <div style={{ width: wide ? 'min(1000px, calc(100vw - 48px))' : shape === 'ongoing cover' ? 280 : 340, height: shape === 'ongoing cover' ? 220 : undefined, display: 'flex' }}>
        {shape === 'card cover' ? <AssessmentCover color={color} tag={tag || undefined} />
          : shape === 'ongoing cover' ? <AssessmentCover color={color} size="ongoing" icon="building" />
          : shape === 'card with cover' ? <SampleCard color={color} tag={tag} />
          : <SampleBanner color={color} tag={tag} joined={shape.startsWith('banner with')} />}
      </div>
    );
  },
};
