import { Fragment, type ReactNode } from 'react';
import { Button } from '../../Button';
import { TextField, type TextFieldProps } from '../TextField';
import s from './TextFieldGuidelines.module.css';
import { TextFieldSpec } from './TextFieldSpec';

/* The Text field page, written from the PDF: same sections, numbers, wording and order. */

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
const F = (p: Partial<TextFieldProps> & { label: string }) => <TextField {...p} />;
const Note = ({ title, children }: { title: string; children: ReactNode }) => (
  <div className={`${s.note} ${s.warn}`}><h3>{title}</h3><p>{children}</p></div>
);

/* ---------- 01 Anatomy ---------- */
const parts: { title: string; body: string }[] = [
  { title: 'Label', body: '13/16 medium, slate 900. Always visible above the field; never only a placeholder. “(optional)” in regular when not required.' },
  { title: 'Container', body: '44 tall (M), radius 12, 1px slate 500 border, white. Padding 0 14; 8 between parts inside.' },
  { title: 'Leading icon', body: 'Optional, 16px, slate 600. Says what kind of value goes in (mail, user). Not decoration.' },
  { title: 'Input', body: '14/20 regular. Placeholder in slate 500 shows a format example, not the label.' },
  { title: 'Helper / error', body: '12/16, 6 below the container. Helper in slate 600; an error replaces it, in red 700 with an icon.' },
  { title: 'Counter', body: 'Optional, right of the helper. Shows only when a limit matters; turns red when over.' },
  { title: 'Trailing icon', body: 'Optional, 16px, slate 600, right of the input: help, valid check or a spinner. When tappable it becomes a 28 button (Clear, Show password). One trailing element at a time.' },
];
type Pin = { n: number; side: 'l' | 'r'; y: number; dx: number; label: string };
/* The field is 440 wide at 2x, centred. dx is how far in from its left (l) or right (r) edge the dot sits. */
const pins: Pin[] = [
  { n: 1, side: 'l', y: 50, dx: 6, label: '13/16 · 500' },
  { n: 3, side: 'l', y: 122, dx: 44, label: '16 · slate 600' },
  { n: 5, side: 'l', y: 194, dx: 6, label: '12/16 · 6 below' },
  { n: 2, side: 'r', y: 78, dx: 120, label: '44 · r12 · 1px slate 500' },
  { n: 7, side: 'r', y: 122, dx: 44, label: '16 · slate 600 · optional' },
  { n: 4, side: 'r', y: 150, dx: 250, label: '14/20 · placeholder slate 500' },
  { n: 6, side: 'r', y: 194, dx: 30, label: '12/16 · tabular' },
];
function AnatomyFigure() {
  return (
    <div className={`${s.anatomy} ${s.dots}`}>
      <div className={s.aField}>
        <div className={s.zoom}>
          <F label="Email" placeholder="you@college.edu" leadingIcon="mail" trailingIcon="circle-help" helper="We send your results here" maxLength={80} />
        </div>
      </div>
      {pins.map((p) => (
        <Fragment key={p.n}>
          {p.side === 'l' ? (
            <>
              <i className={s.aLeader} style={{ left: 82, top: p.y, right: `calc(50% + ${220 - p.dx}px)` }} />
              <i className={s.aDot} style={{ left: `calc(50% - ${220 - p.dx + 3}px)`, top: p.y - 3 }} />
              <span className={s.aPin} style={{ left: 58, top: p.y - 12 }}>{p.n}</span>
              <span className={s.aLabel} style={{ left: 91, top: p.y - 20 }}>{p.label}</span>
            </>
          ) : (
            <>
              <i className={s.aLeader} style={{ left: `calc(50% + ${220 - p.dx}px)`, top: p.y, right: 82 }} />
              <i className={s.aDot} style={{ left: `calc(50% + ${220 - p.dx - 3}px)`, top: p.y - 3 }} />
              <span className={s.aPin} style={{ right: 58, top: p.y - 12 }}>{p.n}</span>
              <span className={s.aLabel} style={{ right: 91, top: p.y - 20 }}>{p.label}</span>
            </>
          )}
        </Fragment>
      ))}
      <p className={s.aCaption}>Shown at 2× · M size, default. Purple = parts.</p>
    </div>
  );
}

