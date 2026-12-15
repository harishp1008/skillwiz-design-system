import { Fragment, useState, type ReactNode } from 'react';
import { Radio, RadioGroup } from '../Radio';
import s from './RadioGuidelines.module.css';
import { RadioSpec } from './RadioSpec';

/* The Radio page, written from the PDF: same sections, numbers, wording and order. */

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
  ['Ring', <>20 × 20 circle, 1.8px border. White fill in every state except disabled (slate 100). Never resized.</>],
  ['Dot', <>10 × 10, centred on both axes with flex (not a fixed offset), so it stays exact at any zoom. Same colour as the ring border: purple 500, #5323D6 on hover, red 600 on error, slate 300 disabled.</>],
  ['Label', <>Inter 400, 14/21 (<Code>body/md</Code>), slate 600. Sentence case. Slate 400 when disabled.</>],
  ['Focus ring', <>4px violet 200 ring outside the circle, box-shadow. Keyboard focus only (<Code>:focus-visible</Code>). Same ring as Button and Checkbox.</>],
  ['Hit area', <>Ring + gap + label, at least 24 × 24. The label is part of the target.</>],
];

function Anatomy() {
  return (
    <>
      <div className={`${s.anatStage} ${s.dots}`}>
        <div className={s.fig}>
          <div className={s.figRadio}>
            <div><Radio value="easy" label="Easy" defaultChecked readOnly forceState="focus" /></div>
          </div>
          <span className={s.cap} style={{ left: 220, top: 4 }}>radius 50% · 20 × 20<br />border 1.8 · dot 10</span>
          <span className={s.line} style={{ left: 220, top: 60, height: 52 }} />
          <span className={s.cnum} style={{ left: 220, top: 60 }}>1</span>
          <span className={s.line} style={{ left: 220, top: 192, height: 44 }} />
          <span className={s.cnum} style={{ left: 220, top: 236 }}>2</span>
          <span className={s.cap} style={{ left: 360, top: 24 }}>body/md 14/21</span>
          <span className={s.line} style={{ left: 360, top: 60, height: 58 }} />
          <span className={s.cnum} style={{ left: 360, top: 60 }}>3</span>
          <span className={s.cnum} style={{ left: 60, top: 152 }}>4</span>
          <span className={s.hline} style={{ left: 71, top: 152, width: 93 }} />
          <span className={`${s.cap} ${s.capLeft}`} style={{ left: 84, top: 140, background: 'var(--gw-color-bg-canvas)' }}>ring</span>
          <span className={s.brR} style={{ left: 470, top: 110, height: 84 }} />
          <span className={`${s.cap} ${s.capRed} ${s.capLeft}`} style={{ left: 486, top: 142 }}>h 21</span>
          <span className={s.brB} style={{ left: 260, top: 206, width: 40 }} />
          <span className={`${s.cap} ${s.capRed}`} style={{ left: 280, top: 218 }}>gap 10</span>
        </div>
        <p className={s.figNote}>Shown at 4× · selected + focused. Purple = parts, red = spacing.</p>
      </div>
      <ol className={s.legend}>
        {parts.map(([t, d], i) => (
          <li key={t}>
            <span className={s.pnum}>{i + 1}</span>
            <div><strong>{t}</strong><p>{d}</p></div>
          </li>
        ))}
      </ol>
    </>
  );
}

