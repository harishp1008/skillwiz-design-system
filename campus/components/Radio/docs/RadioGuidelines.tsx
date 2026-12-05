import { useState, type ReactNode } from 'react';
import { tokenMeta, tokenValues, type TokenPath } from '../../../tokens/tokens.generated';
import { Radio, RadioGroup } from '../Radio';
import { Checkbox } from '../../Checkbox';
import { Icon } from '../../Icon';
import { labelIcons } from '../../shared/labelIcons';
import { SourceLinks } from '../../shared/docs/SourceLinks';
import base from '../../Button/docs/ButtonGuidelines.module.css';
import s from './RadioGuidelines.module.css';

/* Page chrome (section, table, cards, do/don't) is shared with the Button page via its CSS module; extra layout is in RadioGuidelines.module.css. */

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
const toks = (...paths: string[]) => (
  <div className={s.toks}>
    {paths.map((p) => (
      <div key={p}>
        <Tok path={p as TokenPath} />
      </div>
    ))}
  </div>
);
const rd = (...p: string[]) => toks(...p.map((x) => `radio.${x}`));
/** Inline token name for prose and tables. */
const cv = (path: string) => <code>{tokenMeta[path as TokenPath].cssVar}</code>;

function Section({ n, title, intro, children }: { n: string; title: string; intro?: ReactNode; children: ReactNode }) {
  return (
    <section className={base.section} aria-labelledby={`rd-${n}`}>
      <h2 id={`rd-${n}`} className={base.h2}>
        <span>{n}</span>
        {title}
      </h2>
      {intro ? <p className={base.intro}>{intro}</p> : null}
      {children}
    </section>
  );
}

