import { Fragment, type ReactNode } from 'react';
import { Button } from '../../Button';
import { Textarea, type TextareaProps } from '../Textarea';
import s from './TextareaGuidelines.module.css';
import { TextareaSpec } from './TextareaSpec';

/* The Textarea page, written from the PDF: same sections, numbers, wording and order. */

const Code = ({ children }: { children: ReactNode }) => <code className={s.code}>{children}</code>;
const New = () => <em className={s.new}>NEW</em>;

function Section({ n, title, lead, children }: { n: string; title: string; lead?: ReactNode; children: ReactNode }) {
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
const Stage = ({ children, cls }: { children: ReactNode; cls?: string }) => <div className={`${s.stage} ${s.dots} ${cls ?? ''}`}>{children}</div>;
const Note = ({ title, children }: { title: string; children: ReactNode }) => (
  <div className={`${s.note} ${s.warn}`}><h3>{title}</h3><p>{children}</p></div>
);
const Usage = ({ ok, note, children }: { ok: boolean; note: ReactNode; children: ReactNode }) => (
  <div className={s.uCell}>
    <div className={s.uWell}>{children}</div>
    <div className={`${s.uRule} ${ok ? s.uDo : s.uDont}`} />
    <p className={`${s.foot} ${s.uNote}`}><b className={ok ? s.okText : s.noText}>{ok ? 'Do.' : 'Don’t.'}</b> {note}</p>
  </div>
);

const LONG = 'Recursion is when a function calls itself with a smaller input until it reaches a base case. Each call waits for the next one to return, so the stack grows with the depth. A good answer names the base case, the recursive step and what happens without a base case.';
const words = (n: number) => LONG.split(' ').slice(0, n).join(' ');
const EX = 'e.g. Read the series carefully before you answer';
const Instr = (p: Partial<TextareaProps>) => <Textarea label="Instruction" {...p} />;

/* ---------- 01 Anatomy ---------- */
const parts: { title: string; body: string }[] = [
  { title: 'Label', body: '13/16 medium; “(optional)” in regular when not required.' },
  { title: 'Container', body: 'Radius 12, 1px slate 500, padding 12 14. Starts at 3 lines (84) and grows.' },
  { title: 'Text', body: '14/20 regular, slate 900. Placeholder slate 500 gives an example, never the instruction.' },
  { title: 'Helper / error', body: '12/16 below, 6 gap. Error replaces the helper.' },
  { title: 'Counter', body: 'Characters or words, right-aligned, tabular. Turns red only when over.' },
];
type Pin = { n: number; y: number; dx: number; label: string; side: 'l' | 'r' };
/* The field is 640 wide at 1.6x, shifted 60 right of centre. dx is how far in from its left (l) or right (r) edge the dot sits. */
const pins: Pin[] = [
  { n: 1, side: 'l', y: 82, dx: -14, label: '13/16 · 500' },
  { n: 2, side: 'l', y: 140, dx: 0, label: 'r12 · pad 12 14' },
  { n: 3, side: 'l', y: 190, dx: 160, label: '14/20' },
  { n: 4, side: 'l', y: 260, dx: -14, label: '12/16' },
  { n: 5, side: 'r', y: 260, dx: -14, label: '12/16 · tabular' },
];
function AnatomyFigure() {
  return (
    <div className={`${s.anatomy} ${s.dots}`}>
      <div className={s.aField}>
        <div className={s.zoom}>
          <Textarea label="Explanation" optional defaultValue="Each step adds the next odd number: +5, +7, +9, +11, so the next term is 35 + 13 = 48." helper="Shown to students after they answer" limit={500} forceState="focus" />
        </div>
      </div>
      {pins.map((p) => (
        <Fragment key={p.n}>
          {p.side === 'l' ? (
            <>
              <i className={s.aLeader} style={{ left: 82, top: p.y, right: `calc(50% + ${260 - p.dx}px)` }} />
              <i className={s.aDot} style={{ left: `calc(50% - ${260 - p.dx + 3}px)`, top: p.y - 3 }} />
              <span className={s.aPin} style={{ left: 58, top: p.y - 12 }}>{p.n}</span>
              <span className={s.aLabel} style={{ left: 91, top: p.y - 20 }}>{p.label}</span>
            </>
          ) : (
            <>
              <i className={s.aLeader} style={{ left: `calc(50% + ${380 - p.dx}px)`, top: p.y, right: 82 }} />
              <i className={s.aDot} style={{ left: `calc(50% + ${380 - p.dx - 3}px)`, top: p.y - 3 }} />
              <span className={s.aPin} style={{ right: 58, top: p.y - 12 }}>{p.n}</span>
              <span className={s.aLabel} style={{ right: 91, top: p.y - 20 }}>{p.label}</span>
            </>
          )}
        </Fragment>
      ))}
      <p className={s.aCaption}>Shown at 1.6× · focused, with helper and counter. Purple = parts.</p>
    </div>
  );
}

/* ---------- 02 Height ---------- */
const heights: { name: string; note: string; node: ReactNode }[] = [
  { name: 'Start · 3 lines', note: 'Min 84. Enough for a one-line prompt plus room to keep typing.', node: <Instr placeholder="e.g. Read the series carefully before you answer" /> },
  { name: 'Grows · to 8 lines', note: 'Each new line adds 20 until 8 lines (184).', node: <Instr defaultValue={`${LONG.slice(0, LONG.indexOf('A good answer'))}A good a`} /> },
  { name: 'Scrolls · past 8', note: 'Then scrolls inside; the label and counter stay put.', node: <Textarea label="Model answer" defaultValue={`${LONG} ${LONG.slice(0, 120)}`} /> },
  { name: 'Tall · 6 lines start', note: 'For fields where long answers are expected.', node: <Textarea label="Feedback for this student" rows={6} placeholder="What went well, and one thing to work on" /> },
];

/* ---------- 03 Counters ---------- */
const counters: { name: string; note: string; node: ReactNode }[] = [
  { name: 'Characters', note: 'For short fields with a storage limit.', node: <Instr defaultValue="Read the series carefully before you answer." limit={200} /> },
  { name: 'Words', note: 'For answers marked by length: descriptive questions.', node: <Textarea label="Model answer" defaultValue={words(21)} limit={150} countBy="words" /> },
  { name: 'Over the limit', note: 'Text is kept; save is blocked with a message. Typing isn’t cut off mid-word.', node: <Instr defaultValue={LONG.slice(0, 232)} limit={200} /> },
];

/* ---------- 04 States ---------- */
const states: { name: string; note: string; node: ReactNode }[] = [
  { name: 'Empty', note: 'Placeholder in slate 500.', node: <Instr placeholder={EX} /> },
  { name: 'Hover', note: 'Border to slate 600.', node: <Instr placeholder={EX} forceState="hover" /> },
  { name: 'Focused', note: 'Purple 500 border, violet 200 ring.', node: <Instr defaultValue="Read the series" forceState="focus" /> },
  { name: 'Filled', note: 'Slate 900 text.', node: <Instr defaultValue="Read the series carefully before you answer." /> },
  { name: 'Error', note: 'Red border, message below. On blur or save.', node: <Instr placeholder={EX} error="Write an instruction" /> },
  { name: 'Disabled', note: 'Slate 100 fill; helper says why.', node: <Instr defaultValue="Read the series carefully." disabled helper="Locked after students start" /> },
  { name: 'Read-only', note: 'Slate 50, selectable, in tab order.', node: <Instr defaultValue="Read the series carefully." readOnly helper="From the question" /> },
  { name: 'Optional', note: 'Optional is marked; required isn’t.', node: <Instr optional placeholder={EX} helper="Shown above the question" /> },
];

/* ---------- 05 Textarea or Rich-text editor? ---------- */
const choose: [string, string][] = [
  ['The text is shown as plain text anywhere it appears', 'Students see it formatted: bold, lists, maths, code, images, tables'],
  ['Instructions, feedback, notes, settings descriptions, report reasons', 'Question text, explanations with maths, model answers with code'],
  ['Students type it (descriptive answers in the test screen)', 'Trainers author it in the Question Bank'],
  ['Line breaks are the only structure', 'Structure matters: steps, lists, tables'],
];

/* ---------- 08 Accessibility ---------- */
const a11y: [string, ReactNode][] = [
  ['Element', <>A real <Code>&lt;textarea&gt;</Code> with a <Code>&lt;label for&gt;</Code>; helper and error via <Code>aria-describedby</Code>, <Code>aria-invalid</Code> on error.</>],
  ['Counter', <>Announced politely at 80%, 100% and when over, not on every key: an <Code>aria-live=&quot;polite&quot;</Code> region that updates at those steps.</>],
  ['Limit', <>No <Code>maxlength</Code>: it cuts pasted text silently. Allow the text, show the error, block save.</>],
  ['Keys', 'Enter adds a line. Ctrl/⌘ Enter submits only in single-purpose dialogs (Report), and the button says so in its tooltip.'],
  ['Contrast', 'Border slate 500 4.76:1, text 15.4:1, placeholder slate 500 4.76:1, counter slate 600 7.2:1.'],
];

/* ---------- 10 Tokens ---------- */
const tokenGroups: { group: string; rows: ReactNode[][] }[] = [
  { group: 'Container', rows: [
    ['Padding', '--textarea-pad', '--space-3 · --space-3-5', '12 · 14', '12 14'],
    ['Min / max lines', <>--textarea-rows-min · -max <New /></>, '—', '3 · 8', '84 · 184'],
    ['Border · focus · error', '--field-border · -focus · -error', '--color-border-strong · -brand · -danger', '--slate-500 · purple-500 · red-600', '#64748B'],
    ['Radius', '--field-radius', '--radius-field', '--radius-12', '12px'],
  ] },
  { group: 'Text', rows: [
    ['Body', '--textarea-text', '--color-text-primary · 14/20', '--slate-900', '#0F172A'],
    ['Counter / over', '--field-counter · -counter-over', '--color-text-secondary · --color-text-danger', '--slate-600 · red-700', '#475569'],
    ['Scrollbar', '--textarea-scroll', '--color-border-default', '--slate-300', '#CBD5E1'],
  ] },
];

export function TextareaGuidelines() {
  return (
    <div className={s.page}>
      <header className={s.hero}>
        <p className={s.eyebrow}>Design system v1.1 · 02 Components · Gateway</p>
        <h1 className={s.title}>Textarea</h1>
        <div className={s.heroRow}>
          <p className={s.lead}>Several lines of plain text: instructions, explanations without formatting, feedback, notes and descriptive answers in the student preview. It grows with the text up to a limit, can count characters or words, and shares every state with Text field. When the text needs maths, code or lists, use the Rich-text editor (43) instead.</p>
          <p className={s.meta}>From QB boards Q04, Q05, Q12 · 16 Dec 2026 · Proposed</p>
        </div>
      </header>

      <Section n="01" title="Anatomy" lead="Text field’s label, border, radius 12 and focus ring, with a body that grows.">
        <AnatomyFigure />
        <ol className={s.legend3}>
          {parts.map((p, i) => <li key={p.title}><span className={s.pnumLight}>{i + 1}</span><div><h3>{p.title}</h3><p>{p.body}</p></div></li>)}
        </ol>
      </Section>

      <Section n="02" title="Height" lead="Grows with the text; never asks the trainer to drag a handle.">
        <div className={s.cards4}>
          {heights.map((h) => (
            <div key={h.name} className={s.sizeCard}>
              <Stage cls={s.areaStage}>{h.node}</Stage>
              <h3>{h.name}</h3>
              <p>{h.note}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section n="03" title="Counters" lead="Show a counter only when there is a real limit.">
        <div className={s.cards3}>
          {counters.map((c) => (
            <div key={c.name} className={s.sizeCard}>
              <Stage cls={s.areaStage}>{c.node}</Stage>
              <h3>{c.name}</h3>
              <p>{c.note}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section n="04" title="States" lead="Same eight states as Text field.">
        <div className={s.cards4}>
          {states.map((z) => (
            <div key={z.name} className={s.sizeCard}>
              <Stage cls={s.areaStage}>{z.node}</Stage>
              <h3>{z.name}</h3>
              <p>{z.note}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section n="05" title="Textarea or Rich-text editor?" lead="Both take long text. Pick by what the reader will see.">
        <div className={`${s.tableWrap} ${s.plain}`}>
          <table className={s.table}>
            <thead><tr><th>Use Textarea when</th><th>Use Rich-text editor (43) when</th></tr></thead>
            <tbody>{choose.map(([a, b]) => <tr key={a}><td>{a}</td><td>{b}</td></tr>)}</tbody>
          </table>
        </div>
      </Section>

      <Section n="06" title="In context" lead="Two trainer screens and the student preview.">
        <div className={s.cards3}>
          <div className={s.sizeCard}>
            <Stage cls={s.ctxS}>
              <div className={s.panel}>
                <h4 className="q">Question</h4>
                <Instr optional placeholder={EX} helper="A short prompt shown above the question" />
              </div>
            </Stage>
            <h3>Instruction · Q04</h3>
            <p>Optional, 3 lines, helper says where it shows.</p>
          </div>
          <div className={s.sizeCard}>
            <Stage cls={s.ctxS}>
              <div className={s.panel}>
                <h4>Report this question</h4>
                <Textarea label="What’s wrong?" defaultValue="Option C and D are the same value." limit={300} forceState="focus" />
                <div className={s.btns}><Button variant="tertiary" label="Cancel" /><Button variant="primary" label="Send report" /></div>
              </div>
            </Stage>
            <h3>Report a question · Q03</h3>
            <p>In a dialog with a character limit.</p>
          </div>
          <div className={s.sizeCard}>
            <Stage cls={s.ctxS}>
              <div className={s.panel}>
                <p className={s.stu}>Q 4 of 6 · Descriptive</p>
                <p className={s.stuQ}>Explain recursion in your own words.</p>
                <Textarea label="Your answer" hideLabel defaultValue={words(28)} limit={150} countBy="words" />
              </div>
            </Stage>
            <h3>Student answer · Q05 preview</h3>
            <p>Word count where answers are marked by length.</p>
          </div>
        </div>
      </Section>

      <Section n="07" title="Usage guidelines" lead="Two do/don’t pairs.">
        <div className={s.usageGrid2}>
          <Usage ok note="Label above, an example as placeholder."><div className={s.uBox}><Instr optional placeholder={EX} helper="Shown above the question" /></div></Usage>
          <Usage ok={false} note="The instruction lives in the placeholder and vanishes on the first key."><div className={s.uBox}><Textarea label="Instruction" hideLabel placeholder="Write an instruction to show above the question (optional)" /></div></Usage>
          <Usage ok note="Counter shows how much room is left."><div className={s.uBox}><Textarea label="Model answer" defaultValue={words(19)} limit={150} countBy="words" /></div></Usage>
          <Usage ok={false} note="A fixed 3-line box with a scrollbar from the second sentence."><div className={s.uBox}><Textarea label="Model answer" rows={3} maxRows={3} defaultValue={LONG.slice(0, 160)} /></div></Usage>
        </div>
      </Section>

      <Section n="08" title="Accessibility" lead="Keyboard and screen reader.">
        <div className={`${s.tableWrap} ${s.plain}`}>
          <table className={s.table}>
            <thead><tr><th>Topic</th><th>Rule</th></tr></thead>
            <tbody>{a11y.map(([t, r]) => <tr key={t}><td className={s.strong}>{t}</td><td>{r}</td></tr>)}</tbody>
          </table>
        </div>
      </Section>

      <Section n="09" title="Against Gateway foundations" lead="Where the QB boards differ.">
        <div className={s.cards2n}>
          <Note title="Radius 12 already, padding 16">QB “large text areas use a 12px radius and 16px padding”. Gateway keeps radius 12, padding 12 14 to line up with Text field.</Note>
          <Note title="Drag handles">QB textareas show the browser resize handle. Gateway grows automatically; no handle.</Note>
          <Note title="Border slate 300">Moves to slate 500 for 3:1, as Text field.</Note>
          <Note title="Rich editor used for plain notes">Some QB notes fields use the full rich editor. If students never see formatting, use Textarea.</Note>
        </div>
      </Section>

      <Section n="10" title="Tokens" lead="Shares Text field’s tokens; these are the extra ones.">
        <div className={`${s.tableWrap} ${s.tableCard}`}>
          <table className={s.table}>
            <thead><tr>{['Property', 'Component token', 'Semantic token', 'Primitive', 'Value'].map((h) => <th key={h}>{h}</th>)}</tr></thead>
            <tbody>
              {tokenGroups.map((g) => (
                <Fragment key={g.group}>
                  <tr className={s.groupRow}><td colSpan={5}>{g.group.toUpperCase()}</td></tr>
                  {g.rows.map((r, i) => (
                    <tr key={`${g.group}-${i}`}>
                      <td>{r[0]}</td>
                      <td><span className={s.mono}>{r[1]}</span></td>
                      <td><span className={s.mono}>{r[2]}</span></td>
                      <td><span className={s.mono}>{r[3]}</span></td>
                      <td className={s.mono}>{r[4]}</td>
                    </tr>
                  ))}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
        <p className={s.foot}>Story IDs when built: <Code>gateway-components-textarea--guidelines</Code>, <Code>--playground</Code>. Props: <Code>label</Code>, <Code>rows</Code> (default 3), <Code>maxRows</Code> (default 8), <Code>limit</Code>, <Code>countBy</Code> (characters · words), <Code>helper</Code>, <Code>error</Code>, <Code>optional</Code>, <Code>disabled</Code>, <Code>readOnly</Code>. Inventory row A-P24.</p>
      </Section>
      <Section n="11" title="Spec for code" lead="Machine-readable version of this page. Engineers and code assistants read this first: where the source is, copy-paste code, and every prop."><TextareaSpec /></Section>
    </div>
  );
}
