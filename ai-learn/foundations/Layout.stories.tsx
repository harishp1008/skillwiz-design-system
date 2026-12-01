import type { Meta, StoryObj } from '@storybook/react-vite';
import { V, Block, Card, Page, Table, cards, hairline, mono, muted, val } from './foundations';
import type { TokenPath } from '../tokens/tokens.generated';

const SPACE: [string, string][] = [['0-5', 'Hairline gaps, badge offset'], ['1', 'Segment gaps, icon-button groups'], ['1-5', 'Label → field, field → helper'], ['2', 'Icon → label, chip gaps'], ['3', 'Row gaps inside cards, field padding'], ['4', 'Card gaps, modal body rhythm'], ['5', 'Card padding, field stack'], ['6', 'Section gaps, list → panel'], ['8', 'Page side padding'], ['10', 'Large section gaps'], ['12', 'Empty-state padding'], ['16', 'Page top on marketing'], ['20', 'Hero spacing']];
const RADIUS: [string, string][] = [['xs', 'Focus ring on links, tiny marks'], ['sm', 'Checkbox, small badge, kbd'], ['md', 'Menu item, tab chip, icon tile'], ['lg', 'List rows, menus, alerts'], ['xl', 'Modals, drawers'], ['2xl', 'Hero and feature cards'], ['pill', 'Buttons, chips, search, progress']];
const ELEVATION: [string, string][] = [['shadow-0', 'Flat cards with a border'], ['shadow-1', 'Resting surface, selected segment'], ['shadow-2', 'Raised: popovers, hovered card'], ['shadow-3', 'Dropdowns, menus, filter panel'], ['shadow-4', 'Modals, side sheets'], ['shadow-brand', 'Primary button only']];
const GRID: [string, string][] = [['xl', 'Question Bank: rail 76 · subjects 280 · list · panel 420'], ['lg', 'Side panel overlays the list'], ['md', 'Subjects collapse to a drawer'], ['sm', 'Single column; preview is a tab'], ['xs', 'Mobile: bottom sheet for details']];
const EASE: [string, string][] = [['standard', 'Most transitions'], ['enter', 'Things arriving'], ['exit', 'Things leaving']];
const DUR: [string, string][] = [['fast', 'Hover, press, toggle, checkbox'], ['base', 'Menu and popover enter/exit, expand'], ['slow', 'Side panel, drawer, modal'], ['page', 'Route change']];
const BP: Record<string, string> = { xl: '≥ 1440', lg: '1024 – 1439', md: '768 – 1023', sm: '480 – 767', xs: '< 480' };
const t = (s: string) => s as TokenPath;

function LayoutPage() {
  return (
    <Page eyebrowText="Design system v1.0 · 01 Foundations" title="Layout, shape and motion" intro="A 4px spacing base, a 12 / 8 / 4 column grid, seven radii, five elevations and four durations. Spacing between things comes from gap, never per-element margins.">
      <Block title="Spacing" note="Only these values. Control heights are fixed (36 / 40 / 44) and their vertical padding is derived, not picked from this scale.">
        <Table head={['Token', 'Value', 'Scale', 'Use']} rows={SPACE.map(([k, u]) => [
          <span key="a" style={mono}>space-{k}</span>,
          <span key="b" style={mono}>{val(t(`space.${k}`))}</span>,
          <span key="c" style={{ display: 'block', height: V['space.1'], width: V[t(`space.${k}`)], background: V['color.action.primary'], borderRadius: V['radius.focus'] }} />,
          <span key="d" style={muted}>{u}</span>,
        ])} />
      </Block>
      <Block title="Radius" note="Buttons are always pills. Fields use 12px, cards 16px (component tokens field.radius and card.radius).">
        <div style={cards('8rem')}>
          {RADIUS.map(([k, u]) => (
            <div key={k} style={{ display: 'flex', flexDirection: 'column', gap: V['space.icon-label'] }}>
              <div style={{ height: V['space.page-top'], background: V['color.bg.brand-wash-light'], border: `${val('size.2')} solid ${V['color.border.brand']}`, borderRadius: V[t(`radius.${k}`)] }} />
              <span style={mono}>radius-{k}</span>
              <span style={mono}>{val(t(`radius.${k}`))}</span>
              <span style={muted}>{u}</span>
            </div>
          ))}
        </div>
      </Block>
      <Block title="Elevation" note="Assigned by role, not by nesting depth. A surface uses a border or a shadow, not both, except menus and modals. The PDF draws the shadows but gives no values, so no shadow tokens exist yet.">
        <div style={cards('9rem')}>
          {ELEVATION.map(([k, u]) => (
            <div key={k} style={{ display: 'flex', flexDirection: 'column', gap: V['space.icon-label'] }}>
              <div style={{ height: V['space.page-top'], border: hairline, borderRadius: V['radius.lg'], background: k === 'shadow-brand' ? V['color.action.primary'] : V['color.bg.surface'] }} />
              <span style={mono}>{k}</span>
              <span style={muted}>{u}</span>
            </div>
          ))}
        </div>
      </Block>
      <Block title="Grid and breakpoints" note="12 / 8 / 4 columns. Max content width 1280. Centred form column max 560.">
        <Table head={['Name', 'Width', 'Columns', 'Gutter', 'Margin', 'Behaviour']} rows={GRID.map(([k, b]) => [
          <span key="a" style={mono}>{k}</span>, BP[k],
          <span key="c" style={mono}>{val(t(`layout.columns.${k}`))}</span>,
          <span key="d" style={mono}>{val(t(`layout.gutter.${k}`))}</span>,
          <span key="e" style={mono}>{val(t(`layout.margin.${k}`))}</span>,
          <span key="f" style={muted}>{b}</span>,
        ])} />
      </Block>
      <Block title="Motion" note="Fast and physical, never bouncy. Animate transform and opacity only. prefers-reduced-motion shortens durations to about zero; it never removes the state change.">
        <div style={cards('20rem')}>
          <Table head={['Duration', 'Value', 'Use']} rows={DUR.map(([k, u]) => [<span key="a" style={mono}>dur-{k}</span>, <span key="b" style={mono}>{val(t(`motion.duration.${k}`))}</span>, <span key="c" style={muted}>{u}</span>])} />
          <Table head={['Easing', 'Value', 'Use']} rows={EASE.map(([k, u]) => [<span key="a" style={mono}>ease-{k}</span>, <span key="b" style={mono}>{val(t(`motion.easing.${k}`))}</span>, <span key="c" style={muted}>{u}</span>])} />
        </div>
      </Block>
    </Page>
  );
}
void Card;

const meta = {
  title: 'AI Learn/Foundations/Layout, shape and motion',
  component: LayoutPage,
  parameters: { spec: { source: 'specs/ai-learn/layout-shape-motion.pdf', version: 'v1.0' }, layout: 'fullscreen' },
} satisfies Meta<typeof LayoutPage>;
export default meta;
export const Layout: StoryObj<typeof meta> = { name: 'Layout, shape and motion' };