/* ---------- 02 Sizes ---------- */
const sizes: { size: 'sm' | 'md' | 'lg'; name: string; label: string; value?: string; placeholder?: string; icon?: boolean; spec: string; use: string; w: number }[] = [
  { size: 'sm', name: 'S · 36', label: 'Marks', value: '2', spec: '13/16 · padding 0 12 · icon 14', use: 'Dense admin forms, table cells, inline edits (accepted answers, test case input)', w: 146 },
  { size: 'md', name: 'M · 44', label: 'Assessment name', value: 'Number Series · Practice 1', spec: '14/20 · padding 0 14 · icon 16', use: 'Default. Dialogs, settings, onboarding, every form', w: 220 },
  { size: 'lg', name: 'L · 52', label: 'College email', placeholder: 'you@college.edu', icon: true, spec: '16/24 · padding 0 16 · icon 18', use: 'Sign in, sign up, one-field screens, and every field under 768 so iOS doesn’t zoom', w: 234 },
];

/* ---------- 03 Variants ---------- */
const Variant = ({ title, body, children }: { title: string; body: string; children: ReactNode }) => (
  <div className={s.vCard}>
    <Stage cls={s.vStage}>{children}</Stage>
    <h3>{title}</h3>
    <p>{body}</p>
  </div>
);

/* ---------- 04 States ---------- */
const PH = 'e.g. Number Series · Practice 1';
const states: { name: string; note: string; props: Partial<TextFieldProps> }[] = [
  { name: 'Default', note: 'Slate 500 border. Placeholder in slate 500.', props: { placeholder: PH, helper: 'Students see this name' } },
  { name: 'Hover', note: 'Border to slate 600. Pointer devices only.', props: { placeholder: PH, helper: 'Students see this name', forceState: 'hover' } },
  { name: 'Focused', note: 'Purple 500 border + 4px violet 200 ring. Caret.', props: { placeholder: PH, helper: 'Students see this name', forceState: 'focus' } },
  { name: 'Filled', note: 'Value in slate 900. Clear button appears once there is text.', props: { defaultValue: 'Number Series · Practice 1', trailing: 'clear', helper: 'Students see this name' } },
  { name: 'Error', note: 'Red 600 border, icon + message replaces the helper. Shown on blur or submit, not while typing.', props: { placeholder: PH, error: 'Give the assessment a name' } },
  { name: 'Error · focused', note: 'Red ring while fixing. Error clears as soon as the value is valid.', props: { defaultValue: 'N', error: 'Give the assessment a name', forceState: 'focus' } },
  { name: 'Disabled', note: 'Slate 100 fill, slate 400 text. Helper says why.', props: { defaultValue: 'Number Series · Practice 1', disabled: true, helper: 'Locked after the first student starts' } },
  { name: 'Read-only', note: 'Slate 50 fill, text stays dark and selectable. Still in tab order.', props: { defaultValue: 'Q-0019', readOnly: true, helper: 'Set by the system' } },
];

/* ---------- 05 Labels, help and validation ---------- */
const rules: [string, string][] = [
  ['When to check', 'On blur and on submit. While typing, only clear an error once the value becomes valid; never show a new error mid-word.'],
  ['Required', 'Mark the optional ones, not the required ones: most fields in a form are required. No red asterisks.'],
  ['Message', 'Say what to do, in the field’s words: “Give the assessment a name”, “Enter marks between 0 and 100”. Not “Invalid input”.'],
  ['On submit', 'Move focus to the first field with an error and scroll it into view. A summary at the top only when there are 3+ errors.'],
  ['Server checks', 'Slow checks (name already used) show a 14px spinner in the trailing slot; the result lands as an error or nothing.'],
  ['Format help', 'Put the format in the helper (“DD MM YYYY”), not the placeholder: placeholders vanish as you type.'],
];

