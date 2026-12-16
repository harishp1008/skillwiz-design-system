import { Fragment, type ReactNode } from 'react';
import { NumberField } from '../NumberField';
import { TextField } from '../../TextField';
import s from './NumberFieldGuidelines.module.css';
import { NumberFieldSpec } from './NumberFieldSpec';

/* The Number field page, written from the PDF: same sections, numbers, wording and order. */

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

/* ---------- 01 Anatomy ---------- */
const parts: { title: string; body: string }[] = [
  { title: 'Label', body: '13/16 medium, above the field.' },
  { title: 'Decrease / increase', body: 'Full-height 42 buttons with a slate 200 divider. Greyed at the minimum or maximum.' },
  { title: 'Value', body: '14/20, tabular figures, centred in a stepper. Typing is always allowed; the buttons are a shortcut.' },
  { title: 'Helper', body: '12/16 slate 600: the range and step, e.g. “0 to 100 · steps of 1”.' },
  { title: 'Unit', body: 'Suffix in slate 600 (min, %, sec, MB). Part of the field, not the value.' },
];
type Pin = { n: number; side: 'l' | 't'; y: number; x?: number; dotY?: number; label: string };
/* The fields are 720 wide at 1.6x, centred. x is how far in from the left edge the dot sits. */
const pins: Pin[] = [
  { n: 1, side: 'l', y: 82, label: '13/16 · 500' },
  { n: 3, side: 'l', y: 139, label: '14/20 · tabular' },
  { n: 4, side: 'l', y: 196, label: '12/16 · range' },
  { n: 2, side: 't', y: 50, x: 253, dotY: 106, label: '42 · slate 200 divider' },
  { n: 5, side: 't', y: 50, x: 635, dotY: 128, label: 'slate 600' },
];
function AnatomyFigure() {
  return (
    <div className={`${s.anatomy} ${s.dots}`}>
      <div className={s.aField}>
        <div className={s.zoom}>
          <div className={s.stepW}><NumberField label="Marks" defaultValue={2} min={0} max={100} helper="0 to 100 · steps of 1" forceState="focus" /></div>
          <div className={s.unitW}><NumberField variant="unit" label="Duration" unit="min" defaultValue={25} /></div>
        </div>
      </div>
      {pins.map((p) => (
        <Fragment key={p.n}>
          {p.side === 'l' ? (
            <>
              <i className={s.aLeader} style={{ left: 82, top: p.y, right: 'calc(50% + 374px)' }} />
              <i className={s.aDot} style={{ left: 'calc(50% - 377px)', top: p.y - 3 }} />
              <span className={s.aPin} style={{ left: 58, top: p.y - 12 }}>{p.n}</span>
              <span className={s.aLabel} style={{ left: 91, top: p.y - 20 }}>{p.label}</span>
            </>
          ) : (
            <>
              <i className={s.aLeaderV} style={{ left: `calc(50% - 360px + ${p.x}px)`, top: p.y + 12, height: (p.dotY ?? 0) - p.y - 12 }} />
              <i className={s.aDot} style={{ left: `calc(50% - 360px + ${p.x}px - 3px)`, top: (p.dotY ?? 0) - 3 }} />
              <span className={s.aPin} style={{ left: `calc(50% - 360px + ${p.x}px - 12px)`, top: p.y - 12 }}>{p.n}</span>
              <span className={s.aLabel} style={p.n === 5 ? { right: `calc(50% - 360px - ${p.x}px + 720px + 22px)`, top: p.y - 20 } : { left: `calc(50% - 360px + ${p.x}px + 22px)`, top: p.y - 20 }}>{p.label}</span>
            </>
          )}
        </Fragment>
      ))}
      <p className={s.aCaption}>Shown at 1.6× · stepper, focused, and a unit field beside it. Purple = parts.</p>
    </div>
  );
}

/* ---------- 02 Variants ---------- */
const variants: { name: string; node: ReactNode; note: string }[] = [
  { name: 'Stepper', node: <NumberField label="Marks" defaultValue={2} min={0} max={100} />, note: 'Small whole numbers changed by ones: marks, attempts, sections.' },
  { name: 'Unit', node: <NumberField variant="unit" label="Pass mark" unit="%" defaultValue={40} />, note: 'Values with a unit: duration, percent, time and memory limits.' },
  { name: 'Prefix', node: <NumberField variant="prefix" label="Marks" prefix="Neg." defaultValue={0.25} min={0} step={0.25} />, note: 'Paired fields where a short label sits inside: Marks and Neg. on option rows.' },
  {
    name: 'Marks chip',
    node: (
      <div className={s.chipPair}>
        <NumberField variant="chip" label="Marks" unit="mark" defaultValue={1} />
        <NumberField variant="chip" label="Marks" unit="mark" defaultValue={1} forceState="edit" />
      </div>
    ),
    note: 'Read mode on dense rows; click to edit inline (Q06 option A). Enter saves, Esc cancels.',
  },
];

