import type { Meta, StoryObj } from '@storybook/react-vite';
import { V, Block, Card, Page, Table, cards, hairline, mono, muted, val, pathsWhere } from './foundations';
import type { TokenPath } from '../tokens/tokens.generated';

const WEIGHTS: [string, string, string][] = [['regular', 'Inter Regular', 'Body, captions, helper text'], ['medium', 'Inter Medium', 'Labels, buttons, nav, tabs, inline emphasis'], ['bold', 'Inter Bold', 'Display, headings h1–h5, large buttons, scores, overline']];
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
    <Page eyebrowText="Design system v1.1 · 01 Foundations" title="Typography" intro={<><b>Inter</b>, three weights, fifteen roles. Every size the Login, Dashboard and Question Bank screens actually need, and none of the accidental ones. JetBrains Mono is allowed in code questions and token names only.</>}>
      <Block title="Weights" note="Down from five to three. Semi Bold labels and buttons move to Medium; Extra Bold display and h1 move to Bold.">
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
      <Block title="Type scale" note="Size / line height in px, tracking in % of size. Each role is a combination of primitive tokens: font-size, line-height and font-weight.">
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
      <Block title="Tokens" note="The only typography tokens in the file. Named by value; the role styles above are semantic combinations of them.">
        <div style={cards('16rem')}>
          {([['Font size', 'font-size.'], ['Line height', 'line-height.'], ['Font weight', 'font-weight.'], ['Font family', 'font-family.']] as const).map(([title, prefix]) => (
            <Card key={prefix} title={`${title} · ${pathsWhere(prefix, 'primitive').length}`}>
              <div style={{ display: 'grid', gap: 4 }}>
                {pathsWhere(prefix, 'primitive').map((p) => (
                  <div key={p} style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
                    <span style={mono}>--gw-{p.replace(/\./g, '-')}</span>
                    <span style={mono}>{val(p)}</span>
                  </div>
                ))}
                {prefix === 'font-family.' ? (
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
                    <span style={mono}>--gw-font-family-base</span>
                    <span style={mono}>→ inter</span>
                  </div>
                ) : null}
              </div>
            </Card>
          ))}
        </div>
      </Block>
      <Block title="Rules">
        <div style={{ ...cards('16rem'), border: 'none' }}>
          <Card title="Three weights only">Regular for reading, Medium for anything you press, Bold for anything that names or scores. No Semi Bold, no Extra Bold.</Card>
          <Card title="Numbers line up">Use tabular-nums on every score, count, mark and table column, so 24 → 32 doesn’t jitter.</Card>
          <Card title="65 characters">Running text (question text, explanations, lesson body) caps at about 65 characters per line.</Card>
          <Card title="Uppercase is only overline">Never a heading, never a button. Sentence case everywhere else.</Card>
          <Card title="Balance headings"><span style={mono}>text-wrap: balance</span> on display, h1 and h2.</Card>
          <Card title="One display per screen">display/lg and display/sm appear at most once per view: the hero score or the login title.</Card>
          <Card title="Don’t go below 12px">caption and label/sm are the floor. 11px is overline only.</Card>
          <Card title="Reference sizes by primitive">Screens use the primitive tokens (<span style={mono}>--font-size-14</span>, <span style={mono}>--line-height-21</span>, <span style={mono}>--font-weight-medium</span>). The role table above is the guide for which combination to pick.</Card>
        </div>
      </Block>
    </Page>
  );
}

const meta = {
  title: 'Gateway/Foundations/Typography',
  component: TypographyPage,
  parameters: { spec: { source: 'specs/gateway/typography.pdf', version: 'v1.1' }, layout: 'fullscreen' },
} satisfies Meta<typeof TypographyPage>;
export default meta;
export const Typography: StoryObj<typeof meta> = { name: 'Typography' };
void hairline;