/* ---------- 06 In context ---------- */
const Ctx = ({ title, body, children }: { title: string; body: string; children: ReactNode }) => (
  <div className={s.ctx}>
    <Stage cls={s.ctxStage}>{children}</Stage>
    <h3 className={s.ctxTitle}>{title}</h3>
    <p className={s.ctxBody}>{body}</p>
  </div>
);

/* ---------- 07 Usage ---------- */
const Usage = ({ ok, note, children }: { ok: boolean; note: ReactNode; children: ReactNode }) => (
  <div className={s.uCell}>
    <div className={s.uWell}>{children}</div>
    <div className={`${s.uRule} ${ok ? s.uDo : s.uDont}`} />
    <p className={`${s.foot} ${s.uNote}`}><b className={ok ? s.okText : s.noText}>{ok ? 'Do.' : 'Don’t.'}</b> {note}</p>
  </div>
);

/* ---------- 08 Accessibility ---------- */
const a11y: [string, ReactNode][] = [
  ['Element', <>A real <Code>&lt;input&gt;</Code> with a <Code>&lt;label for&gt;</Code>. Clicking the label focuses the field. 44 tall (M) meets the target size; S fields sit in rows that are 44.</>],
  ['Description', <>Helper and error are linked with <Code>aria-describedby</Code>. On error set <Code>aria-invalid=&quot;true&quot;</Code>; the message is read when the field is focused.</>],
  ['Type and keyboard', <>Use the right <Code>type</Code> and <Code>inputmode</Code> (<Code>email</Code>, <Code>numeric</Code>, <Code>tel</Code>) and <Code>autocomplete</Code> so phones show the right keyboard and autofill works.</>],
  ['Contrast', 'Border slate 500 on white 4.76:1 (needs 3:1). Text slate 900 15.4:1. Placeholder slate 500 4.76:1. Error red 700 on white 6.47:1. Focus ring violet 200 plus a purple 500 border.'],
  ['Not colour alone', 'Errors add an icon and words; the red border is never the only signal.'],
  ['Disabled vs read-only', 'Disabled leaves the tab order and is not submitted; always say why in the helper. Read-only stays focusable and copyable.'],
  ['Zoom', 'Below 768 use L (16px text) so iOS doesn’t zoom on focus. Labels and errors wrap; the container never clips them.'],
];

/* ---------- 10 Tokens ---------- */
const tokenGroups: { group: string; rows: ReactNode[][] }[] = [
  {
    group: 'Container',
    rows: [
      ['Height S / M / L', <>--textfield-h-sm · -md · -lg <New /></>, '--size-field-*', '--size-36 · 44 · 52', '36 · 44 · 52'],
      ['Radius', '--textfield-radius', <>--radius-field <New /></>, '--radius-12', '12px'],
      ['Padding x', '--textfield-px-*', <>--space-field-px-* <New /></>, '--space-3 · 3-5 · 4', '12 · 14 · 16'],
      ['Background', '--textfield-bg', '--color-bg-surface', '--slate-0', '#FFFFFF'],
      ['Border', '--textfield-border', '--color-border-field', '--slate-500', '#64748B'],
      ['Border hover', '--textfield-border-hover', '--color-border-hover', '--slate-600', '#475569'],
      ['Border focus', '--textfield-border-focus', '--color-border-brand', '--purple-500', '#5E27F5'],
      ['Focus ring', '--textfield-ring', '--shadow-focus-soft', '--violet-200 · 4px', '#C4AEFF'],
      ['Border error', '--textfield-border-error', '--color-status-error-fill', '--red-600', '#DC2626'],
      ['Ring error', <>--textfield-ring-error <New /></>, <>--shadow-focus-error <New /></>, '--red-200 · 4px', '#FECACA'],
      ['Disabled fill', '--textfield-bg-disabled', '--color-bg-subtle', '--slate-100', '#F1F5F9'],
      ['Read-only fill', '--textfield-bg-readonly', '--color-bg-canvas', '--slate-50', '#F8FAFC'],
    ],
  },
  {
    group: 'Text',
    rows: [
      ['Label', '--textfield-label', '--color-text-primary · 13/16 500', '--slate-900', '#0F172A'],
      ['Value', '--textfield-text', '--color-text-primary · 14/20 400', '--slate-900', '#0F172A'],
      ['Placeholder', '--textfield-placeholder', '--color-text-muted', '--slate-500', '#64748B'],
      ['Helper', '--textfield-helper', '--color-text-secondary · 12/16', '--slate-600', '#475569'],
      ['Error message', '--textfield-error', '--color-status-error-text', '--red-700', '#B91C1C'],
      ['Prefix cell', '--textfield-affix-bg · -fg', '--color-bg-subtle · --color-text-secondary', '--slate-100 · 600', '#F1F5F9'],
    ],
  },
  {
    group: 'Spacing',
    rows: [
      ['Label → field → helper', '--textfield-gap', '--space-label-field', '--space-1-5', '6'],
      ['Field → field', '--textfield-form-gap', <>--space-form-gap <New /></>, '--space-4', '16'],
    ],
  },
];