/* ---------- 03 Sizes ---------- */
const sizes: { size: 'sm' | 'md' | 'lg'; name: string; spec: string; use: string }[] = [
  { size: 'sm', name: 'S · 36', spec: '13/16 · step buttons 34', use: 'Option rows, test-case rows, table cells' },
  { size: 'md', name: 'M · 44', spec: '14/20 · step buttons 42', use: 'Settings, dialogs, the scoring section' },
  { size: 'lg', name: 'L · 52', spec: '16/24 · step buttons 50', use: 'Every number field on screens under 768px, so iPhones don’t zoom; touch-first forms' },
];

/* ---------- 04 States ---------- */
const states: { name: string; node: ReactNode; note: string }[] = [
  { name: 'Default', node: <NumberField label="Marks" defaultValue={2} min={0} max={100} helper="0 to 100" />, note: 'Slate 500 border.' },
  { name: 'Focused', node: <NumberField label="Marks" defaultValue={2} min={0} max={100} forceState="focus" />, note: 'Purple border and ring; ↑ ↓ step by one, Shift + ↑ ↓ by ten.' },
  { name: 'At minimum', node: <NumberField label="Attempts" defaultValue={1} min={1} max={5} helper="1 to 5" />, note: '− greyed and skipped by the keyboard. + still works.' },
  { name: 'At maximum', node: <NumberField label="Attempts" defaultValue={5} min={1} max={5} helper="1 to 5" />, note: '+ greyed. Typing a bigger number shows the error.' },
  { name: 'Error', node: <NumberField label="Marks" defaultValue={120} min={0} max={100} error="Use 0 to 100" />, note: 'Out of range or not a number. Kept as typed so the trainer sees what to fix.' },
  { name: 'Disabled', node: <NumberField label="Marks" defaultValue={2} disabled helper="Set by the assessment" />, note: 'Slate 100 fill, buttons greyed. Helper says why.' },
  { name: 'Read-only', node: <NumberField label="Marks" defaultValue={2} unit="marks" readOnly helper="From the question" />, note: 'No buttons, value stays copyable.' },
  { name: 'Empty', node: <NumberField variant="unit" label="Time limit" optional unit="sec" defaultValue={null} helper="Leave empty for no limit" />, note: 'Optional fields may stay empty; required ones show an error on save.' },
];

/* ---------- 05 Behaviour ---------- */
const rules: [string, string][] = [
  ['Typing', 'Digits, one decimal point and a leading minus where negatives are allowed. Other keys do nothing; pasted text keeps only the number.'],
  ['Steps', 'Buttons and arrow keys move by the step (1 for marks, 0.25 for negative marks, 5 for minutes). Typed values may be off-step only when the step is a convenience.'],
  ['Out of range', 'Shown as an error on blur, kept as typed. Never silently clamped: a trainer who types 120 should know it wasn’t saved.'],
  ['Negative marks', 'Entered as a positive number with the Neg. prefix; stored as negative. Avoids double minus signs.'],
  ['Empty', 'Means “not set”, not zero. Zero must be typed.'],
  ['Formatting', 'Tabular figures; no thousands separators under 10,000; decimals only as many as the step needs.'],
];

/* ---------- 08 Accessibility ---------- */
const a11y: [string, ReactNode][] = [
  ['Element', <><Code>&lt;input type=&quot;text&quot; inputmode=&quot;decimal&quot;&gt;</Code> with <Code>role=&quot;spinbutton&quot;</Code>, <Code>aria-valuemin</Code>, <Code>aria-valuemax</Code>, <Code>aria-valuenow</Code>. Not <Code>type=&quot;number&quot;</Code>: it scrolls values on wheel and drops invalid input silently.</>],
  ['Buttons', <>Decrease and Increase are buttons with names, <Code>tabindex=&quot;-1&quot;</Code>: the keyboard uses ↑ ↓ on the field. At a limit they get <Code>aria-disabled</Code>.</>],
  ['Units', 'The unit is part of the accessible name (“Duration, minutes”), so it is read, not just seen.'],
  ['Contrast', 'Border slate 500 4.76:1; step icons slate 600 7.2:1; greyed slate 300 is decoration, the limit is also stated in the helper.'],
  ['Target size', 'Step buttons are 42 × 42 in M; 34 × 34 in S rows that are 44 tall.'],
];