/* ---------- 02 · 03 Values & states ---------- */
type St = 'default' | 'hover' | 'focus' | 'error' | 'disabled';
const STS: St[] = ['default', 'hover', 'focus', 'error', 'disabled'];
const cell = (on: boolean, st: St) => (
  <Radio key={st} readOnly value="x" name={`g-${on}-${st}`} defaultChecked={on} label="Radio" disabled={st === 'disabled'} invalid={st === 'error'} forceState={st === 'hover' ? 'hover' : st === 'focus' ? 'focus' : undefined} />
);
function Values() {
  return (
    <>
      <div className={s.valueGrid2}>
        <div className={s.vbox}>
          <div className={s.demo}><Radio value="off" label="Radio" readOnly /></div>
          <h3>Off</h3>
          <p>Not selected. White ring, slate border.</p>
        </div>
        <div className={s.vbox}>
          <div className={s.demo}><Radio value="on" label="Radio" defaultChecked readOnly /></div>
          <h3>On</h3>
          <p>Selected. Purple 500 ring and dot. Only one per group.</p>
        </div>
      </div>
      <div className={s.stGrid}>
        <span className={s.stHead}>Value</span>
        {['Default', 'Hover', 'Focused', 'Error', 'Disabled'].map((c) => <span key={c} className={s.stHead}>{c}</span>)}
        {([['Off', 'Selected=off', false], ['On', 'Selected=on', true]] as const).map(([n, code, on]) => (
          <Fragment key={n}>
            <span className={s.stRow}>{n}<code>{code}</code></span>
            {STS.map((st) => <span key={st}>{cell(on, st)}</span>)}
          </Fragment>
        ))}
      </div>
      <div className={s.cardsStack}>
        <div className={s.note}><h3>Hover darkens the edge</h3><p>Off: border slate 500. On: ring and dot #5323D6. The fill stays white and nothing moves or grows.</p></div>
        <div className={s.note}><h3>Focus is a ring plus a purple edge</h3><p>Off: the border turns purple 500 and the 4px violet 200 ring appears. On: the ring is added. Arrow keys move focus and selection together.</p></div>
        <div className={s.note}><h3>Error and disabled keep the value</h3><p>Error swaps purple for red 600 on ring and dot. Disabled: slate 100 fill, slate 200 border, slate 300 dot, label slate 400.</p></div>
      </div>
    </>
  );
}

/* ---------- 05 · 06 Groups & patterns ---------- */
function Groups() {
  const [slot, setSlot] = useState<string | undefined>();
  return (
    <div className={s.gridCards}>
      <Card title="Vertical group" demo={<RadioGroup legend="Assessment mode" defaultValue="practice"><Radio value="practice" label="Practice" /><Radio value="timed" label="Timed test" /><Radio value="proctored" label="Proctored exam" /></RadioGroup>}>The default. A fieldset with a visible legend; options 12 apart.</Card>
      <Card title="Horizontal group" demo={<RadioGroup legend="Show answers" layout="inline" defaultValue="after"><Radio value="after" label="After submit" /><Radio value="never" label="Never" /></RadioGroup>}>Only for 2–3 one- or two-word options; 24 apart.</Card>
      <Card title="With helper" demo={<RadioGroup legend="Difficulty" defaultValue="medium"><Radio value="easy" label="Easy" /><Radio value="medium" label="Medium" description="About 2 minutes a question." /><Radio value="hard" label="Hard" /></RadioGroup>}>Helper under the option it explains, indented 30 to the label.</Card>
      <Card title="Radio card" demo={<RadioGroup legend="Test length" defaultValue="short"><div className={s.cardsCol}><Radio variant="card" value="short" label="Short · 15 questions" description="About 10 minutes" /><Radio variant="card" value="full" label="Full · 45 questions" description="About 40 minutes" /></div></RadioGroup>}>For options that need a second line. The whole card is the label; selected card tints purple 50.</Card>
      <Card title="Required + error" demo={<RadioGroup legend="Choose a slot" value={slot} onValueChange={setSlot} error={slot ? undefined : 'Choose a slot to continue.'}><Radio value="morning" label="Morning" /><Radio value="evening" label="Evening" /></RadioGroup>}>All rings go red; one message under the group says what to do.</Card>
    </div>
  );
}

