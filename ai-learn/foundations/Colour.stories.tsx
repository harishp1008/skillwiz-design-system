import type { Meta, StoryObj } from '@storybook/react-vite';
import { V, Block, Card, Page, Table, aliasOf, cards, h, hairline, mono, muted, onWhite, pathsWhere, slashName, val } from './foundations';
import { tokenMeta, type TokenPath } from '../tokens/tokens.generated';

const RAMPS: [string, string, string][] = [
  ['purple', 'Purple — primary', 'Primary actions, selection, links'],
  ['indigo', 'Indigo — logo', 'Wordmark and focus ring only'],
  ['slate', 'Slate — neutral', 'Every surface, border and word'],
  ['teal', 'Teal — in progress', 'On track, active learning'],
  ['green', 'Green — complete', 'Done, passed, positive deltas'],
  ['amber', 'Amber — attention', 'Streak, milestone due, warning'],
  ['red', 'Red — error', 'Failed, destructive, blocking'],
  ['blue', 'Blue — information', 'Neutral system messages'],
];
const EXPRESSIVE: [string, string][] = [['orange', 'Philippine orange · Marketing and celebration only'], ['gold', 'Golden yellow · Badges, rewards, illustration only']];

const ratio = (n: number) => `${n.toFixed(1)} : 1`;