/* ---------- 10 Tokens ---------- */
const tokenGroups: { group: string; rows: ReactNode[][] }[] = [
  { group: 'Field', rows: [
    ['Height S / M', '--field-h-sm · -md', '--size-control-*', '--size-36 · 44', '36 · 44'],
    ['Border · focus · error', '--field-border · -focus · -error', '--color-border-strong · -brand · -danger', '--slate-500 · purple-500 · red-600', '#64748B'],
  ] },
  { group: 'Stepper', rows: [
    ['Step button', <>--number-step-w <New /></>, '—', '42 · 34', '42 · 34'],
    ['Step divider', '--number-step-divider', '--color-border-subtle', '--slate-200', '#E2E8F0'],
    ['Step icon / at limit', '--number-step-fg · -fg-off', '--color-text-secondary · --color-text-disabled', '--slate-600 · 300', '#475569'],
  ] },
  { group: 'Affixes', rows: [
    ['Prefix cell', '--field-affix-bg · -fg', '--color-bg-subtle · --color-text-secondary', '--slate-100 · 600', '#F1F5F9'],
  ] },
  { group: 'Marks chip', rows: [
    ['Chip', <>--marks-chip-bg · -fg · -h <New /></>, '--color-bg-brand-wash · --color-text-on-brand-wash', '--violet-50 · 800 · 32', '#F5F1FF'],
  ] },
];