/* ---------- 07 Usage ---------- */
function Usage() {
  return (
    <div className={s.pairs}>
      <Pair good={<RadioGroup legend="Assessment mode" defaultValue="practice"><Radio value="practice" label="Practice" /><Radio value="timed" label="Timed test" /></RadioGroup>} bad={<RadioGroup legend="Question types" defaultValue="mcq"><Radio value="mcq" label="MCQ" /><Radio value="coding" label="Coding" /></RadioGroup>} goodNote="Radios when exactly one option can apply." badNote="More than one can apply: use checkboxes." />
      <Pair good={<RadioGroup legend="Show answers" defaultValue="after"><Radio value="after" label="After submit" /><Radio value="never" label="Never" /></RadioGroup>} bad={<RadioGroup legend="Show answers"><Radio value="after" label="After submit" /><Radio value="never" label="Never" /></RadioGroup>} goodNote="Pre-select the safest or most common option." badNote="No default makes the student stop and guess, unless choosing is the point." />
      <Pair good={<RadioGroup legend="Difficulty" defaultValue="medium"><Radio value="easy" label="Easy" /><Radio value="medium" label="Medium" /><Radio value="hard" label="Hard" /></RadioGroup>} bad={<RadioGroup legend="Difficulty" defaultValue="medium"><Radio value="medium" label="Medium" /><Radio value="hard" label="Hard" /><Radio value="easy" label="Easy" /></RadioGroup>} goodNote="Order options logically: size, time or frequency." badNote="Random order makes people read every option." />
      <Pair good={<RadioGroup legend="Notifications" defaultValue="email"><Radio value="email" label="Email" /><Radio value="sms" label="SMS" /></RadioGroup>} bad={<Radio value="remind" label="Enable reminders" name="solo" defaultChecked readOnly />} goodNote="Two or more options, always in a group." badNote="A single radio can’t be turned off: use a checkbox or toggle." />
      <Pair good={<RadioGroup legend="Choose a slot" error="Choose a slot to continue."><Radio value="morning" label="Morning" /><Radio value="evening" label="Evening" /></RadioGroup>} bad={<RadioGroup legend="Choose a slot"><Radio value="morning" label="Morning" invalid /><Radio value="evening" label="Evening" invalid /></RadioGroup>} goodNote="Error says what to do, once, under the group." badNote="Red rings alone; colour is the only signal." />
    </div>
  );
}

