import type { ReactNode } from 'react';
import { tokenMeta, tokenValues, type TokenPath } from '../../../tokens/tokens.generated';
import { labelIcons } from '../labelIcons';
import base from '../../Button/docs/ButtonGuidelines.module.css';
import c from './specKit.module.css';

/* Page parts shared by the Link, Tooltip and Number stepper pages. Chrome comes from the Button page's CSS module. */

export { base, c };

/** Inline token name for prose and tables. */
export const cv = (path: string) => <code>{tokenMeta[path as TokenPath].cssVar}</code>;

function Tok({ path }: { path: TokenPath }) {
  const meta = tokenMeta[path];
  const ref = meta.references?.[0];
  return (
    <>
      <code>{meta.cssVar}</code>
      <span className={base.mapped}>{ref ? `→ ${ref}` : String(tokenValues[path])}</span>
    </>
  );
}
/** A stack of tokens, each with the token it points at. */
export const toks = (...paths: string[]) => (
  <div className={c.toks}>
    {paths.map((p) => (
      <div key={p}>
        <Tok path={p as TokenPath} />
      </div>
    ))}
  </div>
);

export function Section({ n, title, intro, children }: { n: string; title: string; intro?: ReactNode; children: ReactNode }) {
  return (
    <section className={base.section} aria-labelledby={`sec-${n}`}>
      <h2 id={`sec-${n}`} className={base.h2}>
        <span>{n}</span>
        {title}
      </h2>
      {intro ? <p className={base.intro}>{intro}</p> : null}
      {children}
    </section>
  );
}

export function Table({ head, rows }: { head: ReactNode[]; rows: ReactNode[][] }) {
  return (
    <div className={base.tableWrap}>
      <table className={base.table}>
        <thead>
          <tr>{head.map((h, i) => <th key={i}>{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>{r.map((cell, j) => <td key={j}>{j === 0 ? <b className={base.strong}>{cell}</b> : cell}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** A demo on a grey stage with a caption underneath. */
export function Card({ title, children, text, white, tall, left }: { title?: ReactNode; children: ReactNode; text: ReactNode; white?: boolean; tall?: boolean; left?: boolean }) {
  return (
    <div className={base.card}>
      <div className={`${c.stage} ${white ? c.stageWhite : ''} ${tall ? c.stageTall : ''} ${left ? c.stageLeft : ''}`}>{children}</div>
      <div className={base.cardBody}>
        {title ? <h3 className={base.cardTitle}>{title}</h3> : null}
        <p className={base.cardText}>{text}</p>
      </div>
    </div>
  );
}

export function DoDont({ ok, text, children }: { ok: boolean; text: ReactNode; children: ReactNode }) {
  return (
    <div className={base.dd}>
      <div className={`${base.ddStage} ${c.ddStage}`}>{children}</div>
      <div className={`${base.ddFoot} ${ok ? '' : base.ddFootBad}`}>
        <span className={`${base.ddIcon} ${ok ? '' : base.ddIconBad}`} aria-hidden="true">
          {ok ? labelIcons.checkCircle : labelIcons.close}
        </span>
        <span>
          <b className={base.strong}>{ok ? 'Do.' : 'Don’t.'}</b> {text}
        </span>
      </div>
    </div>
  );
}

/** The page title block. */
export function Hero({ title, lead, note }: { title: string; lead: ReactNode; note: ReactNode }) {
  return (
    <header>
      <p className={base.eyebrow}>Components</p>
      <h1 className={base.title}>{title}</h1>
      <p className={base.lead}>{lead}</p>
      <p className={c.note}>{note}</p>
    </header>
  );
}

/** Numbered legend and a spec card side by side, as on the Radio page. */
export function Legend({ items }: { items: [string, ReactNode][] }) {
  return (
    <ol className={c.legend}>
      {items.map(([t, d], i) => (
        <li key={t}>
          <span className={c.numDark}>{i + 1}</span>
          <span><b className={base.strong}>{t}</b> – {d}</span>
        </li>
      ))}
    </ol>
  );
}

export function SpecCard({ title, aside, children }: { title: string; aside: string; children: ReactNode }) {
  return (
    <div className={c.specCard}>
      <div className={c.specHead}><b className={base.strong}>{title}</b><span>{aside}</span></div>
      {children}
    </div>
  );
}

/** A callout on a figure: a numbered dot and a label, placed in the figure's pixel space. */
export function Callout({ n, x, y, children }: { n: number; x: number; y: number; children: ReactNode }) {
  return (
    <span className={c.figLabel} style={{ left: x, top: y }}>
      <span className={c.numDark}>{n}</span>
      {children}
    </span>
  );
}
export const Rule = ({ x, y, w, h }: { x: number; y: number; w: number; h: number }) => (
  <span className={c.rule} style={{ left: x, top: y, width: w, height: h }} />
);