export function NumberFieldGuidelines() {
  return (
    <div className={s.page}>
      <header className={s.hero}>
        <p className={s.eyebrow}>Design system v1.1 · 02 Components · Gateway</p>
        <h1 className={s.title}>Number field</h1>
        <div className={s.heroRow}>
          <p className={s.lead}>A field that only takes numbers: marks, negative marks, duration, pass mark, limits. Three variants (stepper, unit, prefix) plus a compact marks chip, three sizes, eight states. Values outside the range are flagged, never changed behind the trainer’s back.</p>
          <p className={s.meta}>From QB boards Q04, Q05, Q06, Q12 · 16 Dec 2026 · Proposed</p>
        </div>
      </header>

      <Section n="01" title="Anatomy" lead="Built on Text field (41): same label, border, radius 12 and focus ring. The value is right where the eye expects it: centred in a stepper, left in the others.">
        <AnatomyFigure />
        <ol className={s.legend3}>
          {parts.map((p, i) => <li key={p.title}><span className={s.pnumLight}>{i + 1}</span><div><h3>{p.title}</h3><p>{p.body}</p></div></li>)}
        </ol>
      </Section>

      <Section n="02" title="Variants" lead="Pick by how often the value changes and how big the jumps are.">
        <div className={s.cards4}>
          {variants.map((v) => (
            <div key={v.name} className={s.sizeCard}>
              <Stage cls={s.variantStage}>{v.node}</Stage>
              <h3>{v.name}</h3>
              <p>{v.note}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section n="03" title="Sizes" lead="Three heights, as in Text field.">
        <div className={`${s.tableWrap} ${s.plain}`}>
          <table className={`${s.table} ${s.sizeTable}`}>
            <thead><tr>{['Size', 'Preview', 'Spec', 'Use'].map((h) => <th key={h}>{h}</th>)}</tr></thead>
            <tbody>
              {sizes.map((z) => (
                <tr key={z.name}>
                  <td className={s.strong}>{z.name}</td>
                  <td><div className={s.prevRow}><NumberField size={z.size} label="Marks" defaultValue={2} /><NumberField size={z.size} variant="unit" label="Duration" unit="min" defaultValue={25} /></div></td>
                  <td>{z.spec}</td>
                  <td>{z.use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section n="04" title="States" lead="Eight states.">
        <div className={s.cards4}>
          {states.map((z) => (
            <div key={z.name} className={s.sizeCard}>
              <Stage cls={s.stateStage}>{z.node}</Stage>
              <h3>{z.name}</h3>
              <p>{z.note}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section n="05" title="Behaviour" lead="Numbers have rules text fields don’t.">
        <div className={`${s.tableWrap} ${s.plain}`}>
          <table className={s.table}>
            <thead><tr><th>Rule</th><th>Detail</th></tr></thead>
            <tbody>{rules.map(([r, d]) => <tr key={r}><td className={s.strong}>{r}</td><td>{d}</td></tr>)}</tbody>
          </table>
        </div>
      </Section>

      <Section n="06" title="In context" lead="Three places on the Question Bank boards.">
        <div className={s.cards3}>
          <div className={s.sizeCard}>
            <Stage cls={s.ctxS}>
              <div className={s.panel}>
                <h4>Scoring</h4>
                <NumberField label="Marks" defaultValue={2} min={0} max={100} />
                <NumberField variant="prefix" label="Negative marks" prefix="Neg." defaultValue={0.25} min={0} step={0.25} helper="Wrong answers lose 0.25." />
              </div>
            </Stage>
            <h3>Scoring · Q04</h3>
            <p>Marks as a stepper, negative marks with the Neg. prefix.</p>
          </div>
          <div className={s.sizeCard}>
            <Stage cls={s.ctxS}>
              <div className={s.panel}>
                <h4>Settings</h4>
                <div className={s.panelRow}>
                  <NumberField variant="unit" label="Duration" unit="min" defaultValue={25} />
                  <NumberField variant="unit" label="Pass mark" unit="%" defaultValue={40} />
                </div>
                <NumberField size="sm" label="Attempts" defaultValue={2} min={1} max={5} />
              </div>
            </Stage>
            <h3>Assessment settings · Q12</h3>
            <p>Unit fields side by side; attempts as a stepper.</p>
          </div>
          <div className={s.sizeCard}>
            <Stage cls={s.ctxS}>
              <div className={s.optRows}>
                <div className={s.optRow}><span className="n">Option A</span><b>46</b><NumberField variant="chip" label="Marks for option A" unit="mark" defaultValue={1} /></div>
                <div className={s.optRow}><span className="n">Option B</span><b>48</b><NumberField variant="chip" label="Marks for option B" unit="mark" defaultValue={1} forceState="edit" /></div>
                <div className={s.optRow}><span className="n">Option C</span><b>50</b><NumberField variant="chip" label="Marks for option C" unit="mark" defaultValue={0} /></div>
              </div>
            </Stage>
            <h3>Partial marks per option · Q06 A</h3>
            <p>Chips on dense rows; one in edit mode.</p>
          </div>
        </div>
      </Section>

      <Section n="07" title="Usage guidelines" lead="Two do/don’t pairs.">
        <div className={s.usageGrid2}>
          <Usage ok note="Unit as a suffix, number as the value."><div className={s.uField}><NumberField variant="unit" label="Duration" unit="min" defaultValue={25} /></div></Usage>
          <Usage ok={false} note="A text field with the unit typed in; it can’t be checked or stepped."><div className={s.uField}><TextField label="Duration" defaultValue="25 minutes" /></div></Usage>
          <Usage ok note="Show the error and keep what was typed."><div className={s.uField}><NumberField label="Marks" defaultValue={120} min={0} max={100} error="Use 0 to 100" /></div></Usage>
          <Usage ok={false} note="Quietly change 120 to 100."><div className={s.uField}><NumberField label="Marks" defaultValue={100} min={0} max={100} helper="Changed from 120" /></div></Usage>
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
          <Note title="Four ways to show marks">Q06 compares a stepper, a prefix field, a chip and a plain field. This spec keeps the stepper for settings and the chip for dense rows; option A on Q06.</Note>
          <Note title="Steppers 32 tall, radius 8">QB steppers use 32 tall buttons inside an 8 radius box. Gateway: 36 / 44 tall, radius 12, as Text field.</Note>
          <Note title="Prefix cell weight 600">Uses 500.</Note>
          <Note title="type=number in build">If the current build uses type=number, wheel scrolling can change marks by accident. Switch to inputmode=decimal.</Note>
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
        <p className={s.foot}>Story IDs when built: <Code>gateway-components-number-field--guidelines</Code>, <Code>--playground</Code>. Props: <Code>variant</Code> (stepper · unit · prefix · chip), <Code>size</Code>, <Code>min</Code>, <Code>max</Code>, <Code>step</Code>, <Code>unit</Code>, <Code>prefix</Code>, <Code>allowEmpty</Code>, <Code>disabled</Code>, <Code>readOnly</Code>. Inventory row A-P23.</p>
      </Section>
      <Section n="11" title="Spec for code" lead="Machine-readable version of this page. Engineers and code assistants read this first: where the source is, copy-paste code, and every prop."><NumberFieldSpec /></Section>
    </div>
  );
}
