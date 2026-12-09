import type { ReactNode } from 'react';
import s from './TopNavigationDocs.module.css';

/* Shared page chrome for the three Top navigation pages, laid out like the Gateway component pages. */

export const Code = ({ children }: { children: ReactNode }) => <code className={s.code}>{children}</code>;

export function Page({ title, lead, meta, children }: { title: string; lead: ReactNode; meta: string; children: ReactNode }) {
  return (
    <div className={s.page}>
      <header className={s.hero}>
        <p className={s.eyebrow}>Design system v1.1 · 02 Components · Gateway</p>
        <h1 className={s.title}>{title}</h1>
        <div className={s.heroRow}>
          <p className={s.lead}>{lead}</p>
          <p className={s.meta}>{meta}</p>
        </div>
      </header>
      {children}
    </div>
  );
}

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

export function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className={`${s.tableWrap} ${s.tableCard}`}>
      <table className={s.table}>
        <thead>
          <tr>{head.map((h) => <th key={h}>{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export const Note = ({ title, children }: { title: string; children: ReactNode }) => (
  <div className={s.note}><h3>{title}</h3><p>{children}</p></div>
);

export function Legend({ items }: { items: { title: string; body: ReactNode }[] }) {
  return (
    <ol className={s.legend2}>
      {items.map((it, i) => (
        <li key={it.title}>
          <span className={s.pnum}>{i + 1}</span>
          <div><h3>{it.title}</h3><p>{it.body}</p></div>
        </li>
      ))}
    </ol>
  );
}

/** A figure with numbered pins to its left. `y` is each pin's centre, measured from the top of the figure. */
export function Pinned({ pins, children }: { pins: number[]; children: ReactNode }) {
  return (
    <div className={s.anatStage}>
      <div className={s.anatWrap}>
        {pins.map((y, i) => (
          <div key={i} className={s.pin} style={{ top: y }}><span>{i + 1}</span></div>
        ))}
        {children}
      </div>
    </div>
  );
}

export const Cards = ({ cols, children }: { cols: 2 | 3; children: ReactNode }) => <div className={cols === 2 ? s.cards2 : s.cards3}>{children}</div>;
