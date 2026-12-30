import { Fragment, type ReactNode } from 'react';
import s from './TableDocs.module.css';

/* Page chrome shared by the two Table pages. */
export const Code = ({ children }: { children: ReactNode }) => <code className={s.code}>{children}</code>;
export const New = () => <em className={s.new}>NEW</em>;

export function Section({ n, title, lead, children }: { n: string; title: string; lead?: ReactNode; children: ReactNode }) {
  return (
    <section className={s.section}>
      <header className={s.sectionHead}>
        <span className={s.num}>{n}</span>
        <h2 className={s.h2}>{title}</h2>
        {lead ? <p className={s.sub}>{lead}</p> : null}
      </header>
      {children}
    </section>
  );
}
export function Hero({ title, lead, meta }: { title: string; lead: string; meta: string }) {
  return (
    <header className={s.hero}>
      <p className={s.eyebrow}>Design system v1.1 · 02 Components · Gateway</p>
      <h1 className={s.title}>{title}</h1>
      <div className={s.heroRow}><p className={s.lead}>{lead}</p><p className={s.meta}>{meta}</p></div>
    </header>
  );
}
/** A rule table: first column bold. */
export function Rules({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className={`${s.tableWrap} ${s.plain}`}>
      <table className={s.table}>
        <thead><tr>{head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
        <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j} className={j === 0 ? s.strong : undefined}>{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}
export const Card = ({ name, note, stage, children }: { name: string; note?: ReactNode; stage?: string; children: ReactNode }) => (
  <div className={s.card}>
    <div className={`${s.stage} ${s.dots} ${stage ?? ''}`}>{children}</div>
    <h3>{name}</h3>
    {note ? <p>{note}</p> : null}
  </div>
);
export type TokenGroup = { group?: string; rows: [ReactNode, ReactNode, ReactNode, ReactNode, string, string?][] };
export function Tokens({ groups }: { groups: TokenGroup[] }) {
  return (
    <div className={`${s.tableWrap} ${s.tableCard}`}>
      <table className={s.table}>
        <thead><tr>{['Property', 'Component token', 'Semantic token', 'Primitive', 'Value'].map((h) => <th key={h}>{h}</th>)}</tr></thead>
        <tbody>
          {groups.map((g, gi) => (
            <Fragment key={gi}>
              {g.group ? <tr className={s.groupRow}><td colSpan={5}>{g.group}</td></tr> : null}
              {g.rows.map(([p, c, se, pr, v, swatch], i) => (
                <tr key={i}>
                  <td>{p}</td>
                  <td><span className={s.mono}>{c}</span></td>
                  <td><span className={s.mono}>{se}</span></td>
                  <td><span className={s.mono}>{pr}</span></td>
                  <td className={s.mono}>{swatch ? <i className={s.swatch} style={{ background: `var(--gw-color-${swatch})` }} /> : null}{v}</td>
                </tr>
              ))}
            </Fragment>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Prop, type, default, description. A leading * on the prop marks a GATEWAY addition. */
export type PropRow = [string, string, string, string];
export function Props({ rows, first = 'Prop' }: { rows: PropRow[]; first?: string }) {
  return (
    <div className={`${s.tableWrap} ${s.plain}`}>
      <table className={`${s.table} ${s.props}`}>
        <thead><tr>{[first, 'Type', 'Default', 'Description'].map((h) => <th key={h}>{h}</th>)}</tr></thead>
        <tbody>
          {rows.map(([prop, type, def, note]) => (
            <tr key={prop}>
              <td><Code>{prop.replace('*', '')}</Code>{prop.startsWith('*') ? <b className={s.gateway}>GATEWAY</b> : null}</td>
              <td><Code>{type}</Code></td>
              <td>{def}</td>
              <td>{note}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
