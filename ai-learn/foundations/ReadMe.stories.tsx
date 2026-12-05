import type { Meta, StoryObj } from '@storybook/react-vite';
import { V, Block, Card, Frame, Table, cards, eyebrow, h, hairline, mono, muted, val } from './foundations';

const FLEX: [string, string, string][] = [
  ['Brand theme', 'Swap the primitives a semantic token points at. A university white-label or a regional student theme becomes a new mapping file; components and screens stay untouched.', '[data-brand="…"] { --ail-color-action-primary: … }'],
  ['Mode', 'Light ships first. Dark is a second semantic mapping over the same primitives. No component edits.', '[data-theme="dark"] { --ail-color-bg-surface: … }'],
  ['Density', 'Comfortable for students, compact for trainer tables and admin. Component tokens change control height, row height and padding.', '<section data-density="compact"> … </section>'],
  ['Product', 'Placement Hub, Question Bank and the student app share layers 1–2. Each can add its own component tokens without forking the foundation.', '--ail-qb-row-flag-gap: var(--ail-space-2)'],
];
const NAMING: [string, string, string][] = [
  ['Primitive', '{ramp}-{step}', 'purple-500, slate-200'],
  ['Semantic', '{group}-{role}[-{state}]', 'bg-brand-wash, text-on-brand-wash, action-hover'],
  ['Status', '{status}-{role}', 'success-text, warning-fill-strong'],
  ['Component', '{component}-{part}-{property}[-{state}]', 'btn-primary-bg-hover, field-border-error'],
  ['Figma variable', '{group}/{role}', 'bg/brand-wash · two collections: Primitives (hidden) and Semantic'],
  ['Figma component', '{Category}/{Component}', 'Form/Text field · properties in sentence case: State, Size, Type'],
];
const GROWS: [string, string][] = [['Propose', 'Open a request with the screen, the gap and why an existing component can’t stretch to cover it.'], ['Check', 'Search the inventory. Prefer a new variant or a component token over a new component.'], ['Build', 'Tokens only — no raw hex, no primitives. All states: default, hover, pressed, focus, disabled, loading or error.'], ['Review', 'Contrast measured, 44px targets, keyboard path, longest real string, empty and error states.'], ['Release', 'Semantic version: patch = value tweak, minor = new token or variant, major = rename or removal. Log it.']];

function Layer({ n, title, code, text, bg }: { n: string; title: string; code: string; text: string; bg: string }) {
  return (
    <div style={{ background: bg, borderRadius: V['radius.feature-card'], padding: V['space.card-padding'], display: 'flex', flexDirection: 'column', gap: V['space.icon-label'] }}>
      <div style={{ ...eyebrow, color: V['color.text.secondary'] }}>{n}</div>
      <div style={h('h3')}>{title}</div>
      <code style={{ ...mono, background: V['color.bg.surface'], borderRadius: V['radius.menu-item'], padding: V['space.icon-label'] }}>{code}</code>
      <div style={muted}>{text}</div>
    </div>
  );
}

