import { useState, type ReactNode } from 'react';
import { pathsWhere, val } from '../../../foundations/foundations';
import { tokenMeta, type TokenPath } from '../../../tokens/tokens.generated';
import { Checkbox } from '../../Checkbox';
import { Radio, RadioGroup } from '../Radio';
import s from './RadioGuidelines.module.css';

/* The Radio page, laid out like the PDF: numbered sections with the PDF's own numbers. Section 10 (tokens) is generated from the token files. */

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

const Cell = ({ title, children, demo }: { title: string; children: ReactNode; demo: ReactNode }) => (
  <div className={s.grpCell}>
    <div className={s.grpStage}>{demo}</div>
    <h3>{title}</h3>
    <p>{children}</p>
  </div>
);

const noop = () => undefined;

/* ---------- 01 Anatomy ---------- */
const parts: [string, ReactNode][] = [
  ['Ring', <>20 × 20 circle, 1.8px border. White fill in every state except disabled (slate 100). Never resized.</>],
  ['Dot', <>10 × 10, centred on both axes with flex (not a fixed offset), so it stays exact at any zoom. Same colour as the ring border: purple 500, hover darker, red 600 on error, slate 300 disabled.</>],
  ['Label', <>Inter 400, 14/21 (<Code>body/md</Code>), slate 600. Sentence case. Slate 400 when disabled.</>],
  ['Focus ring', <>4px violet 200 ring outside the circle, box-shadow. Keyboard focus only (<Code>:focus-visible</Code>). Same ring as Button and Checkbox.</>],
  ['Hit area', <>Ring + gap + label, at least 24 × 24. The label is part of the target.</>],
];

function Anatomy() {
  return (
    <>
      <div className={s.anatStage}>
        <div className={s.zoom4}>
          <Radio value="easy" label="Easy" defaultChecked readOnly forceState="focus" />
        </div>
        <div className={s.measures}>
          <span>radius 50% · 20 × 20</span>
          <span>border 1.8 · dot 10</span>
          <span>body/md 14/21</span>
          <span>gap 10</span>
          <span>ring 4</span>
          <span>h 21</span>
        </div>
        <p className={s.figNote}>Shown at 4× · selected + focused. Purple = parts, red = spacing.</p>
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
    </>
  );
}

/* ---------- 02 · 03 Values & states ---------- */
function Values() {
  return (
    <div className={s.valueGrid2}>
      <div className={s.vbox}>
        <div className={s.demo}><Radio value="off" label="Radio" readOnly /></div>
        <h3>Off</h3>
        <p>Not selected. White ring, slate border.</p>
        <span className={s.badge}>Selected=off</span>
      </div>
      <div className={s.vbox}>
        <div className={s.demo}><Radio value="on" label="Radio" defaultChecked readOnly /></div>
        <h3>On</h3>
        <p>Selected. Purple 500 ring and dot. Only one per group.</p>
        <span className={s.badge}>Selected=on</span>
      </div>
    </div>
  );
}

const COLS = ['Default', 'Hover', 'Focused', 'Error', 'Disabled'] as const;
type St = 'default' | 'hover' | 'focus' | 'error' | 'disabled';
const STS: St[] = ['default', 'hover', 'focus', 'error', 'disabled'];
function cell(on: boolean, st: St) {
  return <Radio key={st} readOnly value="x" name={`g-${on}-${st}`} defaultChecked={on} label="Radio" disabled={st === 'disabled'} invalid={st === 'error'} forceState={st === 'hover' ? 'hover' : st === 'focus' ? 'focus' : undefined} />;
}
function States() {
  return (
    <>
      <div className={s.stGrid}>
        <span className={s.stHead}>Value</span>
        {COLS.map((c) => <span key={c} className={s.stHead}>{c}</span>)}
        {([['Off', 'Selected=off', false], ['On', 'Selected=on', true]] as const).map(([n, code, on]) => (
          <div key={n} style={{ display: 'contents' }}>
            <span className={s.stRow}>{n}<code>{code}</code></span>
            {STS.map((st) => <span key={st}>{cell(on, st)}</span>)}
          </div>
        ))}
      </div>
      <div className={s.cardsStack}>
        <div className={s.note}><h3>Hover darkens the edge</h3><p>Off: border slate 500. On: ring and dot go one step darker (see Decisions needed). The fill stays white and nothing moves or grows.</p></div>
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
    <div className={s.grpGrid}>
      <Cell title="Vertical group" demo={
        <RadioGroup legend="Assessment mode" defaultValue="practice">
          <Radio value="practice" label="Practice" />
          <Radio value="timed" label="Timed test" />
          <Radio value="proctored" label="Proctored exam" />
        </RadioGroup>
      }>The default. A fieldset with a visible legend; options 12 apart.</Cell>
      <Cell title="Horizontal group" demo={
        <RadioGroup legend="Show answers" layout="inline" defaultValue="after">
          <Radio value="after" label="After submit" />
          <Radio value="never" label="Never" />
        </RadioGroup>
      }>Only for 2–3 one- or two-word options; 24 apart.</Cell>
      <Cell title="With helper" demo={
        <RadioGroup legend="Difficulty" defaultValue="medium">
          <Radio value="easy" label="Easy" />
          <Radio value="medium" label="Medium" description="About 2 minutes a question." />
          <Radio value="hard" label="Hard" />
        </RadioGroup>
      }>Helper under the option it explains, indented 30 to the label.</Cell>
      <Cell title="Radio card" demo={
        <RadioGroup legend="Test length" defaultValue="short">
          <div className={s.cardsCol}>
            <Radio variant="card" value="short" label="Short · 15 questions" description="About 10 minutes" />
            <Radio variant="card" value="full" label="Full · 45 questions" description="About 40 minutes" />
          </div>
        </RadioGroup>
      }>For options that need a second line. The whole card is the label; the selected card tints purple 50.</Cell>
      <Cell title="Required + error" demo={
        <RadioGroup legend="Choose a slot" value={slot} onValueChange={setSlot} error={slot ? undefined : 'Choose a slot to continue.'}>
          <Radio value="morning" label="Morning" />
          <Radio value="evening" label="Evening" />
        </RadioGroup>
      }>All rings go red; one message under the group says what to do. Pick one to clear it.</Cell>
    </div>
  );
}