function Ramp({ ramp }: { ramp: string }) {
  const paths = pathsWhere(`color.${ramp}.`, 'primitive');
  return (
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(${paths.length}, minmax(0, 1fr))`, gap: V['space.icon-label'] }}>
      {paths.map((p) => {
        const c = onWhite(val(p));
        return (
          <div key={p} data-token={p} style={{ display: 'flex', flexDirection: 'column', gap: V['space.segment'], minWidth: 0 }}>
            <div style={{ height: V['space.page-top'], borderRadius: V['radius.menu-item'], background: V[p], border: hairline, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', padding: V['space.icon-label'], color: c >= 4.5 ? V['color.text.inverse'] : V['color.text.primary'], fontSize: V['type.label.sm.size'], fontWeight: V['type.label.sm.weight'] }}>
              <span>{tokenMeta[p].scale}</span>
              {c >= 4.5 ? <span>W</span> : null}
            </div>
            <span style={mono}>{val(p)}</span>
            <span style={{ ...muted, fontSize: V['type.caption.size'] }}>{ratio(c)}</span>
          </div>
        );
      })}
    </div>
  );
}

function Tokens({ group, drop = 2, showContrast }: { group: string; drop?: number; showContrast?: boolean }) {
  const paths = pathsWhere(`color.${group}.`, 'semantic');
  const rows = paths.map((p) => [
    <span key="t" style={{ display: 'flex', alignItems: 'center', gap: V['space.row-gap'] }}>
      <span style={{ width: V['space.card-padding'], height: V['space.card-padding'], borderRadius: V['radius.badge'], background: V[p], border: hairline, flex: 'none' }} />
      <span style={mono}>{slashName(p, drop - 1)}</span>
    </span>,
    <span key="a" style={mono}>{aliasOf(p)}</span>,
    tokenMeta[p].description,
    showContrast ? <span key="c" style={mono}>{ratio(onWhite(val(p)))}</span> : '—',
  ]);
  return <Table head={['Token', 'Alias', 'Use', 'On white']} rows={rows} />;
}

const STATUS = ['success', 'warning', 'error', 'info', 'progress', 'neutral'] as const;

function ColourPage() {
  return (
    <Page eyebrowText="Design system v1.0 · 01 Foundations" title="Colour" intro={<>Two layers. <b>Primitives</b> are raw ramps and are never used in a screen. <b>Semantic</b> tokens give each ramp step a job; screens and component tokens pick from that layer only. Purple is the single brand accent and marks one primary action per view. Slate carries every surface, border and word. Status ramps carry meaning, never decoration.</>}>
      <Block title="Primitives" note="Step 500 is the fill step; step 700 is the text step. The number under each hex is its contrast with white; a W mark means the step can carry white text (4.5:1 or better).">
        {RAMPS.map(([r, t, n]) => (
          <div key={r} style={{ display: 'flex', flexDirection: 'column', gap: V['space.row-gap'] }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <span><b>{t}</b> <span style={muted}>{n}</span></span>
              <span style={mono}>{r}/*</span>
            </div>
            <Ramp ramp={r} />
          </div>
        ))}
      </Block>
      <Block title="Expressive ramps" note="Marketing pages, certificates, celebration moments and illustration only. Never product UI controls or status.">
        {EXPRESSIVE.map(([r, t]) => (
          <div key={r} style={{ display: 'flex', flexDirection: 'column', gap: V['space.row-gap'] }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}><b>{t}</b><span style={mono}>{r}/*</span></div>
            <Ramp ramp={r} />
          </div>
        ))}
        <div style={{ background: V['color.status.warning.wash'], border: `${val('size.2')} solid ${V['color.status.warning.border']}`, borderRadius: V['radius.alert'], padding: V['space.row-gap'], color: V['color.status.warning.text'] }}>
          Needs source. The Emerald green ramp is not published in the style guide, so it is not built. Send the correct values and it joins this group.
        </div>
      </Block>
      <Block title="Logo colours" note="Reserved for the logo. Not UI tokens.">
        <div style={cards('14rem')}>
          {pathsWhere('color.logo.', 'primitive').map((p) => (
            <div key={p} style={{ display: 'flex', gap: V['space.row-gap'], alignItems: 'center', border: hairline, borderRadius: V['radius.alert'], padding: V['space.card-gap'] }}>
              <span style={{ width: V['space.page-gutter'], height: V['space.page-gutter'], borderRadius: V['radius.menu-item'], background: V[p] }} />
              <span><span style={mono}>{slashName(p, 1).replace('/', '/')}</span><br /><span style={muted}>{val(p)} · {ratio(onWhite(val(p)))}</span></span>
            </div>
          ))}
        </div>
      </Block>
      <Block title="Semantic tokens" note="The only layer screens use. Contrast is measured on white (bg/surface) and, for text tokens, on the brand wash too.">
        <h3 style={h('h5')}>Surface</h3>
        <Tokens group="bg" />
        <h3 style={h('h5')}>Text</h3>
        <Tokens group="text" showContrast />
        <h3 style={h('h5')}>Border</h3>
        <Tokens group="border" showContrast />
        <h3 style={h('h5')}>Action and focus</h3>
        <Tokens group="action" showContrast />
        <Table head={['Token', 'Alias', 'Use', 'On white']} rows={[[<span key="a" style={mono}>focus/ring</span>, <span key="b" style={mono}>{aliasOf('color.focus.ring')}</span>, 'Focus ring on every control', <span key="c" style={mono}>{ratio(onWhite(val('color.focus.ring')))}</span>]]} />
      </Block>
      <Block title="Status groups" note="Each meaning has five roles. text is the word, fill is a bar, dot or icon, fill-strong is a solid badge that carries a white label, wash is a tinted background, border is decorative.">
        <div style={cards('18rem')}>
          {STATUS.map((s) => (
            <Card key={s} title={s}>
              {(['text', 'fill', 'fill-strong', 'wash', 'border'] as const).map((r) => {
                const p = `color.status.${s}.${r}` as TokenPath;
                return (
                  <div key={r} style={{ display: 'flex', alignItems: 'center', gap: V['space.icon-label'], padding: `${V['space.hairline']} 0` }}>
                    <span style={{ width: V['space.row-gap'], height: V['space.row-gap'], borderRadius: V['radius.badge'], background: V[p], border: hairline, flex: 'none' }} />
                    <span style={mono}>{s}/{r}</span>
                    <span style={{ ...mono, marginLeft: 'auto' }}>{aliasOf(p).split(' · ')[0]}</span>
                  </div>
                );
              })}
            </Card>
          ))}
        </div>
      </Block>
      <Block title="Colour rules" note="These rules are about live screens. They are rules, not guidance.">
        <div style={cards('18rem')}>
          <Card title="text/brand only works on white">Brand text and a brand wash both resolve to the same step today, so they read the same. Keep it that way if a wash ever changes.</Card>
          <Card title="border/default is not a control boundary">Default borders fail the 3:1 control rule. Inputs, secondary buttons and anything focusable use border/field.</Card>
          <Card title="Status fill is not status text">Fill steps are for bars, dots and icons. The word always uses the text step.</Card>
          <Card title="One accent per view">Purple marks the single primary action and the current selection. Anything else that wants colour gets a status meaning or stays slate.</Card>
        </div>
      </Block>
    </Page>
  );
}

const meta = {
  title: 'AI Learn/Foundations/Colour',
  component: ColourPage,
  parameters: { spec: { source: 'specs/ai-learn/color-system.pdf', version: 'v1.0' }, layout: 'fullscreen' },
} satisfies Meta<typeof ColourPage>;
export default meta;
export const Colour: StoryObj<typeof meta> = { name: 'Colour' };