function ReadMe() {
  return (
    <Frame>
      <header style={{ background: V['color.purple.900'], color: V['color.text.inverse'], borderRadius: V['radius.2xl'], padding: V['space.page-gutter'], display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: V['space.section-gap'] }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: V['space.row-gap'], maxWidth: V['layout.max-width.form'] }}>
          <div style={{ ...eyebrow, color: V['color.purple.200'] }}>Skillwiz AI Learn · Design system v1.0</div>
          <h1 style={{ ...h('h1'), fontSize: V['type.display.sm.size'], lineHeight: V['type.display.sm.line-height'], fontWeight: V['type.display.sm.weight'], letterSpacing: V['type.display.sm.letter-spacing'] }}>One system for every SkillWiz surface</h1>
          <p style={{ margin: 0, color: V['color.purple.200'] }}>Built from the 30 Oct style guide and the Question Bank screens. Inter and purple. Three token layers so a new brand, a dark mode or a denser trainer view is a remap, not a redesign.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, max-content)', gap: `${V['space.card-gap']} ${V['space.section-gap-lg']}` }}>
          {[['Inter', 'Typeface'], [val('color.purple.500'), 'purple/500'], ['12 / 8 / 4', 'Grid columns'], ['31 Oct 2026', 'Updated']].map(([a, b]) => (
            <div key={b}>
              <div style={h('h4')}>{a}</div>
              <div style={{ ...muted, color: V['color.purple.300'] }}>{b}</div>
            </div>
          ))}
        </div>
      </header>
      <Block title="Principles">
        <div style={cards('14rem')}>
          <Card title="The interface is quiet, progress is loud">Slate surfaces and one accent. Colour, weight and motion go to the thing that moved: a score, a filled segment, a saved question.</Card>
          <Card title="One primary action per view">Purple marks the single next step and the current selection. Everything else is secondary, tertiary or neutral.</Card>
          <Card title="Show the gap honestly">Numbers come with a denominator: “2 of 3 added”, “Hard needs 11 more”. Never a bare number.</Card>
          <Card title="Accessible by default">4.5:1 text, 3:1 control edges and focus, 44px targets, every colour cue also has a word or shape.</Card>
        </div>
      </Block>
      <Block title="How the tokens are layered" note="Each layer only points at the one before it. That is what makes the system scalable: change a value once and every screen follows; add a product and it reuses the semantic layer.">
        <div style={cards('13rem')}>
          <Layer n="Layer 1" title="Primitives" code="--ail-color-purple-500: #5E27F5" text="Raw ramps. Hidden from designers. Never used in a screen." bg={V['color.bg.subtle']} />
          <Layer n="Layer 2" title="Semantic" code="--ail-color-action-primary: var(--ail-color-purple-500)" text="A job, not a colour. The only layer screens use." bg={V['color.bg.brand-wash']} />
          <Layer n="Layer 3" title="Component" code="--ail-btn-primary-bg: var(--ail-color-action-primary)" text="Per component, per density. Lets one component change without touching others." bg={V['color.status.progress.wash']} />
          <Card title="Output: Screen">Question Bank header button. Screens use components.</Card>
        </div>
      </Block>
      <Block title="Built to flex" note="Four axes of change, each handled at one layer. Density sizes exist as tokens today; the switches are structured for and documented here.">
        <div style={cards('22rem')}>
          {FLEX.map(([t, d, c]) => (
            <Card key={t} title={t}>{d}<code style={{ ...mono, display: 'block', marginTop: V['space.row-gap'], background: V['color.bg.canvas'], border: hairline, borderRadius: V['radius.menu-item'], padding: V['space.icon-label'] }}>{c}</code></Card>
          ))}
        </div>
      </Block>
      <Block title="Naming">
        <Table head={['Level', 'Pattern', 'Examples']} rows={NAMING.map(([a, b, c]) => [a, <span key="b" style={mono}>{b}</span>, <span key="c" style={mono}>{c}</span>])} />
      </Block>
      <Block title="How it grows" note="A small, repeatable path keeps the system from forking as more trainers, products and designers join.">
        <div style={cards('11rem')}>
          {GROWS.map(([t, d], i) => (
            <Card key={t} title={<><span style={{ ...mono, background: V['color.action.primary'], color: V['color.text.inverse'], borderRadius: V['radius.badge'], padding: `${V['space.hairline']} ${V['space.icon-label']}`, marginRight: V['space.icon-label'] }}>{i + 1}</span>{t}</>}>{d}</Card>
          ))}
        </div>
      </Block>
    </Frame>
  );
}

const meta = {
  title: 'AI Learn/Read me',
  component: ReadMe,
  parameters: { spec: { source: 'specs/ai-learn/read-me.pdf', version: 'v1.0' }, layout: 'fullscreen' },
} satisfies Meta<typeof ReadMe>;
export default meta;
export const ReadMe_: StoryObj<typeof meta> = { name: 'Read me' };
