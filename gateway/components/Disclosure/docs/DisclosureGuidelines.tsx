import { Fragment, type ReactNode } from 'react';
import { Icon } from '../../Icon';
import { Accordion, Disclosure, DisclosureCard } from '../Disclosure';
import s from './DisclosureGuidelines.module.css';
import { DisclosureSpec } from './DisclosureSpec';

/* The Disclosure / Accordion page, written from the PDF: same sections, numbers, wording and order. */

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

function Table({ head, rows, cls }: { head: string[]; rows: ReactNode[][]; cls?: string }) {
  return (
    <div className={`${s.tableWrap} ${s.tableCard} ${cls ?? ''}`}>
      <table className={s.table}>
        <thead><tr>{head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
        <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

const Note = ({ title, children, warn }: { title: string; children: ReactNode; warn?: boolean }) => (
  <div className={`${s.note} ${warn ? s.warn : ''}`}>
    <h3>{title}</h3>
    <p>{children}</p>
  </div>
);

/* Sample colours for the dots and bars. Documentation only. */
const dot = { qa: 'var(--gw-color-violet-800)', lr: 'var(--gw-color-paper-blue-800)', va: 'var(--gw-color-paper-green-800)', di: 'var(--gw-color-paper-pink-800)' };
const bar = { mcq: 'var(--gw-color-purple-500)', coding: 'var(--gw-color-teal-600)', desc: 'var(--gw-color-amber-600)', fill: 'var(--gw-color-violet-200)' };

function Breakdown({ rows, small }: { rows: [string, number, string, number][]; small?: boolean }) {
  return (
    <div className={`${s.bd} ${small ? s.bdSmall : ''}`}>
      <p className={s.bdTitle}>By question type</p>
      {rows.map(([name, n, color, w]) => (
        <div key={name} className={s.bdRow}>
          <i className={s.bdDot} style={{ background: color }} />
          <span className={s.bdName}>{name}</span>
          <span className={s.bdTrack}><span className={s.bdFill} style={{ width: `${w}%`, background: color }} /></span>
          <b className={s.bdNum}>{n}</b>
        </div>
      ))}
    </div>
  );
}
const qaRows: [string, number, string, number][] = [['MCQ', 2, bar.mcq, 33], ['Coding', 1, bar.coding, 17], ['Descriptive', 2, bar.desc, 33], ['Fill in the blanks', 1, bar.fill, 17]];
const vaRows: [string, number, string, number][] = [['MCQ', 1, bar.mcq, 33], ['Descriptive', 1, bar.desc, 33], ['Fill in the blanks', 1, bar.fill, 33]];

const distItems = (open?: { qa?: boolean; va?: boolean; small?: boolean }) => [
  { id: 'qa', label: 'Quantitative Aptitude', value: 6, marker: dot.qa, content: open ? <Breakdown rows={qaRows} small={open.small} /> : <Breakdown rows={qaRows} /> },
  { id: 'lr', label: 'Logical Reasoning', value: 4, marker: dot.lr, content: <Breakdown rows={qaRows} /> },
  { id: 'va', label: 'Verbal Ability', value: 3, marker: dot.va, content: <Breakdown rows={vaRows} small={open?.small} /> },
  { id: 'di', label: 'Data Interpretation', value: 2, marker: dot.di, content: <Breakdown rows={qaRows} /> },
];
const plainRows = () => distItems().map((i) => ({ ...i, content: undefined as ReactNode }));

const Frame = ({ children, cls }: { children: ReactNode; cls?: string }) => <div className={`${s.frame} ${cls ?? ''}`}>{children}</div>;
const Stage = ({ children, cls }: { children: ReactNode; cls?: string }) => <div className={`${s.stage} ${s.dots} ${cls ?? ''}`}>{children}</div>;

/* ---------- 01 Anatomy: figure coordinates measured from the PDF ---------- */
/* Pin positions are in stage pixels, placed against the 2× figure. */
type Pin = { n: number; px: number; py: number; label: string; lx: number; dx: number; right?: boolean };
const pins: Pin[] = [
  { n: 1, px: 84, py: 72, label: 'button · 40 tall · radius 8', lx: 104, dx: 292 },
  { n: 2, px: 84, py: 102, label: '10px dot', lx: 104, dx: 314 },
  { n: 3, px: 84, py: 134, label: '14/20 · 400', lx: 104, dx: 440 },
  { n: 7, px: 84, py: 448, label: '1px slate 100', lx: 104, dx: 350 },
  { n: 4, px: 1236, py: 72, label: '14/20 · 700 · tabular', lx: 1086, dx: 978, right: true },
  { n: 5, px: 1236, py: 132, label: '16 · slate 600 → 900', lx: 1086, dx: 1028, right: true },
  { n: 6, px: 1236, py: 290, label: 'slate 50 · r12 · inset 22', lx: 1062, dx: 1056, right: true },
];

function AnatomyFigure() {
  return (
    <div className={`${s.anatomy} ${s.dots}`}>
      <div className={s.aCard}>
        <div className={s.zoom}>
          <Accordion defaultOpen={['qa']} items={distItems({ small: false })} />
        </div>
      </div>
      {pins.map((p) => {
        const x1 = p.px, x2 = p.dx, y = p.py;
        const lo = Math.min(x1, x2), w = Math.abs(x1 - x2);
        return (
          <Fragment key={p.n}>
            <i className={s.aLeader} style={{ left: lo, top: y, width: w }} />
            <i className={s.aDot} style={{ left: x2 - 3, top: y - 3 }} />
            <span className={s.aPin} style={{ left: x1 - 12, top: y - 12 }}>{p.n}</span>
            <span className={s.aLabel} style={{ left: p.lx, top: y - 20 }}>{p.label}</span>
          </Fragment>
        );
      })}
      <p className={s.aCaption}>Shown at 2× · row accordion from the question distribution card, first row open. Purple = parts.</p>
    </div>
  );
}

const parts: { title: string; body: ReactNode }[] = [
  { title: 'Trigger', body: 'The whole row is one button: marker, label, value and chevron. 40 tall (10 + 20 + 10), radius 8 for hover and focus.' },
  { title: 'Leading marker', body: 'Optional 10px dot or 20px icon that ties the row to a chart or a type. Decorative; the label carries the meaning.' },
  { title: 'Label', body: '14/20 regular, slate 900. The thing being summarised, not an action (“Verbal Ability”, not “Show Verbal Ability”).' },
  { title: 'Summary value', body: 'Optional 14/20 bold, tabular. The one number the student needs without opening the row.' },
  { title: 'Chevron', body: '16px down-chevron, slate 600 at rest, slate 900 on hover and open. Rotates 180° when open.' },
  { title: 'Panel', body: 'Slate 50, radius 12, padding 14 · 16, inset 22 so it lines up with the label. Directly under its trigger.' },
  { title: 'Divider', body: '1px slate 100 between rows of an accordion; none above the first row.' },
];

/* ---------- 02 Variants ---------- */
const typeChips = [
  { label: 'MCQ', value: '+1', marker: bar.mcq },
  { label: 'Coding', value: '+0', marker: bar.coding },
  { label: 'Fill in the blanks', value: '+1', marker: bar.fill },
];
const Variant = ({ title, boards, body, children }: { title: string; boards: string; body: string; children: ReactNode }) => (
  <div className={s.vCard}>
    <div className={s.vHead}><h3>{title}</h3><span>{boards}</span></div>
    <Stage cls={s.vStage}>{children}</Stage>
    <p className={s.vBody}>{body}</p>
  </div>
);

/* ---------- 03 States ---------- */
const stateRow = (state: 'hover' | 'focus' | undefined, open: boolean, disabled?: boolean) => (
  <div className={s.stateBox}>
    <Accordion
      open={open ? ['va'] : []}
      items={[{ id: 'va', label: 'Verbal Ability', value: 3, marker: disabled ? dot.va : dot.va, disabled, forceState: state, content: undefined }]}
    />
  </div>
);
const stateInline = (state: 'hover' | 'focus' | undefined, open: boolean, disabled?: boolean) => (
  <Disclosure label="Show the AI review" openLabel="Hide the AI review" open={open} disabled={disabled} forceState={state}>{null}</Disclosure>
);
const states: [string, ReactNode, ReactNode, string][] = [
  ['Collapsed', stateRow(undefined, false), stateInline(undefined, false), 'Default. Chevron points down, slate 600.'],
  ['Hover', stateRow('hover', false), stateInline('hover', false), 'Slate 50 behind the row (card: behind the header). Chevron goes slate 900. Hover devices only.'],
  ['Focused', stateRow('focus', false), stateInline('focus', false), '4px violet 200 ring on :focus-visible around the whole trigger.'],
  ['Expanded', stateRow(undefined, true), stateInline(undefined, true), 'Chevron rotates 180°; the panel opens below. Card and inline triggers change their words (“Hide details”).'],
  ['Disabled', stateRow(undefined, false, true), stateInline(undefined, false, true), 'Slate 400 label and marker, slate 300 chevron. Only when the content isn’t ready yet; say why next to it.'],
];

/* ---------- 05 Patterns ---------- */
const Pat = ({ title, body, children }: { title: string; body: string; children: ReactNode }) => (
  <div className={s.pat}>
    <Stage cls={s.patStage}>{children}</Stage>
    <h3 className={s.patTitle}>{title}</h3>
    <p className={s.foot}>{body}</p>
  </div>
);
const mark = (n: number, name: string, color: string, value: string) => (
  <div key={n} className={s.mRow}>
    <span className={s.mNum}>#{n}</span>
    <i className={s.bdDot} style={{ background: color }} />
    <span className={s.mText}><b>{name}</b><small>Question-level marking</small></span>
    <b className={s.mVal}>{value}</b>
  </div>
);
const doneItem = [{
  id: 'done',
  label: <span className={s.twoLine}><b>4 milestones completed</b><small>Setup · REPL · scripts · control flow</small></span>,
  icon: <span className={s.check}><Icon name="check" size="sm" /></span>,
  content: undefined as ReactNode,
}];
const faq = [
  { id: 'q1', label: <b className={s.faqQ}>Does the timer start right away?</b>, content: <span className={s.faqA}>No. It starts when you press Start after the instructions.</span> },
  { id: 'q2', label: <b className={s.faqQ}>Can I change my answers?</b>, content: <span className={s.faqA}>Yes, until you submit.</span> },
  { id: 'q3', label: <b className={s.faqQ}>What if I don’t do well?</b>, content: <span className={s.faqA}>You can retake it.</span> },
];

/* ---------- 06 Usage ---------- */
const Usage = ({ ok, note, children }: { ok: boolean; note: ReactNode; children: ReactNode }) => (
  <div className={s.uCell}>
    <div className={s.uWell}>{children}</div>
    <div className={`${s.uRule} ${ok ? s.uDo : s.uDont}`} />
    <p className={`${s.foot} ${s.uNote}`}><b className={ok ? s.okText : s.noText}>{ok ? 'Do.' : 'Don’t.'}</b> {note}</p>
  </div>
);
const Mini = ({ children, cls }: { children: ReactNode; cls?: string }) => <div className={`${s.mini} ${cls ?? ''}`}>{children}</div>;
const aiText = 'Strong on loops and conditions. Two answers missed edge cases with empty input; try the practice set on input checks.';
const staticRow = (label: string, value: number, color: string, chevron: boolean) => (
  <div key={label} className={s.sRow}>
    <i className={s.bdDot} style={{ background: color, width: 10, height: 10 }} />
    <span className={s.sLabel}>{label}</span>
    <b>{value}</b>
    {chevron ? <Icon name="chevron-down" size="sm" className={s.sChev} /> : <span className={s.sChev} />}
  </div>
);

/* ---------- 07 Placement ---------- */
const placement: { title: string; body: string }[] = [
  { title: 'Chevron on the right', body: 'Rows and cards: chevron at the trailing edge, after any value. Inline: right after the words. Never on the left.' },
  { title: 'Opens in place', body: 'The panel pushes the content below it down. No overlays, no jumping to the top of the page.' },
  { title: 'Several open at once', body: 'Opening one row doesn’t close the others. Use exclusive (one at a time) only when two open panels wouldn’t fit.' },
  { title: 'Start closed, with one exception', body: 'Everything starts closed, except the first FAQ question and any row the student opened before (kept per assessment).' },
  { title: 'Long panels scroll with the page', body: 'Don’t give a panel its own scroll. If it’s longer than a screen, it should be its own page or tab.' },
  { title: 'Mobile', body: 'Rows and cards keep their layout; card chips wrap under the title. Touch hit area ≥ 44, so inline triggers get padding.' },
];

/* ---------- 10 Tokens ---------- */
const sw = (hex: string) => <span className={s.swatch} style={{ background: hex }} />;
const val = (hex: string, text?: string) => <span className={s.valRow}>{sw(hex)}{text ?? hex}</span>;
type Tok = [string, ReactNode, ReactNode, ReactNode, ReactNode];
const tokenGroups: { group: string; rows: Tok[] }[] = [
  { group: 'Trigger', rows: [
    ['Label', '--disclosure-fg', '--text-primary', '--slate-900', val('#0F172A')],
    ['Value', '--disclosure-value-fg', '--text-primary', '--slate-900', val('#0F172A', '#0F172A · 700')],
    ['Chevron · rest', '--disclosure-chevron', '--text-secondary', '--slate-600', val('#475569', '#475569 · 16px')],
    ['Chevron · hover / open', '--disclosure-chevron-active', '--text-primary', '--slate-900', val('#0F172A')],
    ['Hover fill', '--disclosure-bg-hover', <>--bg-subtle-2 <New /></>, '--slate-50', val('#F8FAFC')],
    ['Inline / card trigger', '--disclosure-link-fg', '--action-primary', '--purple-500', val('#5E27F5', '#5E27F5 · 500')],
    ['Disabled', '--disclosure-fg-disabled · -chevron-disabled', <>--text-disabled · --icon-disabled <New /></>, '--slate-400 · --slate-300', val('#94A3B8', '#94A3B8 · slate 300 chevron')],
    ['Row height', '--disclosure-row-h', '--size-control-md', '--size-40', '40px'],
    ['Focus ring', '--disclosure-focus', '--shadow-focus-soft', '--shadow-ring-lilac', '0 0 0 4px #C4AEFF'],
  ] },
  { group: 'Panel', rows: [
    ['Fill', '--disclosure-panel-bg', <>--bg-subtle-2 <New /></>, '--slate-50', val('#F8FAFC')],
    ['Radius · padding', '--disclosure-panel-radius · -panel-pad-*', <>--radius-disc-panel <New /> · --space-card-gap</>, <>--radius-12 <New /> · --space-4</>, '12 · 14 16'],
    ['Inset (row)', '--disclosure-panel-inset', <>--size-disclosure-inset <New /></>, '--size-22', '22px (marker + gap)'],
    ['Caption', '--disclosure-panel-caption', '--text-secondary', '--slate-600', '12/16 · 500'],
  ] },
  { group: 'Container', rows: [
    ['Row divider', '--disclosure-divider', <>--border-faint <New /></>, '--slate-100', val('#F1F5F9')],
    ['Card border · radius', '--disclosure-card-border · -card-radius', <>--border-subtle · --radius-disc-card <New /></>, <>--slate-200 · --radius-16 <New /></>, val('#E2E8F0', '#E2E8F0 · 16px')],
    ['Card divider', '--disclosure-card-divider', '--border-subtle', '--slate-200', val('#E2E8F0')],
  ] },
  { group: 'Motion', rows: [
    ['Chevron · panel', '--disclosure-duration · -easing', '--motion-duration-base · --motion-easing-standard', '--duration-200 · --easing-standard', 'rotate 180° · height + opacity'],
  ] },
];

export function DisclosureGuidelines() {
  return (
    <div className={s.page}>
      <header className={s.hero}>
        <p className={s.eyebrow}>Design system v1.1 · 02 Components · Gateway</p>
        <h1 className={s.title}>Disclosure / Accordion</h1>
        <div className={s.heroRow}>
          <p className={s.lead}>Three variants, five states. A disclosure hides detail behind a summary the student can open in place; an accordion is a list of them. Used for the marking scheme, the question distribution breakdown and the AI review. Anatomy, states, patterns, usage, accessibility and tokens on one page.</p>
          <p className={s.meta}>From boards 13, 14, 18–21 · 14 Dec 2026 · Proposed</p>
        </div>
      </header>

      <Section n="01" title="Anatomy" lead="A trigger that summarises, a chevron that says it opens, and the panel it reveals in place.">
        <AnatomyFigure />
        <ol className={s.legend3}>
          {parts.map((p, i) => (
            <li key={p.title}><span className={s.pnumLight}>{i + 1}</span><div><h3>{p.title}</h3><p>{p.body}</p></div></li>
          ))}
        </ol>
      </Section>

      <Section n="02" title="Variants" lead="Same behaviour and keyboard model in all three. Pick by how much is hidden and where it sits.">
        <div className={s.cards3}>
          <Variant title="Card" boards="Boards 20, 21 · marking scheme" body="A whole card that opens. The summary shows enough to decide (types and marks); the trigger says “View details” / “Hide details”.">
            <div className={s.vFit}><DisclosureCard title="4 question types" meta="No marks lost for wrong answers" chips={typeChips}>{null}</DisclosureCard></div>
          </Variant>
          <Variant title="Row accordion" boards="Boards 19–21 · question distribution" body="A list of rows, each opening its own breakdown. Any number open at once. 40 tall rows, chevron on the right.">
            <Frame><Accordion items={plainRows()} /></Frame>
          </Variant>
          <Variant title="Inline" boards="Boards 13, 14 · AI review, done milestones" body="A text button that reveals one extra block under the content: an explanation, the AI review, a collapsed list.">
            <Frame>
              <p className={s.inlineText}>+3 PRS for today’s coding quiz.</p>
              <Disclosure label="Show the AI review" openLabel="Hide the AI review">{aiText}</Disclosure>
            </Frame>
          </Variant>
        </div>
      </Section>

      <Section n="03" title="States" lead="Five states, the same in every variant. The chevron and the words change; the row never moves or resizes.">
        <Table
          head={['State', 'Row accordion', 'Inline', 'What changes']}
          cls={s.stateTable}
          rows={states.map(([name, row, inline, what]) => [<b key="n">{name}</b>, row, inline, what])}
        />
      </Section>

      <Section n="04" title="Size & spacing" lead="One size per variant. The panel always sits directly under its trigger, never in a separate place.">
        <Table
          head={['Variant', 'Trigger', 'Type', 'Chevron', 'Panel', 'Container']}
          rows={[
            [<b key="v">Card</b>, 'Header padding 18 · 24', '15/20 bold title · 13/18 meta', '18px · purple 500 with words', 'Padding 4 · 24 · 24, divider above', 'Radius 16, slate 200 border'],
            [<b key="v">Row accordion</b>, '40 tall (10 · 20 · 10)', '14/20 regular · 14/20 bold value', '16px · slate 600', 'Slate 50, radius 12, pad 14 · 16, inset 22', '1px slate 100 between rows'],
            [<b key="v">Inline</b>, '24 tall, 44 hit area on touch', '14/20 medium, purple 500', '16px · purple 500', 'Slate 50, radius 12, pad 12 · 14, 10 above', 'None'],
          ]}
        />
      </Section>

      <Section n="05" title="Patterns" lead="The four shapes the Assessment and Plan screens need.">
        <div className={s.cards2}>
          <Pat title="Card that opens in place" body="Boards 20 and 21, marking scheme. The chips answer the common question; the rows answer the detailed one.">
            <div className={s.vFit}>
              <DisclosureCard title="4 question types" meta="No marks lost for wrong answers" chips={typeChips} defaultOpen>
                <div className={s.marks}>
                  {mark(1, 'MCQ', bar.mcq, '+1')}
                  {mark(2, 'Coding', bar.coding, '+0')}
                  {mark(3, 'Fill in the blanks', bar.fill, '+1')}
                </div>
              </DisclosureCard>
            </div>
          </Pat>
          <Pat title="Legend that explains a chart" body="Question distribution. Each legend row opens the breakdown of its slice; several can be open together.">
            <Frame><Accordion defaultOpen={['qa', 'va']} items={distItems({ small: true })} /></Frame>
          </Pat>
          <Pat title="Collapsed done items" body="Board 14. Done milestones fold into one row so the current step stays in view; it opens in place.">
            <Frame cls={s.done}><Accordion items={doneItem} /></Frame>
          </Pat>
          <Pat title="FAQ that grows" body="Proposal for “Before you begin” once it has more than three questions: questions as rows, first one open.">
            <Frame cls={s.faq}><p className={s.eyebrow2}>Before you begin</p><Accordion defaultOpen={['q1']} items={faq} /></Frame>
          </Pat>
        </div>
      </Section>

      <Section n="06" title="Usage guidelines" lead="Five do/don’t pairs from the Assessment and Plan screens.">
        <div className={s.usageGrid}>
          <Usage ok note="Summary in the row: label and the number that matters."><Mini cls={s.miniWide}><Accordion items={plainRows().slice(0, 3)} /></Mini></Usage>
          <Usage ok={false} note="“More” with nothing to say what’s behind it."><Mini><Disclosure label="More" openLabel="More">{null}</Disclosure></Mini></Usage>
          <Usage ok note="Rules the student must read stay visible."><Mini><b className={s.miniTitle}>Timer starts after the instructions</b><span className={s.miniSub}>10 minutes · 2 attempts · not proctored</span></Mini></Usage>
          <Usage ok={false} note="Hiding instructions they need before starting."><Mini><span className={s.hideRow}><b className={s.miniTitle}>Instructions</b><Icon name="chevron-down" size="sm" /></span><span className={s.miniCap}>Timer, attempts and proctoring rules</span></Mini></Usage>
          <Usage ok note="Words that flip: “Show …” / “Hide …”."><Mini><Disclosure label="Show the AI review" openLabel="Hide the AI review" defaultOpen>{aiText}</Disclosure></Mini></Usage>
          <Usage ok={false} note="“View details” still showing when the details are open."><Mini><Disclosure label="View details" openLabel="View details" defaultOpen>{aiText}</Disclosure></Mini></Usage>
          <Usage ok note="One level deep. Need more? Link to a page."><Mini><Accordion defaultOpen={['qa']} items={distItems({ small: true }).slice(0, 2)} /></Mini></Usage>
          <Usage ok={false} note="Accordions inside accordions; students lose their place.">
            <Mini cls={s.nest}>
              <span className={s.hideRow}><b className={s.miniTitle}>Subjects</b><Icon name="chevron-up" size="sm" /></span>
              <span className={`${s.hideRow} ${s.l2}`}>Verbal Ability<Icon name="chevron-up" size="sm" /></span>
              <span className={`${s.hideRow} ${s.l3}`}>MCQ<Icon name="chevron-down" size="sm" /></span>
            </Mini>
          </Usage>
          <Usage ok note="A chevron on every row that opens."><Mini cls={s.miniWide}><Accordion items={plainRows().slice(0, 3)} /></Mini></Usage>
          <Usage ok={false} note="Rows that open with no chevron; nobody knows they can."><Mini cls={s.miniWide}>{staticRow('Verbal Ability', 3, 'transparent', false)}{staticRow('Data Interpretation', 2, 'transparent', false)}</Mini></Usage>
        </div>
      </Section>

      <Section n="07" title="Placement & layout" lead="Where disclosures sit, and how they hold up when the space changes.">
        <div className={s.cards3}>
          {placement.map((p, i) => (
            <div key={p.title} className={s.pCard}>
              <span className={s.pnumLight}>{i + 1}</span>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section n="08" title="Accessibility & behaviour" lead="Keyboard, screen reader, touch. Follows the WAI-ARIA disclosure and accordion patterns.">
        <Table
          head={['Topic', 'Rule']}
          rows={[
            [<b key="t">Element</b>, <>A <Code>&lt;button&gt;</Code> with <Code>aria-expanded</Code> and <Code>aria-controls</Code> pointing to the panel. Native <Code>&lt;details&gt;/&lt;summary&gt;</Code> is fine for static content.</>],
            [<b key="t">Heading</b>, <>In an accordion, wrap each trigger in a heading at the right level ( <Code>&lt;h3&gt;</Code> ) so screen-reader users can jump between rows.</>],
            [<b key="t">One interactive thing</b>, 'The trigger contains no links or buttons of its own. The card’s chips are text, not filters, so the whole header can be one button.'],
            [<b key="t">Keyboard</b>, 'Tab reaches each trigger; Enter and Space toggle. Focus stays on the trigger after opening. Optional: ↑ ↓ move between rows, Home / End to the ends.'],
            [<b key="t">Name</b>, 'The trigger’s words are its name: “Verbal Ability, 3”. The chevron is aria-hidden; don’t add “expand” to the label, aria-expanded says it.'],
            [<b key="t">Target size</b>, 'Rows 40 tall (≥ 24, WCAG 2.5.8); inline triggers padded to 44 on touch.'],
            [<b key="t">Contrast</b>, 'Label slate 900 17.9:1, chevron slate 600 7.58:1 (needs 3:1), inline trigger purple 500 6.81:1, disabled slate 400 2.56:1 (exempt).'],
            [<b key="t">Motion</b>, 'Chevron rotates and the panel’s height and opacity ease over 200ms standard ease. With reduced motion the panel just appears.'],
            [<b key="t">Find in page</b>, <>Use <Code>hidden=&quot;until-found&quot;</Code> on closed panels where supported, so Ctrl+F can open them.</>],
          ]}
        />
      </Section>

      <Section n="09" title="Against Gateway foundations" lead="What the source boards do differently, and what this spec settles on.">
        <div className={s.cards3}>
          <Note warn title="“View details” never changes">Boards 20 and 21 keep “View details” when the marking scheme is open. The trigger now flips to “Hide details” so its words match its state.</Note>
          <Note warn title="600 weight">“View details” and “By question type” use 600. Here: trigger 500, panel caption 500, values 700.</Note>
          <Note warn title="Chevron in slate 500">The legend chevron is #64748B; Gateway icons at rest are slate 600 #475569. Changed so it matches Tabs and Side nav.</Note>
          <Note warn title="No motion today">The chevron flips instantly and the panel pops in. Add the 200ms ease (with the reduced-motion fallback) when it’s built.</Note>
          <Note warn title="No hover or focus">The summary rows have no hover fill and rely on the browser’s focus ring. Spec adds slate 50 hover and the 4px violet 200 ring.</Note>
          <Note warn title="Two purples">“View details” uses violet 500 #5B47FF; this spec uses purple 500 #5E27F5, like the other Gateway components.</Note>
        </div>
      </Section>

      <Section n="10" title="Tokens" lead="Component → semantic → primitive. NEW: added for Disclosure. Text, icon and focus tokens are shared with Tabs, Checkbox and Stepper.">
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
        <p className={s.foot}>Story IDs when built: <Code>gateway-components-disclosure--guidelines</Code>, <Code>--playground</Code>. Inventory row A-P16 on the SkillWiz AI Learn sheet.</p>
      </Section>
      <Section n="11" title="Spec for code" lead="Machine-readable version of this page. Engineers and code assistants read this first: where the source is, copy-paste code, and every prop."><DisclosureSpec /></Section>
    </div>
  );
}

