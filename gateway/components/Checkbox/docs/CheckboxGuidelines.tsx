import { useState, type ReactNode } from 'react';
import { pathsWhere, val } from '../../../foundations/foundations';
import { Checkbox, CheckboxChildren, CheckboxGroup } from '../Checkbox';
import s from './CheckboxGuidelines.module.css';
import { CheckboxSpec } from './CheckboxSpec';

/* The Checkbox page, laid out like the PDF: numbered sections with the PDF's own numbers. Section 10 (tokens) is generated from the token files. */

const Code = ({ children }: { children: ReactNode }) => <code className={s.code}>{children}</code>;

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

function Table({ head, rows, cls }: { head: string[]; rows: ReactNode[][]; cls?: string }) {
  return (
    <div className={`${s.tableWrap} ${cls ?? ''}`}>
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

function Pair({ good, bad, goodNote, badNote }: { good: ReactNode; bad: ReactNode; goodNote: ReactNode; badNote: ReactNode }) {
  return (
    <div className={s.pair}>
      <div>
        <div className={s.well}>{good}</div>
        <p className={`${s.verdict} ${s.do}`}><b>Do.</b> {goodNote}</p>
      </div>
      <div>
        <div className={s.well}>{bad}</div>
        <p className={`${s.verdict} ${s.dont}`}><b>Don&apos;t.</b> {badNote}</p>
      </div>
    </div>
  );
}

const Card = ({ title, children, demo }: { title: string; children: ReactNode; demo: ReactNode }) => (
  <div className={s.demoCard}>
    <div className={s.demoStage}>{demo}</div>
    <h3>{title}</h3>
    <p>{children}</p>
  </div>
);

/* ---------- 01 Anatomy ---------- */
const parts: [string, ReactNode][] = [
  ['Box', <>20 × 20, radius <Code>6px</Code>. Off: white fill, 1.8px border. On and indeterminate: solid fill, no visible border. Never resize it; size comes from the row.</>],
  ['Glyph', <>Check: 8 × 5.5 path, 2px white stroke, centred. Indeterminate: 10 × 2 bar, radius 1, at 5,9. Always white on the fill.</>],
  ['Label', <>Inter 400, 14/21 (<Code>body/md</Code>), slate 600. Sentence case, says what is true when checked. Wraps under itself, never under the box.</>],
  ['Focus ring', <>4px violet 200 ring outside the box, drawn with box-shadow so nothing shifts. Keyboard focus only (<Code>:focus-visible</Code>).</>],
  ['Hit area', <>Box + gap + label. At least 24 × 24px; add 2px vertical padding to the row so the box never stands alone as the target.</>],
];

function Anatomy() {
  return (
    <>
      <div className={s.anatStage}>
        <div className={s.zoom3}>
          <Checkbox checked readOnly label="Easy" forceState="focus" />
        </div>
        <div className={s.measures}>
          <span>radius 6</span>
          <span>20 × 20 · border 1.8</span>
          <span>body/md 14/21</span>
          <span>gap 10</span>
          <span>ring 4</span>
          <span>h 21</span>
        </div>
        <p className={s.figNote}>Shown at 3× · checked + focused. Purple = parts, red = spacing.</p>
      </div>
      <ol className={s.legend}>
        {parts.map(([t, d], i) => (
          <li key={t}>
            <span className={s.pnum}>{i + 1}</span>
            <div>
              <strong>{t}</strong>
              <p>{d}</p>
            </div>
          </li>
        ))}
      </ol>
      <Table
        head={['Property', 'Value', 'Note']}
        rows={[
          ['Box', <Code key="a">20 × 20 · radius 6 · border 1.8</Code>, 'Border is inside the box (border-box)'],
          ['Gap box ↔ label', <Code key="b">10</Code>, 'Children of a group indent 30 (box + gap)'],
          ['Alignment', <Code key="c">align-items: flex-start</Code>, 'Box sits on the label’s first line; with 21px text it is 0.5px off centre. A wrapped label keeps the box at the top.'],
          ['Check', <Code key="d">8 × 5.5 · stroke 2 · white</Code>, 'The PDF nudges it up 0.25px on hover, focus, error and disabled; treated as rounding and not built'],
          ['Indeterminate bar', <Code key="e">10 × 2 · radius 1 · x 5 y 9</Code>, 'Same in every state'],
          ['Label', <Code key="f">Inter 400 · 14/21</Code>, <><Code key="g">type/body-md</Code> + <Code key="h">text-secondary</Code></>],
        ]}
      />
    </>
  );
}

/* ---------- 02 Values ---------- */
function Values() {
  return (
    <div className={s.valueGrid}>
      <div className={s.vbox}>
        <div className={s.demo}><Checkbox readOnly label="Checkbox" /></div>
        <h3>Off</h3>
        <p>Not selected. White box, slate border.</p>
        <p className={s.eg}>Unchecked filters · terms not yet accepted</p>
        <span className={s.badge}>Default</span>
      </div>
      <div className={s.vbox}>
        <div className={s.demo}><Checkbox defaultChecked label="Checkbox" /></div>
        <h3>On</h3>
        <p>Selected. Purple 500 fill, white check.</p>
        <p className={s.eg}>Easy ✓ · Include explanations ✓</p>
        <span className={s.badge}>aria-checked=&quot;true&quot;</span>
      </div>
      <div className={s.vbox}>
        <div className={s.demo}><Checkbox indeterminate label="Checkbox" /></div>
        <h3>Indeterminate</h3>
        <p>Some children are on, not all. Purple fill, white bar.</p>
        <p className={s.eg}>Select all, when 3 of 92 rows are picked</p>
        <span className={s.badge}>Parents only</span>
      </div>
    </div>
  );
}

/* ---------- 03 States ---------- */
type Val = 'off' | 'on' | 'mixed';
const stateRows: [string, string, Val][] = [
  ['Off', 'Checked=off', 'off'],
  ['On', 'Checked=On', 'on'],
  ['Indeterminate', 'Checked=Intermediate', 'mixed'],
];
function cell(v: Val, st: 'default' | 'hover' | 'focus' | 'error' | 'disabled') {
  return (
    <Checkbox
      key={`${v}${st}`}
      readOnly
      defaultChecked={v === 'on'}
      indeterminate={v === 'mixed'}
      label="Checkbox"
      disabled={st === 'disabled'}
      error={st === 'error' ? '' : undefined}
      forceState={st === 'hover' ? 'hover' : st === 'focus' ? 'focus' : undefined}
    />
  );
}
function States() {
  const cols = ['Default', 'Hover', 'Focused', 'Error', 'Disabled'];
  return (
    <>
      <div className={s.stGrid}>
        <span className={s.stHead}>Value</span>
        {cols.map((c) => <span key={c} className={s.stHead}>{c}</span>)}
        {stateRows.map(([name, code, v]) => (
          <StateRow key={name} name={name} code={code} v={v} />
        ))}
      </div>
      <div className={s.cardsStack}>
        <div className={s.note}><h3>Hover darkens, it doesn&apos;t move</h3><p>Off: fill goes to slate 50, border to slate 500. On and indeterminate: the fill goes one step darker (the PDF says #5323D6; see Decisions needed). No lift, no shadow; the box never changes size.</p></div>
        <div className={s.note}><h3>Focus is a ring plus a purple edge</h3><p>Off: the border turns purple 500 and the 4px violet 200 ring appears. On: the fill stays purple 500 and only the ring is added. Same ring as the Button.</p></div>
        <div className={s.note}><h3>Error and disabled keep the value</h3><p>Error swaps purple for red 600 so the value still reads. Disabled greys the box (slate 100 / slate 300) but keeps the glyph, so people see what was chosen.</p></div>
      </div>
    </>
  );
}
function StateRow({ name, code, v }: { name: string; code: string; v: Val }) {
  return (
    <>
      <span className={s.stRow}>{name}<code>{code}</code></span>
      {(['default', 'hover', 'focus', 'error', 'disabled'] as const).map((st) => <span key={st}>{cell(v, st)}</span>)}
    </>
  );
}

/* ---------- 05 Motion ---------- */
function Motion() {
  const [mixed, setMixed] = useState(true);
  return (
    <>
      <div className={s.cards3}>
        <Card title="Tick draw" demo={<Checkbox label="Include explanations" />}>Click it: the box fills, then the tick draws. Click again: it only fades.</Card>
        <Card title="Mixed" demo={<Checkbox label="Select all" indeterminate={mixed} checked={!mixed} onChange={() => setMixed(!mixed)} />}>Click it: the bar fades and the tick draws. Click again: the bar grows from the middle.</Card>
        <Card title="Table row" demo={<Checkbox density="dense" label="Q12" />}>Dense rows draw the tick while the box fills, so fast work stays fast.</Card>
      </div>
      <Table
        head={['Moment', 'What moves', 'Time', 'Token']}
        rows={[
          ['Hover', 'Fill and border change colour. Nothing moves.', '140ms', <Code key="a">--gw-cbx-duration</Code>],
          ['Tick', 'The box fills, then the tick draws from left to right.', '140ms, then 200ms', <Code key="b">--gw-cbx-duration · --gw-cbx-tick-duration</Code>],
          ['Mixed', 'The box fills, then the bar grows from the middle.', '140ms, then 200ms', <Code key="c">--gw-cbx-duration · --gw-cbx-tick-duration</Code>],
          ['Tick in a dense row', 'The fill and the tick start together.', '200ms in all', <Code key="d">--gw-cbx-tick-duration</Code>],
          ['Untick', 'The tick and the fill fade together. The tick is never undrawn.', '140ms', <Code key="e">--gw-cbx-duration</Code>],
          ['Select all', 'Every row ticks at the same moment. No stagger.', '200ms in all', <Code key="f">--gw-cbx-tick-duration</Code>],
          ['Page load', 'Boxes that are already ticked or mixed show at once.', 'None', '—'],
        ]}
      />
      <div className={s.cards3}>
        <div className={s.note}><h3>Why it moves this way</h3><p>Gateway is an encouraging coach: the tick is drawn like a pen mark, so finishing something feels noticed. Nothing bounces.</p></div>
        <div className={s.note}><h3>Unticking stays quiet</h3><p>Changing your mind is not a mistake. The tick fades, with no red and no reverse drawing.</p></div>
        <div className={s.note}><h3>Reduced motion</h3><p>Fill, tick and bar appear at once. The state always changes; only the movement goes.</p></div>
      </div>
    </>
  );
}

/* ---------- 06 Groups & patterns ---------- */
function SelectAll() {
  const items = ['Number series', 'Blood relations', 'Syllogisms'];
  const [on, setOn] = useState<string[]>(['Number series']);
  const all = on.length === items.length;
  return (
    <div>
      <Checkbox label={`Select all (${items.length})`} checked={all} indeterminate={on.length > 0 && !all} onChange={(c) => setOn(c ? items : [])} />
      <CheckboxChildren>
        {items.map((i) => <Checkbox key={i} label={i} checked={on.includes(i)} onChange={(c) => setOn(c ? [...on, i] : on.filter((x) => x !== i))} />)}
      </CheckboxChildren>
    </div>
  );
}
function RowSelect() {
  const rows = ['Q12 · Next in 2, 6, 12…', 'Q13 · A is B’s mother…', 'Q14 · All cats are…'];
  const [on, setOn] = useState<string[]>([rows[1]!]);
  return (
    <div className={s.rows}>
      <div className={`${s.rowLine} ${s.rowHead}`}>
        <Checkbox density="dense" aria-label="Select all questions" checked={on.length === rows.length} indeterminate={on.length > 0 && on.length < rows.length} onChange={(c) => setOn(c ? rows : [])} />
        Question
      </div>
      {rows.map((r) => (
        <div key={r} className={s.rowLine} data-on={on.includes(r) || undefined}>
          <Checkbox density="dense" aria-label={r} checked={on.includes(r)} onChange={(c) => setOn(c ? [...on, r] : on.filter((x) => x !== r))} />
          {r}
        </div>
      ))}
    </div>
  );
}
function RequiredError() {
  const [on, setOn] = useState(false);
  return <Checkbox label="These questions are my own" checked={on} onChange={setOn} error={on ? undefined : 'Confirm to publish the assessment.'} />;
}
function Difficulty() {
  const [on, setOn] = useState<string[]>(['Easy', 'Hard']);
  return (
    <CheckboxGroup legend="Difficulty">
      {['Easy', 'Medium', 'Hard'].map((d) => (
        <Checkbox key={d} label={d} checked={on.includes(d)} onChange={(c) => setOn(c ? [...on, d] : on.filter((x) => x !== d))} />
      ))}
    </CheckboxGroup>
  );
}

/* ---------- 10 Tokens ---------- */
function Tokens() {
  const paths = pathsWhere('cbx.', 'component');
  return (
    <>
      <div className={`${s.tableWrap} ${s.tokTable}`}>
        <table className={s.table}>
          <thead><tr><th>Component token</th><th>Resolves to</th></tr></thead>
          <tbody>
            {paths.map((p) => (
              <tr key={p}>
                <td className={s.mono}>--gw-{p.replace('.', '-')}</td>
                <td className={s.mono}>{val(p)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className={s.cards3}>
        <div className={s.note}><h3>New primitive</h3><p><Code>--size-20</Code>, the box edge. Everything else reuses existing primitives.</p></div>
        <div className={s.note}><h3>New semantic tokens</h3><p><Code>--size-checkbox-box</Code> and the group legend type style <Code>--type-legend-*</Code> (13/600). Radius, borders, focus ring, text and tints are existing tokens.</p></div>
        <div className={s.note}><h3>Documented raw values</h3><p>Border width 1.8, gap 10, glyph stroke 2 and the 24px minimum hit area are not on a scale. They sit on the component with their source noted.</p></div>
      </div>
      <div className={s.cards2}>
        <div className={`${s.note} ${s.warn}`}><h3>Decision: hover purple</h3><p>The PDF gives #5323D6 for the on-state hover. No Gateway token has that value. The component uses <Code>action-hover</Code> (purple 600, #4F1BD6), the same step the other controls use. Say if the Figma value should win; it would need a new primitive.</p></div>
        <div className={`${s.note} ${s.warn}`}><h3>Decision: disabled contrast</h3><p>A white glyph on the slate 100 disabled fill is about 1.1:1, so the check is barely visible. That follows the PDF (keep the glyph) but won&apos;t read for everyone; a slate 400 glyph would.</p></div>
        <div className={`${s.note} ${s.warn}`}><h3>Decision: border widths</h3><p>The 1.8px border isn&apos;t on the size scale. Rounding it to 2px (<Code>size-2</Code>) would remove the one-off.</p></div>
        <div className={`${s.note} ${s.warn}`}><h3>Not in the PDF</h3><p>Fill and border transition (140ms, standard easing), the tick drawing (200ms), the disabled label colour (unchanged) and the legend line height (20px) are chosen, not specified.</p></div>
      </div>
      <p className={s.foot}>Three tiers: primitives (raw values) → semantic (a job) → component (<Code>--gw-cbx-*</Code>). Screens use semantic tokens, components use component tokens, and only <Code>tokens.css</Code> mentions a primitive.</p>
    </>
  );
}

export function CheckboxGuidelines() {
  return (
    <div className={s.page}>
      <header className={s.hero}>
        <p className={s.eyebrow}>Design system v1.0 · 02 Components</p>
        <h1 className={s.title}>Checkbox</h1>
        <p className={s.lead}>
          <b>Three values, five states, one size.</b> Values come from the Figma build (Inter, purple 500, the violet focus ring the Button uses) and resolve through tokens. Use a checkbox when people pick any number of options, or confirm one thing, and the choice takes effect when they save.
        </p>
      </header>

      <Section n="01" title="Anatomy" lead="One box, one glyph, one label. The whole row is the click target; the box is only what you see.">
        <Anatomy />
      </Section>

      <Section n="02" title="Values" lead="A checkbox holds one of three values. The third only exists on a parent that controls other checkboxes.">
        <Values />
      </Section>

      <Section n="03" title="States" lead="Every value ships the same five states: the 15 cells of the Figma component set. Hover only applies on devices that can hover.">
        <States />
      </Section>

      <Section n="04" title="Size & hit area" lead="One size. Change the row's padding for the context, never the box.">
        <Table
          head={['Context', 'Box', 'Row padding', 'Hit area', 'Label', 'Use for']}
          rows={[
            ['Default', '20', '2 · 0', '≥ 24 tall', '14/21 · 400', 'Forms, filter panels, dialogs'],
            ['Dense row', '20', 'table cell', 'whole cell, ≥ 40', 'none (aria-label)', 'Select column in the question list'],
            ['Touch', '20', '12 · 0', '≥ 44 tall', '14/21 · 400', 'Student app, phones, test screens'],
          ]}
        />
      </Section>

      <Section n="05" title="Motion & playground" lead="These are real checkboxes: click them, or press Tab, then Space. For every value, state and density, open the Playground story.">
        <Motion />
      </Section>

      <Section n="06" title="Groups & patterns" lead="Most checkboxes live in a group. These are the five shapes the Question Bank and student screens need. The select-all and error examples work.">
        <div className={s.cardsStack}>
          <Card title="Single + helper" demo={<Checkbox label="Include explanations" description="Shown under each answer in the PDF." />}>One yes/no that applies on Save. Helper text sits under the label, indented 30.</Card>
          <Card title="Group" demo={<Difficulty />}>A <Code>fieldset</Code> with a visible legend. Options stack 12 apart.</Card>
          <Card title="Select all" demo={<SelectAll />}>Parent shows indeterminate while some children are on. Click it to select all; click again to clear.</Card>
          <Card title="Row select" demo={<RowSelect />}>No visible label; <Code>aria-label</Code> names the row. Selected rows tint purple 50.</Card>
          <Card title="Required + error" demo={<RequiredError />}>Red box plus a message saying what to do. Clears as soon as it&apos;s checked.</Card>
        </div>
      </Section>

      <Section n="07" title="Usage guidelines" lead="Five do/don't pairs, each from a Question Bank or student screen.">
        <div className={s.pairs}>
          <Pair good={<Checkbox defaultChecked label="Show explanations to students" />} bad={<Checkbox label="Don’t hide explanations" />} goodNote="Label says what is true when checked. Positive and short." badNote="Negative labels make people undo a double negative." />
          <Pair good={<CheckboxGroup legend="Question types">{['MCQ', 'Fill in the blank', 'Coding'].map((t, i) => <Checkbox key={t} label={t} defaultChecked={i !== 1} />)}</CheckboxGroup>} bad={<CheckboxGroup legend="Assessment mode">{['Practice', 'Timed test'].map((t, i) => <Checkbox key={t} label={t} defaultChecked={i === 0} />)}</CheckboxGroup>} goodNote="Checkboxes when any number can be on." badNote="Only one mode can apply: use radios." />
          <Pair good={<Checkbox label="Shuffle question order" description="Applies when you save the assessment" />} bad={<Checkbox defaultChecked label="Proctoring on now" />} goodNote="A checkbox changes nothing until Save or Submit." badNote="An instant on/off is a Toggle, not a checkbox." />
          <Pair good={<div><Checkbox indeterminate label="Select all (92)" /><CheckboxChildren><Checkbox defaultChecked label="Q12" /><Checkbox label="Q13" /></CheckboxChildren></div>} bad={<div><Checkbox label="Select all (92)" /><CheckboxChildren><Checkbox defaultChecked label="Q12" /><Checkbox label="Q13" /></CheckboxChildren></div>} goodNote="Parent goes indeterminate while some rows are picked." badNote="An empty parent hides that some rows are already selected." />
          <Pair good={<Checkbox label="I agree to the exam rules" error="Agree to the rules to start the test." />} bad={<Checkbox label="I agree to the exam rules" error="" />} goodNote="Error says what to do, in text, linked with aria-describedby." badNote="A red box alone; colour is the only signal." />
        </div>
      </Section>

      <Section n="08" title="Placement & layout" lead="Where checkboxes sit, and how far apart.">
        <div className={s.cardsStack}>
          {[
            ['1', 'Stack vertically', 'One option per line, 12px apart. Scanning a column is faster than a row.'],
            ['2', 'Rows only for 2–3 short options', 'Horizontal groups only when every label is one or two words; 24px between options.'],
            ['3', 'Box on the left', 'Box first, then the label, in left-to-right languages. Mirror the whole row in RTL.'],
            ['4', 'Legend above, 12px', 'A group gets a visible legend (13/600) 12px above the first option. Helper text under it, error at the bottom.'],
            ['5', 'Indent children by 30', 'Children of a select-all line up with the parent’s label: 20px box + 10px gap.'],
            ['6', 'Long groups collapse', 'Over 7 options: add search or “Show 6 more”. Keep the checked ones visible at the top.'],
          ].map(([n, t, d]) => (
            <div key={n} className={s.note}><h3>{n}. {t}</h3><p>{d}</p></div>
          ))}
        </div>
      </Section>

      <Section n="09" title="Accessibility & behaviour" lead="Keyboard, screen reader, touch.">
        <Table
          head={['Topic', 'Rule']}
          rows={[
            ['Element', <>A native <Code>&lt;input type=&quot;checkbox&quot;&gt;</Code>, visually hidden, with the box drawn beside it. Never a clickable <Code>&lt;div&gt;</Code>. A custom one needs <Code>role=&quot;checkbox&quot;</Code> and <Code>aria-checked</Code>.</>],
            ['Label', <>The input sits inside a <Code>&lt;label&gt;</Code> (or links with <Code>for</Code> / <Code>id</Code>) so clicking the text toggles it.</>],
            ['Keyboard', <>Tab moves to it, Space toggles it. The focus ring shows on <Code>:focus-visible</Code> only.</>],
            ['Indeterminate', <>Set on the native input, so it is announced as mixed. Only on a parent; clicking it selects all, then clears.</>],
            ['Error', <>Message in text, linked with <Code>aria-describedby</Code>; <Code>aria-invalid</Code> is set. Colour is never the only signal.</>],
            ['Motion', <>The fill, the tick and the bar only animate under <Code>prefers-reduced-motion: no-preference</Code>. The value changes at once for screen readers, before the drawing ends.</>],
            ['Touch', <>Use the touch row padding on phones and test screens: at least 44px tall.</>],
          ]}
        />
      </Section>

      <Section n="10" title="Tokens" lead="Every value resolves component → semantic → primitive. Don’t ship raw hex.">
        <Tokens />
      </Section>
      <Section n="11" title="Spec for code" lead="Machine-readable version of this page. Engineers and code assistants read this first: where the source is, copy-paste code, and every prop."><CheckboxSpec /></Section>
    </div>
  );
}
