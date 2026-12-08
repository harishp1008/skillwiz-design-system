import { useMemo, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { cssVars, tokenMeta, type TokenLayer, type TokenPath } from '../tokens/tokens.generated';
import { Page, Table, V, allPaths, hairline, mono, muted, val } from './foundations';

/* Every Gateway token in one searchable table. Search matches the token path, CSS variable, value, layer, status and description. */

const LAYERS: ('all' | TokenLayer)[] = ['all', 'primitive', 'semantic', 'component'];
const isColour = (v: string) => /^(#|rgb|hsl)/i.test(v);

function TokenTable() {
  const [q, setQ] = useState('');
  const [layer, setLayer] = useState<'all' | TokenLayer>('all');

  const rows = useMemo(() => {
    const terms = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return allPaths.filter((p) => {
      const m = tokenMeta[p];
      if (layer !== 'all' && m.layer !== layer) return false;
      const hay = [p, m.cssVar, val(p), m.layer, m.status ?? '', m.description ?? ''].join(' ').toLowerCase();
      return terms.every((t) => hay.includes(t));
    });
  }, [q, layer]);

  const chip = (on: boolean) => ({
    height: V['size.control.sm'],
    padding: `0 ${V['space.12']}`,
    border: `${val('size.2')} solid ${on ? V['color.border.brand'] : V['color.border.field']}`,
    borderRadius: V['radius.md'],
    background: on ? V['color.bg.subtle'] : V['color.bg.surface'],
    color: V['color.text.primary'],
    font: 'inherit',
    cursor: 'pointer',
  });

  return (
    <Page eyebrowText="Foundations" title="Tokens" intro={`All ${allPaths.length} Gateway tokens, with the CSS variable, resolved value and layer. Search by name, variable, value or status.`}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: V['space.12'], alignItems: 'center' }}>
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search tokens: bg/canvas, --gw-space, #5B21F6…"
          aria-label="Search tokens"
          style={{ flex: '1 1 320px', maxWidth: V['layout.max-width.form'], height: V['size.control.md'], padding: `0 ${V['space.12']}`, border: `${val('size.2')} solid ${V['color.border.field']}`, borderRadius: V['radius.md'], font: 'inherit', color: V['color.text.primary'], background: V['color.bg.surface'] }}
        />
        <div role="group" aria-label="Filter by layer" style={{ display: 'flex', gap: V['space.8'] }}>
          {LAYERS.map((l) => (
            <button key={l} type="button" aria-pressed={layer === l} onClick={() => setLayer(l)} style={chip(layer === l)}>
              {l === 'all' ? 'All' : l[0]!.toUpperCase() + l.slice(1)}
            </button>
          ))}
        </div>
        <span style={muted} aria-live="polite">{rows.length} of {allPaths.length} tokens</span>
      </div>

      {rows.length === 0 ? (
        <p style={muted}>No tokens match “{q}”.</p>
      ) : (
        <Table
          head={['Token', 'CSS variable', 'Value', 'Layer', 'Status']}
          rows={rows.map((p: TokenPath) => {
            const m = tokenMeta[p];
            const v = val(p);
            return [
              <span key="t" data-token={p}>{p}</span>,
              <code key="c" style={mono}>{cssVars[p].slice(4, -1)}</code>,
              <span key="v" style={{ display: 'inline-flex', alignItems: 'center', gap: V['space.8'] }}>
                {isColour(v) ? <span aria-hidden="true" style={{ width: V['size.icon.md'], height: V['size.icon.md'], borderRadius: V['radius.sm'], border: hairline, background: v, flex: 'none' }} /> : null}
                {v}
              </span>,
              m.layer,
              m.status ?? '',
            ];
          })}
        />
      )}
    </Page>
  );
}

const meta = { title: 'Gateway/Foundations/Tokens', parameters: { spec: { source: null, version: null } }, component: TokenTable } satisfies Meta<typeof TokenTable>;
export default meta;
export const AllTokens: StoryObj<typeof meta> = {};