/* ---------- 10 Tokens ---------- */
/** component → semantic → primitive, one hop at a time. */
function chain(p: TokenPath): { sem: string; prim: string; value: string } {
  const first = tokenMeta[p].references?.[0] as TokenPath | undefined;
  if (!first) return { sem: '—', prim: '—', value: val(p) };
  if (tokenMeta[first].layer === 'primitive') return { sem: '—', prim: first.replace(/\./g, '-'), value: val(p) };
  const second = tokenMeta[first].references?.[0] as TokenPath | undefined;
  return { sem: first.replace(/\./g, '-'), prim: second ? second.replace(/\./g, '-') : '—', value: val(p) };
}
const NEW_SEM = new Set(['size.radio.dot', 'color.bg.control-disabled-on']);
function Tokens() {
  const paths = pathsWhere('rdo.', 'component');
  return (
    <>
      <div className={`${s.tableWrap} ${s.tokTable} ${s.tok4}`}>
        <table className={s.table}>
          <thead><tr><th>Component token</th><th>Semantic token</th><th>Primitive</th><th>Value</th></tr></thead>
          <tbody>
            {paths.map((p) => {
              const c = chain(p);
              return (
                <tr key={p}>
                  <td className={s.mono}>--gw-{p.replace(/\./g, '-')}</td>
                  <td className={s.mono}>{c.sem === '—' ? '—' : <>--{c.sem}{NEW_SEM.has(c.sem.replace(/-/g, '.')) || c.sem === 'size-radio-dot' || c.sem === 'color-bg-control-disabled-on' ? <span className={s.tag}>NEW</span> : null}</>}</td>
                  <td className={s.mono}>{c.prim === '—' ? '—' : `--${c.prim}`}{c.prim === 'size-10' ? <span className={s.tag}>NEW</span> : null}</td>
                  <td className={s.mono}>{c.value}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className={s.cards3}>
        <div className={s.note}><h3>New primitive</h3><p><Code>--size-10</Code>, the dot. Every other primitive already existed.</p></div>
        <div className={s.note}><h3>New semantic tokens</h3><p><Code>--size-radio-dot</Code> and <Code>--color-bg-control-disabled-on</Code> (the disabled dot, slate 300). The ring reuses <Code>--size-checkbox-box</Code>; legend type reuses <Code>--type-legend-*</Code>.</p></div>
        <div className={s.note}><h3>Documented raw values</h3><p>Border width 1.8, gap 10, the 24px minimum hit area, card side padding 14 and the card title and second-line heights (20, 18) are not on a scale. They sit on the component with their source noted.</p></div>
      </div>
      <div className={s.cards2}>
        <div className={`${s.note} ${s.warn}`}><h3>Decision: hover purple</h3><p>The PDF gives #5323D6 (<Code>purple-550</Code>), which is not on the Gateway ramp. The component uses <Code>action-hover</Code> (purple 600, #4F1BD6), as the Checkbox does. Say if the Figma value should win; it would need a new primitive for both controls.</p></div>
        <div className={`${s.note} ${s.warn}`}><h3>Decision: off border contrast</h3><p>Slate 300 on white is 1.48:1; WCAG 1.4.11 needs 3:1. The PDF table keeps <Code>border-default</Code> (slate 300) and suggests <Code>border-field</Code> (slate 500). The component follows the table so it matches the Checkbox.</p></div>
        <div className={`${s.note} ${s.warn}`}><h3>Decision: disabled border</h3><p>The PDF gives slate 200 (<Code>border-subtle</Code>) for a disabled radio, but the Checkbox uses slate 300. The Radio follows its PDF; the Checkbox is unchanged. One value for both would settle it.</p></div>
        <div className={`${s.note} ${s.warn}`}><h3>Decision: legend line height</h3><p>The PDF text says 13/18 but its token row says <Code>line-height-20</Code>. The existing legend style (13/20) is used.</p></div>
        <div className={`${s.note} ${s.warn}`}><h3>Not in the PDF</h3><p>Radio card border, corner radius and resting colours are chosen, not specified: border-subtle, the list-row radius and a 1px border. The ring and gap use the Checkbox values.</p></div>
        <div className={`${s.note} ${s.warn}`}><h3>Not built</h3><p>The custom <Code>role=&quot;radio&quot;</Code> variant (the component is native), focusing the group on submit, and the Figma components for the group, helper, card and error patterns.</p></div>
      </div>
      <p className={s.foot}>Three tiers: primitives (raw values) → semantic (a job) → component (<Code>--gw-rdo-*</Code>). Screens use semantic tokens, components use component tokens, and only <Code>tokens.css</Code> mentions a primitive.</p>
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
          <b>Two values, five states, one size.</b> A radio picks exactly one option from a short visible list. Anatomy, states, groups, usage, accessibility and tokens on one page.
        </p>
      </header>

      <Section n="01" title="Anatomy" lead="One ring, one dot, one label. The whole row is the click target."><Anatomy /></Section>
      <Section n="02 · 03" title="Values & states" lead="Two values, each with the same five states: the 10 cells of the Figma component set. There is no indeterminate radio. Hover only applies on devices that can hover."><Values /><States /></Section>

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

      <Section n="07" title="Usage guidelines" lead="Five do/don't pairs from assessment and settings screens.">
        <div className={s.pairs}>
          <Pair
            good={<RadioGroup legend="Assessment mode" defaultValue="practice"><Radio value="practice" label="Practice" /><Radio value="timed" label="Timed test" /></RadioGroup>}
            bad={<fieldset className={s.plainSet}><legend>Question types</legend><Checkbox readOnly defaultChecked label="MCQ" /><Checkbox readOnly label="Coding" /></fieldset>}
            goodNote="Radios when exactly one option can apply."
            badNote="More than one can apply: use checkboxes."
          />
          <Pair
            good={<RadioGroup legend="Show answers" defaultValue="after"><Radio value="after" label="After submit" /><Radio value="never" label="Never" /></RadioGroup>}
            bad={<RadioGroup legend="Show answers"><Radio value="after" label="After submit" /><Radio value="never" label="Never" /></RadioGroup>}
            goodNote="Pre-select the safest or most common option."
            badNote="No default makes the student stop and guess, unless choosing is the point."
          />
          <Pair
            good={<RadioGroup legend="Difficulty" defaultValue="medium"><Radio value="easy" label="Easy" /><Radio value="medium" label="Medium" /><Radio value="hard" label="Hard" /></RadioGroup>}
            bad={<RadioGroup legend="Difficulty" defaultValue="medium"><Radio value="medium" label="Medium" /><Radio value="hard" label="Hard" /><Radio value="easy" label="Easy" /></RadioGroup>}
            goodNote="Order options logically: size, time or frequency."
            badNote="Random order makes people read every option."
          />
          <Pair
            good={<RadioGroup legend="Notifications" defaultValue="email"><Radio value="email" label="Email" /><Radio value="sms" label="SMS" /></RadioGroup>}
            bad={<Radio value="remind" label="Enable reminders" name="solo" readOnly />}
            goodNote="Two or more options, always in a group."
            badNote="A single radio can’t be turned off: use a checkbox or toggle."
          />
          <Pair
            good={<RadioGroup legend="Choose a slot" error="Choose a slot to continue."><Radio value="morning" label="Morning" /><Radio value="evening" label="Evening" /></RadioGroup>}
            bad={<RadioGroup legend="Choose a slot"><Radio value="morning" label="Morning" invalid /><Radio value="evening" label="Evening" invalid /></RadioGroup>}
            goodNote="Error says what to do, once, under the group."
            badNote="Red rings alone; colour is the only signal."
          />
        </div>
      </Section>

      <Section n="08" title="Placement & layout" lead="Where radios sit and how far apart.">
        <div className={s.cardsStack}>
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
            ['Contrast', 'Ring and dot purple 500 on white 6.81:1, hover 8.14:1, red 600 4.83:1. Off border slate 300 1.48:1, fails 3:1. Hover slate 500 4.76:1.'],
            ['Focus', <>Ring on <Code>:focus-visible</Code> only. The purple 500 edge carries the 3:1 change; violet 200 alone is too light.</>],
            ['Motion', 'Border and dot colour fade over 140ms standard ease. The dot scales in from 0 only without reduced motion.'],
          ]}
        />
      </Section>

      <Section n="10" title="Tokens" lead="Component → semantic → primitive. NEW: added for the Radio."><Tokens /></Section>
    </div>
  );
}

void noop;
