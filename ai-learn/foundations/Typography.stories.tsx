import type { Meta, StoryObj } from '@storybook/react-vite';
import { V, Block, Card, Page, Table, cards, hairline, mono, muted, val } from './foundations';
import type { TokenPath } from '../tokens/tokens.generated';

const WEIGHTS: [string, string, string][] = [['regular', 'Inter Regular', 'Body, captions'], ['medium', 'Inter Medium', 'Inline emphasis, nav'], ['semibold', 'Inter Semi Bold', 'Labels, buttons'], ['bold', 'Inter Bold', 'Titles h2–h5, large buttons'], ['extrabold', 'Inter Extra Bold', 'Display, h1, scores']];
const STYLES: [string, string, string, string, boolean?][] = [
  ['display/lg', 'type.display.lg', '42 / 100', 'Hero score'],
  ['display/sm', 'type.display.sm', 'Welcome back', 'Login title'],
  ['h1', 'type.heading.h1', 'Good afternoon, Divya', 'Page title, greeting'],
  ['h2', 'type.heading.h2', 'Number Series', 'Section title, streak count'],
  ['h3', 'type.heading.h3', 'Roadmap to Node.js Developer', 'Modal title, large card title'],
  ['h4', 'type.heading.h4', 'PRS Analytics Breakdown', 'Card title'],
  ['h5', 'type.heading.h5', 'Daily Missions', 'Rail card title, panel title'],
  ['body/lg', 'type.body.lg', 'Gradient descent steps toward the minimum of a cost function.', 'Lesson and article body, question text'],
  ['body/md', 'type.body.md', 'Just completed the Node.js Backend assessment. The roadmap highlighted concurrency and database scaling.', 'Default UI body, inputs, list rows'],
  ['body/sm', 'type.body.sm', 'Earn placement score boost', 'Helper text, row metadata'],
  ['label/lg', 'type.label.lg', 'Login', 'Large primary button'],
  ['label/md', 'type.label.md', 'Add questions', 'Buttons, nav items, tabs'],
  ['label/sm', 'type.label.sm', 'Assessment', 'Gauge labels, chip text, small meta'],
  ['caption', 'type.caption', 'Aug 31, 2026 (10 days ago)', 'Timestamps, durations'],
  ['overline', 'type.overline', 'Your AI roadmap', 'Uppercase eyebrows and status words', true],
];
const px = (p: string) => String(parseFloat(val(p as TokenPath)));
const pct = (p: string) => {
  const n = Math.round(parseFloat(val(p as TokenPath)) * 1000) / 10;
  return n === 0 ? '0' : `${n > 0 ? '+' : ''}${n}%`;
};

function TypographyPage() {
  return (
    <Page eyebrowText="Design system v1.0 · 01 Foundations" title="Typography" intro={<><b>Inter</b>, five weights, fourteen roles. Every size the Login, Dashboard and Question Bank screens actually need, and none of the accidental ones. JetBrains Mono is allowed in code questions and token names only.</>}>
      <Block title="Weights" note="The style guide lists Bold and Extra Bold as 600; they are 700 and 800.">
        <div style={cards('10rem')}>
          {WEIGHTS.map(([k, n, u]) => (
            <Card key={k}>
              <div style={{ fontSize: V['type.display.sm.size'], lineHeight: V['type.display.sm.line-height'], fontWeight: V[`font-weight.${k}` as TokenPath], color: V['color.text.primary'] }}>Aa</div>
              <div style={{ fontWeight: V['type.label.md.weight'], color: V['color.text.primary'] }}>{n}</div>
              <div style={mono}>{val(`font-weight.${k}` as TokenPath)}</div>
              <div>{u}</div>
            </Card>
          ))}
        </div>
      </Block>
      <Block title="Type scale" note="Size / line height in px, tracking in % of size. Each style is four tokens: type.<style>.size, line-height, weight, letter-spacing.">
        <Table
          head={['Sample', 'Token', 'Size / line', 'Weight', 'Tracking', 'Use']}
          rows={STYLES.map(([name, t, sample, use, upper]) => [
            <span key="s" style={{ display: 'block', maxWidth: V['layout.max-width.form'], fontSize: V[`${t}.size` as TokenPath], lineHeight: V[`${t}.line-height` as TokenPath], fontWeight: V[`${t}.weight` as TokenPath], letterSpacing: V[`${t}.letter-spacing` as TokenPath], textTransform: upper ? 'uppercase' : undefined, fontVariantNumeric: 'tabular-nums' }}>{sample}</span>,
            <span key="t" style={mono}>{name}</span>,
            <span key="z" style={mono}>{px(`${t}.size`)} / {px(`${t}.line-height`)}</span>,
            <span key="w" style={mono}>{val(`${t}.weight` as TokenPath)}</span>,
            <span key="l" style={mono}>{pct(`${t}.letter-spacing`)}</span>,
            <span key="u" style={muted}>{use}</span>,
          ])}
        />
      </Block>
      <Block title="Rules">
        <div style={{ ...cards('16rem'), border: 'none' }}>
          <Card title="Numbers line up">Use tabular-nums on every score, count, mark and table column, so 24 → 32 doesn’t jitter.</Card>
          <Card title="65 characters">Running text (question text, explanations, lesson body) caps at about 65 characters per line.</Card>
          <Card title="Uppercase is only overline">Never a heading, never a button. Sentence case everywhere else.</Card>
          <Card title="Balance headings"><span style={mono}>text-wrap: balance</span> on display, h1 and h2.</Card>
          <Card title="One display per screen">display/lg and display/sm appear at most once per view: the hero score or the login title.</Card>
          <Card title="Don’t go below 12px">caption and label/sm are the floor. 9, 10 and 11px body text are retired; 11px is overline only.</Card>
        </div>
      </Block>
    </Page>
  );
}

const meta = {
  title: 'AI Learn/Foundations/Typography',
  component: TypographyPage,
  parameters: { spec: { source: 'specs/ai-learn/typography.pdf', version: 'v1.0' }, layout: 'fullscreen' },
} satisfies Meta<typeof TypographyPage>;
export default meta;
export const Typography: StoryObj<typeof meta> = { name: 'Typography' };
void hairline;