/* ---------- 10 Tokens (the PDF's table, as written) ---------- */
const New = () => <span className={`${s.tag} ${s.tagNew}`}>NEW</span>;
const Sh = () => <span className={`${s.tag} ${s.tagShared}`}>SHARED</span>;
type Row = [string, ReactNode, ReactNode, ReactNode, ReactNode, string?];
const GROUPS: [string, Row[]][] = [
  ['Off', [
    ['Fill', '--rdo-bg', '--bg-surface', '--slate-0', '#FFFFFF', '#FFFFFF'],
    ['Border', '--rdo-border', '--border-default', '--slate-300', '#CBD5E1', '#CBD5E1'],
    ['Border width', '--rdo-border-width', <>--border-width-control<Sh /></>, <>--border-width-1-8<Sh /></>, '1.8px'],
  ]],
  ['On', [
    ['Border', '--rdo-border-checked', '--action-primary', '--purple-500', '#5E27F5', '#5E27F5'],
    ['Dot', '--rdo-dot', '--action-primary', '--purple-500', '#5E27F5', '#5E27F5'],
    ['Dot size', <>--rdo-dot-size<New /></>, '—', <>--size-10<Sh /></>, '10px'],
  ]],
  ['Hover', [
    ['Border · off', '--rdo-border-hover', '--border-field', '--slate-500', '#64748B', '#64748B'],
    ['Border + dot · on', '--rdo-checked-hover', <>--action-selected-hover<Sh /></>, <>--purple-550<Sh /></>, '#5323D6', '#5323D6'],
  ]],
  ['Focused', [
    ['Border', '--rdo-border-focus', '--border-brand', '--purple-500', '#5E27F5', '#5E27F5'],
    ['Ring', '--rdo-focus', '--focus-shadow-soft', '--violet-200', '0 0 0 4px #C4AEFF', '#C4AEFF'],
  ]],
  ['Error', [
    ['Border + dot', '--rdo-error', '--status-error-fill', '--red-600', '#DC2626', '#DC2626'],
    ['Message', '--rdo-error-fg', '--status-error-text', '--red-700', '#B91C1C', '#B91C1C'],
  ]],
  ['Disabled', [
    ['Fill', '--rdo-bg-disabled', '--bg-subtle', '--slate-100', '#F1F5F9', '#F1F5F9'],
    ['Border', '--rdo-border-disabled', '--border-subtle', '--slate-200', '#E2E8F0', '#E2E8F0'],
    ['Dot', '--rdo-dot-disabled', <>--bg-control-disabled-on<Sh /></>, '--slate-300', '#CBD5E1', '#CBD5E1'],
    ['Label', '--rdo-label-fg-disabled', '--text-disabled', '--slate-400', '#94A3B8', '#94A3B8'],
  ]],
  ['Size, shape, label & motion', [
    ['Ring', '--rdo-size', <>--control-check-size<Sh /></>, '--size-20', '20px'],
    ['Radius', '--rdo-radius', '--radius-full', '--radius-full', '50%'],
    ['Gap', '--rdo-gap', <>--control-check-gap<Sh /></>, '--space-2-5', '10px'],
    ['Hit area', '--rdo-hit-min', <>--control-hit-min<Sh /></>, '--size-24', '24px'],
    ['Label type', '--rdo-label-font-*', '—', '--font-size-14 · --line-height-21 · --font-weight-regular', '400 · 14 / 21'],
    ['Legend type', <>--rdo-legend-font-*<New /></>, '—', '--font-size-13 · --line-height-20 · --font-weight-medium', '500 · 13 / 18'],
    ['Label colour', '--rdo-label-fg', '--text-secondary', '--slate-600', '#475569', '#475569'],
    ['Motion', '--rdo-duration / -easing', '--motion-duration-fast · --motion-easing-standard', '--duration-140 · --easing-standard', '140ms'],
  ]],
];
function Tokens() {
  return (
    <>
      <div className={`${s.tableWrap} ${s.tokTable}`}>
        <table className={s.table}>
          <thead><tr><th>Property</th><th>Component token</th><th>Semantic token</th><th>Primitive</th><th>Value</th></tr></thead>
          <tbody>
            {GROUPS.map(([g, rows]) => (
              <Fragment key={g}>
                <tr className={s.groupRow}><td colSpan={5}>{g}</td></tr>
                {rows.map(([prop, comp, sem, prim, value, sw]) => (
                  <tr key={g + prop}>
                    <td>{prop}</td>
                    <td className={s.mono}>{comp}</td>
                    <td className={s.mono}>{sem}</td>
                    <td className={s.mono}>{prim}</td>
                    <td className={s.mono}>{sw ? <span className={s.sw} style={{ background: sw }} /> : null}{value}</td>
                  </tr>
                ))}
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
      <div className={s.cards3}>
        <div className={s.note}><h3>Fixed: two purples on one control</h3><p>The CSS gives the selected ring #5B47FF (violet 500) and the dot #5E27F5 (purple 500). They are near-identical but different tokens. Both now use <Code>--action-primary</Code> (purple 500), matching Checkbox and focus.</p></div>
        <div className={s.note}><h3>Same as Checkbox: off border too light</h3><p>Slate 300 on white is 1.48:1; WCAG 1.4.11 needs 3:1. Suggest <Code>--border-field</Code> (slate 500). And #5323D6 hover isn’t on the ramp: use purple 600 #4F1BD6 or add <Code>--purple-550</Code>.</p></div>
        <div className={s.note}><h3>Added beyond the CSS</h3><p>Disabled label slate 400 (CSS keeps slate 600, so it reads as active). Disabled border slate 200 differs from Checkbox’s slate 300; one value for both. Group legend, helper, error message and radio card are new and need Figma components.</p></div>
      </div>
      <p className={s.foot}>Reused from Button and Checkbox: the focus ring <Code>--focus-shadow-soft</Code>, 140ms standard ease, body/md label. Typography follows the three-weight rule: label regular, legend and card title medium. Story IDs when built: <Code>gateway-components-radio--guidelines</Code>, <Code>--playground</Code>.</p>
    </>
  );
}

export function RadioGuidelines() {
  return (
    <div className={s.page}>
      <header className={s.hero}>
        <p className={s.eyebrow}>Design system v1.1 · 02 Components · Gateway</p>
        <h1 className={s.title}>Radio</h1>
        <p className={s.lead}>
          <b>Two values, five states, one size.</b> A radio picks exactly one option from a short visible list. Anatomy, states, groups, usage, accessibility and tokens on one page. Figma CSS · 7 Dec 2026 · Proposed.
        </p>
      </header>

      <Section n="01" title="Anatomy" lead="One ring, one dot, one label. The whole row is the click target."><Anatomy /></Section>
      <Section n="02 · 03" title="Values & states" lead="Two values, each with the same five states: the 10 cells of the Figma component set. There is no indeterminate radio. Hover only applies on devices that can hover."><Values /></Section>

      <Section n="04" title="Size & hit area" lead="One size. Change the row’s padding for the context, never the ring.">
        <Table
          head={['Context', 'Ring', 'Row padding', 'Hit area', 'Label', 'Use for']}
          rows={[
            ['Default', '20', '2 · 0', '≥ 24 tall', '14/21 · 400', 'Forms, filters, dialogs'],
            ['Card', '20', '12 · 14', 'whole card', '14/20 · 500 + 12/18', 'Options with a second line'],
            ['Touch', '20', '12 · 0', '≥ 44 tall', '14/21 · 400', 'Student app, phones, test screens'],
          ]}
        />
      </Section>

      <Section n="05 · 06" title="Groups & patterns" lead="A radio never stands alone. Not in the Figma set yet: the group, helper, card and error patterns below."><Groups /></Section>
      <Section n="07" title="Usage guidelines" lead="Five do/don’t pairs from assessment and settings screens."><Usage /></Section>

      <Section n="08" title="Placement & layout" lead="Where radios sit and how far apart.">
        <div className={s.gridCards}>
          {[
            ['1', 'Stack vertically', 'One option per line, 12px apart.'],
            ['2', 'Rows only for 2–3 short options', 'Horizontal when every label is one or two words; 24px between options.'],
            ['3', 'Ring on the left', 'Ring first, then label. Mirror the whole row in RTL.'],
            ['4', 'Legend above, 12px', 'Legend 13/18 medium, 12px above the first option. Helper under it, error at the bottom.'],
            ['5', '2 to 7 options', 'One option: use a checkbox. More than 7: use a select or a searchable list.'],
            ['6', 'Radio cards in a column', 'Card variant fills the column width; gap 12. Never mix cards and plain radios in one group.'],
          ].map(([n, t, d]) => (
            <div key={n} className={s.note}><h3>{n}. {t}</h3><p>{d}</p></div>
          ))}
        </div>
      </Section>

      <Section n="09" title="Accessibility & behaviour" lead="Keyboard, screen reader, touch.">
        <Table
          head={['Topic', 'Rule']}
          rows={[
            ['Element', <>Native <Code>&lt;input type=&quot;radio&quot;&gt;</Code> sharing one <Code>name</Code>, visually hidden, ring drawn beside it. Custom: <Code>role=&quot;radiogroup&quot;</Code> + <Code>role=&quot;radio&quot;</Code> + <Code>aria-checked</Code>.</>],
            ['Group', <><Code>&lt;fieldset&gt;</Code> + <Code>&lt;legend&gt;</Code> so the question is read with each option.</>],
            ['Keyboard', 'Tab enters the group on the selected option (or the first). Arrow keys move and select. Tab again leaves the group. Space selects the focused option.'],
            ['Label', <>Wrap the input in <Code>&lt;label&gt;</Code> so clicking the text selects it.</>],
            ['Error', <><Code>aria-invalid=&quot;true&quot;</Code> on the group and <Code>aria-describedby</Code> to the one message. Focus the group on submit.</>],
            ['Disabled', <>Native <Code>disabled</Code>; give the reason in helper text. A disabled option is skipped by the arrow keys.</>],
            ['Target size', '≥ 24 × 24 (WCAG 2.5.8), ≥ 44 on touch. The label is part of the target.'],
            ['Contrast', <>Ring and dot purple 500 on white 6.81:1, #5323D6 8.14:1, red 600 4.83:1. Off border slate 300 <b>1.48:1, fails 3:1</b>. Hover slate 500 4.76:1.</>],
            ['Focus', <>Ring on <Code>:focus-visible</Code> only. The purple 500 edge carries the 3:1 change; violet 200 alone is too light.</>],
            ['Motion', 'Border and dot colour fade over 140ms standard ease. The dot scales in from 0 only without reduced motion.'],
          ]}
        />
      </Section>

      <Section n="10" title="Tokens" lead="Component → semantic → primitive. NEW: added for the Radio. SHARED: proposed with the Checkbox; one decision covers both."><Tokens /></Section>
      <Section n="11" title="Spec for code" lead="Machine-readable version of this page. Engineers and code assistants read this first: where the source is, copy-paste code, and every prop."><RadioSpec /></Section>
    </div>
  );
}