function Table({ head, rows }: { head: ReactNode[]; rows: ReactNode[][] }) {
  return (
    <div className={base.tableWrap}>
      <table className={base.table}>
        <thead>
          <tr>{head.map((h, i) => <th key={i}>{h}</th>)}</tr>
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

function Card({ title, children, text, white, tall }: { title?: ReactNode; children: ReactNode; text: ReactNode; white?: boolean; tall?: boolean }) {
  return (
    <div className={base.card}>
      <div className={`${s.stage} ${white ? s.stageWhite : ''} ${tall ? s.stageTall : ''}`}>{children}</div>
      <div className={base.cardBody}>
        {title ? <h3 className={base.cardTitle}>{title}</h3> : null}
        <p className={base.cardText}>{text}</p>
      </div>
    </div>
  );
}

function DoDont({ ok, text, children }: { ok: boolean; text: ReactNode; children: ReactNode }) {
  return (
    <div className={base.dd}>
      <div className={`${base.ddStage} ${s.ddStage}`}>{children}</div>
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

/** A group with a few fixed options, held in place so the figures show one state each. */
function Group({
  legend, options, value, size, layout, error, hideLegend, disabled,
}: {
  legend: string; options: (string | [string, string])[]; value?: string; size?: 'md' | 'sm'; layout?: 'stacked' | 'inline'; error?: string; hideLegend?: boolean; disabled?: boolean;
}) {
  return (
    <RadioGroup legend={legend} defaultValue={value} size={size} layout={layout} error={error} hideLegend={hideLegend} disabled={disabled}>
      {options.map((o) => {
        const [v, d] = Array.isArray(o) ? o : [o, undefined];
        return <Radio key={v} value={v} label={v} description={d} />;
      })}
    </RadioGroup>
  );
}

/** One radio on its own, in a group of one, held in a state for the state cards. */
function One({ label = 'Practice', selected, force, disabled, description }: { label?: string; selected?: boolean; force?: 'hover' | 'focus'; disabled?: boolean; description?: string }) {
  return (
    <RadioGroup legend="Option" hideLegend defaultValue={selected ? label : undefined}>
      <Radio value={label} label={label} description={description} forceState={force} disabled={disabled} />
    </RadioGroup>
  );
}

function ExamCards({ selected, keys }: { selected?: string; keys?: boolean }) {
  return (
    <RadioGroup legend="What does the pseudocode print?" defaultValue={selected} shortcuts={keys}>
      {[['A', '63'], ['B', '31'], ['C', '15']].map(([k, t]) => (
        <Radio key={k} variant="card" value={k} marker={k} label={t} />
      ))}
    </RadioGroup>
  );
}

function ChoiceCards() {
  return (
    <RadioGroup legend="Proctoring" hideLegend defaultValue="Proctored">
      <Radio variant="card" value="Proctored" label="Proctored" description="Webcam, screen and side phone." />
      <Radio variant="card" value="Not proctored" label="Not proctored" description="Practice only. No recording." />
    </RadioGroup>
  );
}

function PlaygroundLive() {
  const [v, setV] = useState('Practice');
  return (
    <RadioGroup legend="Assessment type" value={v} onChange={setV}>
      {['Practice', 'Mock test', 'Final exam'].map((o) => <Radio key={o} value={o} label={o} />)}
    </RadioGroup>
  );
}

export function RadioGuidelines() {
  return (
    <div className={base.page}>
      <header>
        <p className={base.eyebrow}>Components</p>
        <h1 className={base.title}>Radio</h1>
        <p className={base.lead}>For picking exactly one option from a short list. Used in forms, settings, sort menus and single-answer exam questions.</p>
      </header>

      <Section n="01" title="Anatomy" intro="The M radio at 3×, selected, with its label and description.">
        <div className={base.card}>
          <div className={s.figScroll}>
            <div className={s.fig}>
              <div className={s.figReal}>
                <span>Shown at 3× · real size:</span>
                <One label="Proctored exam" selected />
              </div>
              <div className={s.figGroup}>
                <span className={s.hit} />
                <div className={s.big}>
                  <RadioGroup legend="Proctoring" hideLegend defaultValue="Proctored exam">
                    <Radio value="Proctored exam" label="Proctored exam" description="Webcam and screen are recorded." />
                  </RadioGroup>
                </div>
              </div>
              <svg className={s.figLines} viewBox="0 0 1000 380" aria-hidden="true">
                <g fill="none" strokeWidth="1">
                  <polyline points="278,178 330,178" />
                  <polyline points="278,238 314,238" />
                  <polyline points="360,178 360,76 372,76" />
                  <polyline points="560,152 560,76 640,76" />
                  <polyline points="800,272 800,350 816,350" />
                  <polyline points="405,190 405,350 418,350" />
                </g>
                <g>
                  <circle cx="330" cy="178" r="3" />
                  <circle cx="360" cy="178" r="3" />
                  <circle cx="560" cy="152" r="3" />
                  <circle cx="800" cy="272" r="3" />
                  <circle cx="405" cy="190" r="3" />
                </g>
              </svg>
              {[
                [1, 'Ring · 20 × 20', 24, 168, 'right'],
                [2, 'Hit area · whole row', 24, 228, 'right'],
                [3, 'Dot · 8px, on when selected', 374, 66, 'left'],
                [4, 'Label · 14 / 20', 642, 66, 'left'],
                [5, 'Description · 12 / 18', 818, 340, 'left'],
                [6, 'Gap 10px to the label', 420, 340, 'left'],
              ].map(([n, text, x, y, side]) => (
                <span key={n} className={`${s.figLabel} ${side === 'right' ? s.figLabelRight : ''}`} style={{ left: x as number, top: y as number }}>
                  <span className={s.numDark}>{n}</span>
                  {text}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className={s.anaCols}>
          <ol className={s.legend}>
            {[
              ['Ring', <>20 × 20 (M) or 16 × 16 (S), fully round. Unselected: white with a 1.5px {cv('radio.border')} ring.</>],
              ['Hit area', <>Ring and label are one <code>&lt;label&gt;</code>, so the whole row is clickable; at least 32px tall.</>],
              ['Dot', <>8px (6px at S) {cv('radio.dot')} dot; the ring turns primary too. Never a check mark.</>],
              ['Label', 'Names the option, not the action: “Proctored exam”, not “Choose proctored”.'],
              ['Description', 'Optional one line under the label with the consequence.'],
              ['Gap', '10px between ring and label (8px at S). Ring lines up with the first line of text.'],
            ].map(([t, d], i) => (
              <li key={t as string}>
                <span className={s.numDark}>{i + 1}</span>
                <span><b className={base.strong}>{t}</b> – {d}</span>
              </li>
            ))}
          </ol>
          <div className={s.specCard}>
            <div className={s.specHead}><b className={base.strong}>Component spec · Radio</b><span>M is the default; S lives in menus and filters</span></div>
            <Table
              head={['Property', 'Value']}
              rows={[
                ['Ring', <>M {cv('radio.size-md')} · S {cv('radio.size-sm')} · {cv('radio.radius')}</>],
                ['Unselected', <>{cv('radio.bg')} · 1.5px inset {cv('radio.border')} (3.1:1 on white)</>],
                ['Hover', <>Ring {cv('radio.border-hover')} · fill {cv('radio.bg-hover')}</>],
                ['Selected', <>Ring 1.5px {cv('radio.border-selected')} · dot {cv('radio.dot-md')} (S {cv('radio.dot-sm')}) {cv('radio.dot')} · hover {cv('radio.dot-hover')}</>],
                ['Focus', <>2px {cv('radio.focus-color')} outline, 2px offset · keyboard only</>],
                ['Error', <>Every ring in the group 1.5px {cv('radio.error-border')} + one message under the group</>],
                ['Disabled', <>Ring {cv('radio.disabled-bg')} + {cv('radio.disabled-border')} · selected dot {cv('radio.disabled-dot')} · label {cv('radio.disabled-text')}</>],
                ['Label', <>M {cv('radio.label-font-size-md')} / {cv('radio.label-line-height-md')} {cv('radio.label-text')} · S 12 / 18 · gap {cv('radio.gap-md')} (S {cv('radio.gap-sm')})</>],
                ['Description', <>12 / 18 {cv('radio.description-text')}, 2px under the label</>],
                ['Group', <>12px between items (24px inline) · group label 14 semibold, 8px above the first item</>],
                ['Option card', <>Padding 12 16 · {cv('radio.card-radius')} · {cv('radio.card-border')} · selected 1.5px {cv('radio.card-border-selected')} on {cv('radio.card-bg-selected')}</>],
                ['Motion', <>Dot fades in, {cv('radio.duration')} · no scale; none with reduced motion</>],
              ]}
            />
          </div>
        </div>
      </Section>

      <Section n="02" title="Variants" intro="One control, four places it appears.">
        <div className={s.cards4}>
          <Card tall title="Stacked group" text="Default. 2–5 options under a group label. Forms and settings.">
            <Group legend="Assessment type" value="Practice" options={['Practice', 'Mock test', 'Final exam']} />
          </Card>
          <Card tall title="Inline group" text="Two or three short options on one line. Filters, small settings.">
            <Group legend="Show results" value="Right away" layout="inline" options={['Right away', 'After review']} />
          </Card>
          <Card tall title="Exam option card" text="Single-answer MCQ. Whole card is the hit area; key letter A–D, keys A–D pick.">
            <ExamCards selected="B" />
          </Card>
          <Card tall title="Choice card" text="Options that need a line of detail. Create assessment, proctoring mode.">
            <ChoiceCards />
          </Card>
        </div>
      </Section>

      <Section n="03" title="States" intro="Every state at M size.">
        <div className={s.cards4}>
          <Card white title={<>Unselected</>} text={<>White ring, {cv('radio.border')}.</>}><One /></Card>
          <Card white title="Hover" text={<>Ring {cv('radio.border-hover')}, grey fill.</>}><One force="hover" /></Card>
          <Card white title="Selected" text="Primary ring and dot."><One selected /></Card>
          <Card white title="Selected · hover" text={<>Ring and dot {cv('radio.dot-hover')}.</>}><One selected force="hover" /></Card>
          <Card white title="Focus" text="Keyboard focus ring, 2px offset."><One force="focus" /></Card>
          <Card white title="Error" text="Whole group goes red; one message says what to do.">
            <Group legend="Assessment type" hideLegend options={['Practice', 'Final exam']} error="Choose an assessment type." />
          </Card>
          <Card white title="Disabled" text="Muted; the description says why.">
            <One label="Mock test" description="Upgrade to add mock tests." disabled />
          </Card>
          <Card white title="Disabled · selected" text="Grey dot keeps the value readable.">
            <One label="Proctored" description="Set by your admin." selected disabled />
          </Card>
        </div>
      </Section>

      <Section n="04" title="Sizes" intro="Two sizes; the label size follows the ring.">
        <div className={s.cols2}>
          <div className={base.card}>
            <div className={`${s.stage} ${s.stageWhite}`}>
              <RadioGroup legend="Show results" hideLegend defaultValue="Right away">
                <Radio value="Right away" label="Right away" description="Students see their score when they submit." />
                <Radio value="After review" label="After review" />
              </RadioGroup>
            </div>
            <div className={base.cardBody}><p className={base.cardText}><b className={base.strong}>M · 20px · default:</b> Forms, settings, side-panel filters. Label 14 / 20.</p></div>
          </div>
          <div className={base.card}>
            <div className={`${s.stage} ${s.stageWhite}`}>
              <RadioGroup legend="Sort by" hideLegend size="sm" defaultValue="Newest first">
                {['Newest first', 'Oldest first', 'Highest risk'].map((o) => <Radio key={o} value={o} label={o} />)}
              </RadioGroup>
            </div>
            <div className={base.cardBody}><p className={base.cardText}><b className={base.strong}>S · 16px:</b> Sort menus and dense filter lists. Label 12 / 18. Row stays 32px+ tall.</p></div>
          </div>
        </div>
      </Section>

      <Section n="05" title="Radio, select or segmented?" intro="Pick by how many options there are and when it takes effect.">
        <div className={s.cards3}>
          <Card white title="Radio" text="One of 2–5 options, all visible so they can be compared. Applies on Save.">
            <Group legend="Assessment type" hideLegend value="Practice" options={['Practice', 'Mock test', 'Final exam']} />
          </Card>
          <Card white title="Select" text="Six or more options, or no room to show them all. See the Select spec.">
            <span className={s.mockSelect}>Computer Science <Icon name="chevron-down" size="sm" /></span>
          </Card>
          <Card white title="Segmented control" text="Switches a view right away, no Save. Grid / List, Snapshots / Logs.">
            <span className={s.seg}><b>Grid</b><span>List</span></span>
          </Card>
        </div>
      </Section>

      <Section n="06" title="Behaviour" intro="Clicking, keyboard, defaults and when the choice applies.">
        <Table
          head={['Rule', 'Behaviour']}
          rows={[
            ['Click', 'Clicking the ring or the label selects it. Clicking a selected radio does nothing; it can’t be cleared by clicking.'],
            ['Keyboard', 'Tab enters the group on the selected option (or the first) and leaves it in one stop. Arrow keys move and select, wrapping at the ends. Space selects the focused option.'],
            ['Default', 'Preselect the safest or most common option in forms and settings. No default in exam questions or where a wrong guess costs the user.'],
            ['Clearing', <>Need “none”? Add it as an option (“No time limit”). In exams, a separate <b className={base.strong}>Clear choice</b> button clears the answer.</>],
            ['When it applies', 'Forms and settings: on Save. Filters and sort menus: right away. Exam options: saved automatically, shown as “Answer B saved”.'],
            ['Exam shortcut', 'Keys A–D pick an option when focus is not in a text field. Shown on the card as “Press A”.'],
            ['Required', 'An unanswered required group keeps the main button enabled; on submit it shows the error on the group and moves focus to it.'],
            ['Order', 'Logical order: smallest to largest, most to least common, or as they happen. Never alphabetical by accident.'],
          ]}
        />
      </Section>

      <Section n="07" title="Usage guidelines" intro="Four rules for choosing, ordering and defaults.">
        <div className={s.usage}>
          <DoDont ok text="Use radios when exactly one can be true."><Group legend="Type" hideLegend value="Practice" options={['Practice', 'Final exam']} /></DoDont>
          <DoDont ok={false} text="Use checkboxes for options that exclude each other.">
            <Checkbox label="Practice" defaultChecked />
            <Checkbox label="Final exam" />
          </DoDont>
          <DoDont ok text="Give “none” its own option so the choice can be undone."><Group legend="Time limit" hideLegend value="No time limit" options={['No time limit', '30 minutes', '60 minutes']} /></DoDont>
          <DoDont ok={false} text="Use a single radio. One on/off choice is a checkbox or toggle."><One label="Proctored exam" selected /></DoDont>
          <DoDont ok text="Order options logically, smallest to largest."><Group legend="Time limit" hideLegend value="30 minutes" options={['15 minutes', '30 minutes', '60 minutes']} /></DoDont>
          <DoDont ok={false} text="Mix the order, so people have to read every option."><Group legend="Time limit" hideLegend value="30 minutes" options={['60 minutes', '15 minutes', '30 minutes']} /></DoDont>
          <DoDont ok text="Preselect a safe default in forms and settings."><Group legend="Show results" hideLegend value="Right away" options={['Right away', 'After review']} /></DoDont>
          <DoDont ok={false} text="Preselect an answer in an exam question.">
            <RadioGroup legend="Question" hideLegend defaultValue="A">
              <Radio variant="card" value="A" marker="A" label="63" />
              <Radio variant="card" value="B" marker="B" label="31" />
            </RadioGroup>
          </DoDont>
        </div>
      </Section>

      <Section n="08" title="Accessibility" intro="Native input, one tab stop per group, real labels.">
        <Table
          head={['Topic', 'Rule']}
          rows={[
            ['Element', <>Native <code>&lt;input type=&quot;radio&quot;&gt;</code> inside a <code>&lt;label&gt;</code>, styled; same <code>name</code> for the group. Exam cards may use <code>role=&quot;radio&quot;</code> in a <code>role=&quot;radiogroup&quot;</code> with roving tabindex.</>],
            ['Groups', <><code>&lt;fieldset&gt;</code> + <code>&lt;legend&gt;</code> (“Assessment type”), or <code>aria-labelledby</code> pointing at the question.</>],
            ['Errors', <><code>aria-invalid=&quot;true&quot;</code> on the group + <code>aria-describedby</code> to the message; focus moves to the group.</>],
            ['Contrast', <>Ring needs 3:1 on white: {cv('radio.border')} #8A94A3 (3.1:1). The strong border is 1.5:1 and fails.</>],
            ['Targets', 'Row at least 32px tall even at S; option cards at least 48px.'],
            ['Not colour only', <>Selected = dot + primary ring; on option cards, also the filled key letter. High contrast adds a 2px {cv('radio.contrast-ring')} ring.</>],
            ['Reduced motion', 'Dot appears without a fade.'],
          ]}
        />
      </Section>

      <Section n="09" title="Screens to align" intro="Where radios differ today.">
        <Table
          head={['Screen', 'Today', 'Change']}
          rows={[
            ['Student exam · single-answer MCQ (SE-06 v2 05, 06)', '22px ring, 2px muted text border; selected uses the focus colour', <>Option card with Radio M (20px, 1.5px {cv('radio.border')}); selected ring {cv('radio.border-selected')}</>],
            ['Checkbox spec · 05 and 07 examples', 'Mini radios with a strong-border ring (1.5:1)', 'Use this Radio M'],
          ]}
        />
      </Section>

      <Section n="10" title="Tokens" intro="Existing tokens, plus four size aliases.">
        <Table
          head={['Element', 'Tokens']}
          rows={[
            ['Ring', rd('radius', 'bg', 'border', 'border-hover', 'bg-hover', 'border-width')],
            ['Selected', rd('border-selected', 'border-selected-hover', 'dot', 'dot-hover', 'contrast-ring')],
            ['Focus', rd('focus-color', 'focus-width', 'focus-offset')],
            ['Error', rd('error-border', 'error-text', 'error-icon-size', 'error-icon-offset')],
            ['Disabled', rd('disabled-bg', 'disabled-border', 'disabled-dot', 'disabled-text')],
            ['Text', rd('label-font-size-md', 'label-line-height-md', 'label-font-size-sm', 'label-line-height-sm', 'label-weight', 'label-text', 'description-font-size', 'description-line-height', 'description-text', 'description-gap')],
            ['Gap and group', rd('gap-md', 'gap-sm', 'row-min-height', 'group-gap', 'group-gap-inline', 'group-legend-gap', 'group-legend-text', 'group-legend-font-size', 'group-legend-line-height', 'group-legend-weight')],
            ['Option card', rd('card-bg', 'card-border', 'card-bg-selected', 'card-border-selected', 'card-radius', 'card-padding-x', 'card-padding-y', 'card-min-height', 'card-gap')],
            ['Key letter', rd('marker-size', 'marker-radius', 'marker-bg', 'marker-bg-selected', 'marker-text', 'marker-text-selected', 'marker-font-size', 'marker-weight')],
            ['Motion', rd('duration', 'easing')],
            ['Size (new)', toks('size.radio.md', 'size.radio.sm', 'size.radio.dot.md', 'size.radio.dot.sm')],
          ]}
        />
      </Section>

      <Section n="11" title="Spec for code">
        <SourceLinks items={[{ label: 'Radio source', path: 'campus/components/Radio' }, { label: 'Component tokens', path: 'campus/tokens/component/component.json' }]} />
        <pre className={s.pre}>{`import { Radio, RadioGroup } from '@/components';

<RadioGroup legend="Assessment type" value={type} onChange={setType}>
  <Radio value="practice" label="Practice" />
  <Radio value="mock" label="Mock test" />
  <Radio value="final" label="Final exam" description="Proctored. Counts toward the grade." />
</RadioGroup>

<RadioGroup legend="What does the pseudocode print?" shortcuts error={missing ? 'Choose an answer.' : undefined}>
  <Radio variant="card" marker="A" value="63" label="63" />
  <Radio variant="card" marker="B" value="31" label="31" />
</RadioGroup>`}</pre>
        <Table
          head={['Prop', 'Type', 'Notes']}
          rows={[
            [<code key="a">legend</code>, 'ReactNode', 'The group label. Required. hideLegend keeps it for screen readers only.'],
            [<code key="b">value, defaultValue, onChange</code>, 'string, (value) => void', 'Controlled or uncontrolled. Leave empty in exam questions.'],
            [<code key="c">layout, size</code>, 'stacked | inline, md | sm', 'M ring 20 default, S 16.'],
            [<code key="d">error</code>, 'string', 'One message under the group. Every ring turns red, aria-invalid is set.'],
            [<code key="e">disabled</code>, 'boolean', 'On the group or on one Radio. Say why in the description.'],
            [<code key="f">shortcuts</code>, 'boolean', 'Keys A–D pick an option that has a marker.'],
            [<code key="g">Radio: value, label, description</code>, 'string, ReactNode', 'Names the option, not the action.'],
            [<code key="h">Radio: variant, marker</code>, 'default | card, string', 'Option cards for exam answers and options that need detail.'],
          ]}
        />
        <div className={s.live}>
          <PlaygroundLive />
        </div>
      </Section>
    </div>
  );
}
