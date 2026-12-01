// Shared page chrome for the AI Learn foundation pages, laid out like the PDF pages. Every visual value comes from the generated tokens.
import type { CSSProperties, ReactNode } from 'react';
import { cssVars, tokenMeta, tokenValues, type TokenPath } from '../tokens/tokens.generated';

export const V = cssVars;
export const val = (p: TokenPath): string => String(tokenValues[p]);
export const allPaths = Object.keys(cssVars) as TokenPath[];
export const pathsWhere = (prefix: string, layer: 'primitive' | 'semantic' | 'component'): TokenPath[] =>
  allPaths.filter((p) => p.startsWith(prefix) && tokenMeta[p].layer === layer);

const lum = (hex: string): number => {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * (c[0] ?? 0) + 0.7152 * (c[1] ?? 0) + 0.0722 * (c[2] ?? 0);
};
/** WCAG contrast of a hex colour against white. */
export const onWhite = (hex: string): number => 1.05 / (lum(hex) + 0.05);

export const hairline = `${val('size.2')} solid ${V['color.border.subtle']}`;
export const mono: CSSProperties = { fontFamily: V['font.family.code'], fontSize: V['type.caption.size'] };
export const muted: CSSProperties = { color: V['color.text.muted'], fontSize: V['type.body.sm.size'], lineHeight: V['type.body.sm.line-height'] };
export const eyebrow: CSSProperties = { fontSize: V['type.overline.size'], lineHeight: V['type.overline.line-height'], fontWeight: V['type.overline.weight'], letterSpacing: V['type.overline.letter-spacing'], textTransform: 'uppercase' };
export const h = (k: 'h1' | 'h2' | 'h3' | 'h4' | 'h5'): CSSProperties => ({ margin: 0, fontSize: V[`type.heading.${k}.size`], lineHeight: V[`type.heading.${k}.line-height`], fontWeight: V[`type.heading.${k}.weight`], letterSpacing: V[`type.heading.${k}.letter-spacing`] });

export function Frame({ children }: { children: ReactNode }) {
  return (
    <div style={{ fontFamily: V['font.family.base'], background: V['color.bg.surface'], color: V['color.text.primary'], padding: `${V['space.section-gap-lg']} ${V['space.page-gutter']}`, display: 'flex', flexDirection: 'column', gap: V['space.section-gap-lg'] }}>
      {children}
    </div>
  );
}

export function Page({ eyebrowText, title, intro, children }: { eyebrowText: string; title: string; intro: ReactNode; children: ReactNode }) {
  return (
    <Frame>
      <header style={{ display: 'flex', flexDirection: 'column', gap: V['space.icon-label'] }}>
        <div style={eyebrow}>{eyebrowText}</div>
        <h1 style={h('h1')}>{title}</h1>
        <p style={{ margin: 0, maxWidth: V['layout.max-width.form'], color: V['color.text.secondary'] }}>{intro}</p>
      </header>
      {children}
    </Frame>
  );
}

export function Block({ title, note, children }: { title: string; note?: ReactNode; children: ReactNode }) {
  return (
    <section style={{ borderTop: hairline, paddingTop: V['space.section-gap-lg'], display: 'flex', flexDirection: 'column', gap: V['space.card-gap'] }}>
      <div>
        <h2 style={h('h3')}>{title}</h2>
        {note ? <p style={{ ...muted, margin: V['space.segment'] + ' 0 0' }}>{note}</p> : null}
      </div>
      {children}
    </section>
  );
}

export function Card({ title, children, style }: { title?: ReactNode; children: ReactNode; style?: CSSProperties }) {
  return (
    <div style={{ border: hairline, borderRadius: V['radius.feature-card'], padding: V['space.card-padding'], display: 'flex', flexDirection: 'column', gap: V['space.icon-label'], background: V['color.bg.surface'], ...style }}>
      {title ? <div style={h('h5')}>{title}</div> : null}
      <div style={muted}>{children}</div>
    </div>
  );
}

export const cards = (min: string): CSSProperties => ({ display: 'grid', gridTemplateColumns: `repeat(auto-fit, minmax(${min}, 1fr))`, gap: V['space.card-gap'] });

export function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  const cell: CSSProperties = { padding: `${V['space.row-gap']} ${V['space.card-gap']}`, textAlign: 'left', verticalAlign: 'middle', borderBottom: hairline };
  return (
    <table style={{ borderCollapse: 'collapse', width: '100%' }}>
      <thead>
        <tr style={{ background: V['color.bg.canvas'] }}>
          {head.map((c) => (
            <th key={c} style={{ ...cell, ...eyebrow, color: V['color.text.secondary'] }}>{c}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i}>
            {r.map((c, j) => (
              <td key={j} style={cell}>{c}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** A token path written the way the PDF writes it: bg/canvas. */
export const slashName = (p: string, drop: number): string => p.split('.').slice(drop).join('/');
/** The primitive a semantic token points at, written ramp/step. */
export const aliasOf = (p: TokenPath): string => {
  const t = tokenMeta[p].references?.[0];
  return t ? `${t.split('.').slice(1).join('/')} · ${val(t)}` : '';
};