export function TextFieldGuidelines() {
  return (
    <div className={s.page}>
      <header className={s.hero}>
        <p className={s.eyebrow}>Design system v1.1 · 02 Components · Gateway</p>
        <h1 className={s.title}>Text field</h1>
        <div className={s.heroRow}>
          <p className={s.lead}>One line of typed text with a label above and help or an error below. Three sizes, five variants, eight states. Used in Question Bank forms (assessment name, accepted answers, marks), onboarding and profile. Search has its own component (A-P10); several lines use Textarea.</p>
          <p className={s.meta}>From QB boards Q04, Q05, Q10, Q12 and board 37 · 15 Dec 2026 · Proposed</p>
        </div>
      </header>

      <Section n="01" title="Anatomy" lead="Seven parts. Label and container are always there; the rest are optional.">
        <AnatomyFigure />
        <ol className={s.legend4}>
          {parts.map((p, i) => <li key={p.title}><span className={s.pnumLight}>{i + 1}</span><div><h3>{p.title}</h3><p>{p.body}</p></div></li>)}
        </ol>
      </Section>

      <Section n="02" title="Sizes" lead="Three heights, one radius (12). Pick by density; never mix sizes in one form.">
        <div className={`${s.tableWrap} ${s.plain}`}>
          <table className={s.table}>
            <thead><tr>{['Size', 'Preview', 'Text · padding · icon', 'Use'].map((h) => <th key={h}>{h}</th>)}</tr></thead>
            <tbody>
              {sizes.map((z) => (
                <tr key={z.size}>
                  <td className={s.strong}>{z.name}</td>
                  <td><div style={{ width: z.w }}><F label={z.label} size={z.size} defaultValue={z.value} placeholder={z.placeholder} leadingIcon={z.icon ? 'mail' : undefined} /></div></td>
                  <td>{z.spec}</td><td>{z.use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section n="03" title="Variants" lead="Five ways to dress the same field. Combine at most one leading and one trailing element.">
        <div className={s.cards5}>
          <Variant title="Plain" body="Label, input, helper."><F label="Full name" defaultValue="Priya Ramesh" /></Variant>
          <Variant title="Leading icon" body="When the icon says what goes in."><F label="College email" placeholder="you@college.edu" leadingIcon="mail" /></Variant>
          <Variant title="Trailing action" body="Clear once filled; show password. Each a 28 button."><F label="Password" defaultValue="••••••••••" trailing="reveal" type="password" /></Variant>
          <Variant title="Prefix / suffix" body="Fixed unit or label joined to the field.">
            <div className={s.vStack}>
              <F label="Pass mark" defaultValue="40" suffix="%" size="sm" />
              <F label="Marks" defaultValue="2" prefix="Marks" size="sm" className={s.hideLabel} />
            </div>
          </Variant>
          <Variant title="With counter" body="When there is a hard limit."><F label="Assessment name" defaultValue="Number Series · Practice 1" maxLength={60} /></Variant>
        </div>
      </Section>

      <Section n="04" title="States" lead="Eight states. Only focus and error change the border colour; disabled and read-only change the fill.">
        <div className={`${s.tableWrap} ${s.plain}`}>
          <table className={s.table}>
            <thead><tr>{['State', 'Preview', 'What changes'].map((h) => <th key={h}>{h}</th>)}</tr></thead>
            <tbody>
              {states.map((st) => (
                <tr key={st.name}>
                  <td className={s.strong}>{st.name}</td>
                  <td><div style={{ width: 220 }}><F label="Assessment name" {...st.props} /></div></td>
                  <td>{st.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section n="05" title="Labels, help and validation" lead="How the field talks to the student or trainer.">
        <div className={`${s.tableWrap} ${s.plain}`}>
          <table className={s.table}>
            <thead><tr><th>Rule</th><th>Detail</th></tr></thead>
            <tbody>{rules.map(([r, d]) => <tr key={r}><td className={s.strong}>{r}</td><td>{d}</td></tr>)}</tbody>
          </table>
        </div>
      </Section>

      <Section n="06" title="In context" lead="Three places the field appears, one per size.">
        <div className={s.cards3c}>
          <Ctx title="Create assessment modal · Q12" body="M fields; suffix units for duration and pass mark; counter on the name.">
            <div className={s.modal}>
              <h3>Create assessment</h3>
              <F label="Assessment name" defaultValue="Number Series · Practice 1" maxLength={60} />
              <div className={s.pair}>
                <F label="Duration" defaultValue="25" suffix="min" />
                <F label="Pass mark" defaultValue="40" suffix="%" />
              </div>
              <div className={s.btns}><Button variant="secondary" size="sm" label="Cancel" /><Button variant="primary" size="sm" label="Continue to questions" /></div>
            </div>
          </Ctx>
          <Ctx title="Accepted answers · Q05" body="S fields stacked, label once above the group, Marks prefix.">
            <div className={`${s.answers} ${s.hideLabel}`}>
              <h3>Blank 1 · accepted answers</h3>
              <div className={s.answerRow}><F label="Answer 1" size="sm" defaultValue="32" trailing="clear" /><div className={s.marks}><F label="Marks" size="sm" prefix="Marks" defaultValue="1" /></div></div>
              <F label="Answer 2" size="sm" defaultValue="thirty-two" trailing="clear" />
              <F label="Answer 3" size="sm" placeholder="Add answer…" />
            </div>
          </Ctx>
          <Ctx title="Onboarding (mobile) · proposal" body="L fields so inputs are 16px; error explains the fix.">
            <div className={s.modal}>
              <h3>Tell us about you</h3>
              <F label="Full name" size="lg" defaultValue="Priya Ramesh" />
              <F label="College email" size="lg" defaultValue="priya@lpu" leadingIcon="mail" error="Enter your full college email, like priya@lpu.in" />
            </div>
          </Ctx>
        </div>
      </Section>

      <Section n="07" title="Usage guidelines" lead="Four do/don’t pairs.">
        <div className={s.usageGrid}>
          <Usage ok note="A label that stays, a placeholder that shows the format."><div className={s.uField}><F label="College email" placeholder="you@college.edu" /></div></Usage>
          <Usage ok={false} note="Placeholder as the only label; it disappears as soon as you type."><div className={`${s.uField} ${s.hideLabel}`}><F label="College email" placeholder="College email" /></div></Usage>
          <Usage ok note="Error that says how to fix it."><div className={s.uField}><F label="Marks" placeholder="e.g. 2" error="Enter marks between 0 and 100" /></div></Usage>
          <Usage ok={false} note="A vague error, or one shown while the person is still typing."><div className={s.uField}><F label="Marks" placeholder="e.g. 2" error="Invalid input" /></div></Usage>
          <Usage ok note="Units as a suffix, so the value is a number."><div className={`${s.uField} ${s.pair}`}><F label="Duration" defaultValue="25" suffix="min" size="sm" /><F label="Pass mark" defaultValue="40" suffix="%" size="sm" /></div></Usage>
          <Usage ok={false} note="Units typed into the value."><div className={`${s.uField} ${s.pair}`}><F label="Duration" defaultValue="25 minutes" size="sm" /><F label="Pass mark" defaultValue="40 percent" size="sm" /></div></Usage>
          <Usage ok note="One size per form, stacked 16 apart."><div className={`${s.uField} ${s.stack16}`}><F label="Name" defaultValue="Priya" /><F label="College" placeholder="LPU" /></div></Usage>
          <Usage ok={false} note="Mixed sizes in one form."><div className={`${s.uField} ${s.stack16}`}><F label="Name" defaultValue="Priya" size="lg" /><F label="College" placeholder="LPU" size="md" /></div></Usage>
        </div>
      </Section>

      <Section n="08" title="Accessibility" lead="Labels, errors, keyboard and contrast.">
        <div className={`${s.tableWrap} ${s.plain}`}>
          <table className={s.table}>
            <thead><tr><th>Topic</th><th>Rule</th></tr></thead>
            <tbody>{a11y.map(([t, r]) => <tr key={t}><td className={s.strong}>{t}</td><td>{r}</td></tr>)}</tbody>
          </table>
        </div>
      </Section>

      <Section n="09" title="Against Gateway foundations" lead="Where today’s boards differ, and what this spec settles.">
        <div className={s.cards2n}>
          <Note title="Border slate 300 fails 3:1">Select (board 37) uses slate 300 (1.48:1 on white). Form boundaries need 3:1, so this field uses slate 500; Select should move too.</Note>
          <Note title="Question Bank v1.0 uses radius 8, 36–40 tall">The QB boards use 8px radius and 36/40 heights. Gateway sets --field-radius 12 and 36 / 44 / 52; re-skin the QB forms to match.</Note>
          <Note title="Two focus treatments">Foundations’ focus-shadow is a 2px white gap + 2px #44439D ring; QB and board 37 use a 4px violet 200 ring. Fields use the 4px ring with a purple 500 border; buttons keep focus-shadow.</Note>
          <Note title="Label weight 600 on the QB boards">Labels use 500 (three-weight rule); 600 appears on QB field labels and prefix cells.</Note>
          <Note title="Placeholder as label">Board 05’s search and several QB rows (“Add answer…”) rely on placeholder text. Add a visible or group label.</Note>
          <Note title="Search is not a text field">Search (A-P10) is a pill with its own popover; don’t use this field with a search icon in its place.</Note>
        </div>
      </Section>

      <Section n="10" title="Tokens" lead="Component → semantic → primitive. The Student Paper file already has most semantic tokens; NEW ones need adding.">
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
        <p className={s.foot}>Story IDs when built: <Code>gateway-components-text-field--guidelines</Code>, <Code>--playground</Code>. Props: <Code>label</Code>, <Code>size</Code> (sm · md · lg), <Code>helper</Code>, <Code>error</Code>, <Code>leadingIcon</Code>, <Code>trailing</Code> (clear · reveal · none), <Code>prefix</Code>, <Code>suffix</Code>, <Code>maxLength</Code>, <Code>optional</Code>, <Code>disabled</Code>, <Code>readOnly</Code>. Inventory row A-P22.</p>
      </Section>
      <Section n="11" title="Spec for code" lead="Machine-readable version of this page. Engineers and code assistants read this first: where the source is, copy-paste code, and every prop."><TextFieldSpec /></Section>
    </div>
  );
}
