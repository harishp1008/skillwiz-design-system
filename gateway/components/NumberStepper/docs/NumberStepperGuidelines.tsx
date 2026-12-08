import type { ReactNode } from 'react';
import { NumberStepper, type NumberStepperProps } from '../NumberStepper';
import s from './NumberStepperGuidelines.module.css';

/* The Number stepper page, written from the PDF: same sections, numbers, wording and order. */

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

function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className={s.tableWrap}>
      <table className={s.table}>
        <thead>
          <tr>{head.map((h) => <th key={h}>{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>{r.map((c, j) => <td key={j}>{j === 0 ? <b>{c}</b> : c}</td>)}</tr>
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

function LCard({ demo, children }: { demo: ReactNode; children: ReactNode }) {
  return (
    <div className={s.lcard}>
      <div>{demo}</div>
      <div className={s.lcap}>{children}</div>
    </div>
  );
}

/** A stepper as the PDF shows it: minutes by default, no visible label unless one is given. */
function Ns(p: Partial<NumberStepperProps> & { bare?: boolean }) {
  const { bare, label, ...rest } = p;
  return (
    <div className={bare ? s.nolabel : undefined}>
      <NumberStepper
        label={label ?? 'Value'}
        defaultValue={20}
        min={1}
        max={120}
        step={5}
        unit="min"
        unitLabel="minutes"
        {...rest}
      />
    </div>
  );
}

const Chips = ({ items, on }: { items: string[]; on: string }) => (
  <div className={s.chips}>{items.map((c) => <span key={c} className={`${s.chip} ${c === on ? s.chipOn : ''}`}>{c}</span>)}</div>
);
const TextIn = () => (
  <div className={s.stackLabel}><b>Duration</b><div className={s.textIn}>90<span>min</span></div></div>
);
const CAP_ERROR = 'You can add up to 30 min. The test closes at 1:30 PM.';

/* ---------- 01 Anatomy ---------- */
function Anatomy() {
  return (
    <>
      <div className={s.anatStage}>
        <div className={s.figNs}>
          <div className={s.figNsReal}>
            <span>Shown at 3× · real size:</span>
            <Ns bare />
          </div>
          <div className={`${s.figNsBox} ${s.nolabel}`}>
            <div><Ns bare /></div>
          </div>
          <span className={s.cl} style={{ left: 330, top: 60 }}><span className={s.cn}>2</span>Value · 14 bold, tabular</span>
          <span className={s.ln} style={{ left: 440, top: 88, width: 1, height: 52 }} />
          <span className={s.cl} style={{ left: 540, top: 60 }}><span className={s.cn}>3</span>Unit · 14 regular, secondary</span>
          <span className={s.ln} style={{ left: 530, top: 88, width: 1, height: 52 }} />
          <span className={s.cl} style={{ left: 20, top: 168 }}><span className={s.cn}>1</span>Decrease · 36 × 36</span>
          <span className={s.ln} style={{ left: 190, top: 179, width: 40, height: 1 }} />
          <span className={s.cl} style={{ left: 700, top: 168 }}><span className={s.cn}>4</span>Increase · 36 × 36</span>
          <span className={s.ln} style={{ left: 650, top: 179, width: 44, height: 1 }} />
          <span className={s.cl} style={{ left: 700, top: 212 }}><span className={s.cn}>6</span><span>Box · 1px border, radius-md</span></span>
          <span className={s.ln} style={{ left: 650, top: 223, width: 44, height: 1 }} />
          <span className={s.cl} style={{ left: 330, top: 280 }}><span className={s.cn}>5</span>Divider · 1px border-default</span>
          <span className={s.ln} style={{ left: 326, top: 232, width: 1, height: 58 }} />
        </div>
      </div>
      <ol className={s.legend}>
        <li><span className={s.pnum}>1</span><p><strong>Decrease</strong> — Square button, Lucide <Code>minus</Code>. Lowers by one step (5 in Extend time). Greys out at the minimum.</p></li>
        <li><span className={s.pnum}>2</span><p><strong>Value</strong> — Editable text field. Bold, tabular numbers so the width doesn’t jump. Centred.</p></li>
        <li><span className={s.pnum}>3</span><p><strong>Unit</strong> — Suffix inside the field (min, marks, attempts) so people type only the number.</p></li>
        <li><span className={s.pnum}>4</span><p><strong>Increase</strong> — Square button, Lucide <Code>plus</Code>. Greys out at the maximum.</p></li>
        <li><span className={s.pnum}>5</span><p><strong>Dividers</strong> — 1px lines join the three parts into one control.</p></li>
        <li><span className={s.pnum}>6</span><p><strong>Box</strong> — Same border, radius and heights as Text input, so they line up in a form.</p></li>
      </ol>
      <div>
        <div className={s.specHead}><b>Component spec · Number stepper</b><span>M is the default</span></div>
        <Table
          head={['PROPERTY', 'VALUE']}
          rows={[
            ['Height', <>S 28 · <b>M 36</b> · L 44 ( <Code>size-control-sm / md / lg</Code> , as Text input)</>],
            ['Buttons', 'Square, same as height · icon 44% of height (M 16) · stroke 2.25'],
            ['Value width', 'S 56 · M 72 · L 88 min · fits 3 digits + unit · padding 0 8'],
            ['Text', <>S 12 · M 14 · L 16 · value bold <Code>text-primary</Code> · unit regular <Code>text-secondary</Code></>],
            ['Border', <>1px <Code>border-default</Code> · hover <Code>border-strong</Code> · dividers <Code>border-default</Code></>],
            ['Radius', <><Code>radius-md</Code> 6</>],
            ['Focus', <>Value focused: <Code>border-focus</Code> + 1px ring (2px total), as Text input</>],
            ['Limit reached', <>That button <Code>bg-muted</Code> + <Code>text-disabled</Code> , <Code>aria-disabled</Code></>],
            ['Error', <><Code>status-error</Code> border + 1px ring · message 12 / 18 <Code>status-error-text</Code></>],
            ['Label', '14 / 20 semibold above, 6px gap · helper 12 / 18 below, 6px gap'],
            ['Step', 'Set per use · Extend time: buttons 5, arrow keys 1'],
          ]}
        />
      </div>
    </>
  );
}

/* ---------- 02 Variants ---------- */
function Variants() {
  return (
    <div className={s.g4}>
      <LCard demo={<Ns label="Custom minutes" helper="Type a number or use − / +. 1–120 min." />}>
        <h3>With unit · in use</h3><p>Extend time · custom (live proctoring 6c-g2). The only stepper in the screens today.</p>
      </LCard>
      <LCard demo={<Ns label="Attempts allowed" defaultValue={2} min={1} max={5} step={1} unit={undefined} unitLabel="attempts" helper="Up to 5." />}>
        <h3>Count, no unit</h3><p>Proposed. Small whole numbers where a unit is obvious from the label.</p>
      </LCard>
      <LCard demo={
        <div className={s.stackLabel}>
          <b>Add time</b>
          <Chips items={['+5', '+10', 'Custom']} on="Custom" />
          <Ns bare />
        </div>
      }>
        <h3>Presets + custom</h3><p>In use: Extend time shows preset chips; Custom reveals the stepper and moves focus into it.</p>
      </LCard>
      <LCard demo={
        <div className={s.tblRows}>
          <div className={s.tblRow}>Q1 · Arrays<Ns bare size="sm" defaultValue={4} min={0} max={10} step={1} unit="marks" unitLabel="marks" /></div>
          <div className={s.tblRow}>Q2 · Strings<Ns bare size="sm" defaultValue={2} min={0} max={10} step={1} unit="marks" unitLabel="marks" /></div>
        </div>
      }>
        <h3>Small · in a table</h3><p>Proposed. S size for dense rows such as marks per question.</p>
      </LCard>
    </div>
  );
}

/* ---------- 03 States ---------- */
function States() {
  return (
    <div className={s.g4}>
      <LCard demo={<Ns bare />}><b>Default</b>: <Code>--color-border-default</Code>.</LCard>
      <LCard demo={<Ns bare forceState="hover" />}><b>Hover</b>: Border <Code>--color-border-strong</Code>, 120ms. Hover pointers only.</LCard>
      <LCard demo={<Ns bare forceState="focus" />}><b>Focus</b>: Value has focus: focus border + 1px ring.</LCard>
      <LCard demo={<Ns bare forceState="pressed-minus" />}><b>Button pressed</b>: Pressed half fills <Code>--color-bg-muted</Code>; value changes on release, repeats when held.</LCard>
      <LCard demo={<Ns bare defaultValue={1} />}><b>At minimum</b>: − greys out; + stays live.</LCard>
      <LCard demo={<Ns bare defaultValue={120} />}><b>At maximum</b>: + greys out; − stays live.</LCard>
      <LCard demo={<Ns label="Custom minutes" defaultValue={45} max={30} error={CAP_ERROR} />}><b>Error</b>: Typed past the cap. Red border, message says the limit and why.</LCard>
      <LCard demo={<Ns bare disabled />}><b>Disabled</b>: Muted. Say why in the helper text.</LCard>
    </div>
  );
}

/* ---------- 04 Sizes ---------- */
function Sizes() {
  return (
    <div className={s.g3col}>
      <LCard demo={<Ns label="Marks" size="sm" defaultValue={4} min={0} max={10} step={1} unit="marks" unitLabel="marks" />}><b>S · 28px</b>: Table rows, toolbars. Text 12.</LCard>
      <LCard demo={<Ns label="Custom minutes" size="md" />}><b>M · 36px · default</b>: Forms, side panels, dialogs. Text 14.</LCard>
      <LCard demo={<Ns label="Custom minutes" size="lg" />}><b>L · 44px</b>: Touch screens and student pages. Text 16.</LCard>
    </div>
  );
}

/* ---------- 05 Stepper, text input or presets? ---------- */
function Choose() {
  return (
    <div className={s.g3col}>
      <LCard demo={<Ns bare />}><h3>Number stepper</h3><p>A small whole number near a sensible default, changed in steps: minutes, attempts, marks.</p></LCard>
      <LCard demo={<TextIn />}><h3>Text input with unit</h3><p>Large or exact numbers people type, e.g. a 90-minute duration or a roll number. See Text input.</p></LCard>
      <LCard demo={<Chips items={['+5 min', '+10 min', '+15 min']} on="+10 min" />}><h3>Presets</h3><p>Three to five common values. Add a Custom option that opens the stepper.</p></LCard>
    </div>
  );
}

/* ---------- 07 Usage ---------- */
function Usage() {
  return (
    <div className={s.pairs}>
      <Pair
        good={<Ns label="Custom minutes" helper="1–120 min." />}
        bad={<Ns label="Custom minutes" unit={undefined} unitLabel={undefined} />}
        goodNote="Put the unit in the field and the limits in the helper."
        badNote="Leave out the unit and the limits; people guess."
      />
      <Pair
        good={<Ns bare defaultValue={120} />}
        bad={<Ns bare defaultValue={120} max={999} />}
        goodNote="Grey out the button at the limit."
        badNote="Let + keep working with nothing happening."
      />
      <Pair
        good={<Ns label="Custom minutes" defaultValue={45} max={30} error={CAP_ERROR} />}
        bad={<Ns label="Custom minutes" defaultValue={30} />}
        goodNote="Show the error and the reason."
        badNote="Quietly change 45 to 30 after it was typed."
      />
      <Pair
        good={<TextIn />}
        bad={<Ns label="Duration" defaultValue={90} />}
        goodNote="Use a text input for large numbers."
        badNote="Make people press + eighteen times to reach 90."
      />
    </div>
  );
}

/* ---------- page ---------- */
export function NumberStepperGuidelines() {
  return (
    <div className={s.page}>
      <header className={s.hero}>
        <p className={s.eyebrow}>SkillWiz design system · Components</p>
        <h1 className={s.title}>Number stepper</h1>
        <p className={s.lead}>A number field with − and + buttons, for small whole numbers changed in steps: extra minutes, attempts, marks.</p>
        <p className={s.heroNote}>Added 8 Dec 2026. Built from Extend time · custom (live proctoring 6c-g2) and the Text input spec. Variants marked “Proposed” aren’t in the screens yet.</p>
      </header>

      <Section n="01" title="Anatomy" lead="The M stepper at 3×."><Anatomy /></Section>
      <Section n="02" title="Variants" lead="One in use today, two proposed."><Variants /></Section>
      <Section n="03" title="States" lead="Every state at M size."><States /></Section>
      <Section n="04" title="Sizes" lead="Same heights as Text input."><Sizes /></Section>
      <Section n="05" title="Stepper, text input or presets?" lead="Pick by how big the number is and how often it changes."><Choose /></Section>

      <Section n="06" title="Behaviour" lead="Steps, keys, typing and limits.">
        <Table
          head={['RULE', 'BEHAVIOUR']}
          rows={[
            ['Buttons', 'Change by one step (Extend time: 5 min). Hold to repeat: after 400ms, then every 80ms.'],
            ['Keyboard', 'In the value: ↑ / ↓ change by 1, Page Up / Down by the step, Home / End jump to min / max.'],
            ['Typing', 'Whole numbers only; other characters are ignored. Select-all on focus so a new number replaces the old one.'],
            ['Above the max', 'Keep what was typed, show the error and disable the main action. Never change it silently.'],
            ['Below the min / empty', 'On blur, go back to the last valid value and say so in the helper (“Minimum is 1 min”).'],
            ['Limits', 'Min and max come from the data, e.g. 1–120 min and never past the test’s closing time. Say them in the helper text.'],
            ['Live result', 'Anything that depends on the value updates on every change (Extend time: new time left and end time).'],
            ['Default', 'Start on the most common value (Extend time: 20 min), not on 0.'],
          ]}
        />
      </Section>

      <Section n="07" title="Usage guidelines" lead="Four ways steppers go wrong."><Usage /></Section>

      <Section n="08" title="Accessibility" lead="Spinbutton role, labels and limits.">
        <Table
          head={['TOPIC', 'RULE']}
          rows={[
            ['Value', <><Code>{'<input type="text" inputmode="numeric" role="spinbutton">'}</Code> with <Code>aria-valuenow</Code> , <Code>aria-valuemin</Code> , <Code>aria-valuemax</Code> , <Code>aria-valuetext=&quot;20 minutes&quot;</Code> . Avoid <Code>type=&quot;number&quot;</Code> : scroll-wheel changes and browser spinners.</>],
            ['Label', <>Visible <Code>{'<label for>'}</Code> ; helper and error linked with <Code>aria-describedby</Code> .</>],
            ['Buttons', <><Code>aria-label=&quot;Decrease by 5 minutes&quot;</Code> / “Increase by 5 minutes”. <Code>tabindex=&quot;-1&quot;</Code> : keyboard users use the arrow keys, so Tab goes straight past.</>],
            ['At a limit', <>Button gets <Code>aria-disabled=&quot;true&quot;</Code> ; the value announces “minimum” or “maximum” through <Code>aria-valuetext</Code> .</>],
            ['Errors', <><Code>aria-invalid=&quot;true&quot;</Code> on the value; message read on blur.</>],
            ['Targets', 'Buttons 36 × 36 at M (28 at S, still above 24). L 44 for touch.'],
            ['Contrast', <>Border 3:1 needed: use <Code>border-input</Code> if a field sits on <Code>bg-canvas</Code> .</>],
          ]}
        />
      </Section>

      <Section n="09" title="Screens to align" lead="Where the stepper differs today.">
        <Table
          head={['SCREEN', 'TODAY', 'CHANGE']}
          rows={[
            ['Live proctoring · Extend time · custom (6c-g2)', 'Separate 38px buttons with “-” / “+” text glyphs, 88px field, raw hex, 13px label, 2px focus border + 3px halo', 'Number stepper M: one 36px control, Lucide icons, unit inside, 14 / 20 label, Text input focus ring'],
            ['Extend time · presets (6c-g)', 'Chips 38px tall, raw hex, 2px selected border', 'Presets at 36px with 1.5px selected ring, as in 02'],
          ]}
        />
      </Section>

      <Section n="10" title="Tokens" lead="Existing tokens only.">
        <Table
          head={['ELEMENT', 'TOKENS']}
          rows={[
            ['Box', <><Code>--size-control-sm / md / lg</Code> · <Code>--radius-md</Code> · <Code>--color-bg-surface</Code> · <Code>--color-border-default</Code> · hover <Code>--color-border-strong</Code></>],
            ['Text', <><Code>--font-size-12 / 14 / 16</Code> · <Code>--font-weight-bold</Code> · <Code>--color-text-primary</Code> · unit <Code>--color-text-secondary</Code></>],
            ['Limit', <><Code>--color-bg-muted</Code> · <Code>--color-text-disabled</Code></>],
            ['Focus / error', <><Code>--color-border-focus</Code> · <Code>--color-status-error</Code> · <Code>--color-status-error-text</Code></>],
            ['Disabled', <><Code>--color-bg-muted</Code> · <Code>--color-border-subtle</Code> · <Code>--color-text-disabled</Code></>],
          ]}
        />
      </Section>
    </div>
  );
}
