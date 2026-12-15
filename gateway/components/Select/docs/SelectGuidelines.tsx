import { Fragment, type ReactNode } from 'react';
import { Icon } from '../../Icon';
import { Tabs } from '../../Tabs';
import { Select, SelectMenu, type SelectOption } from '../Select';
import s from './SelectGuidelines.module.css';
import { SelectSpec } from './SelectSpec';

/* The Select page, written from the PDF: same sections, numbers, wording and order. */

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

const Note = ({ title, children }: { title: string; children: ReactNode }) => (
  <div className={`${s.note} ${s.warn}`}><h3>{title}</h3><p>{children}</p></div>
);

const Stage = ({ children, cls }: { children: ReactNode; cls?: string }) => <div className={`${s.stage} ${s.dots} ${cls ?? ''}`}>{children}</div>;
const noop = () => {};

/* ---------- data ---------- */
const sortOptions: SelectOption[] = [
  { value: 'newest', label: 'Newest' }, { value: 'oldest', label: 'Oldest' }, { value: 'shortest', label: 'Shortest first' }, { value: 'most', label: 'Most questions' },
];
const subjectOptions: SelectOption[] = [
  { value: 'all', label: 'All subjects', count: 58 }, { value: 'ai', label: 'Artificial Intelligence', count: 4 }, { value: 'coding', label: 'Basic Coding', count: 9 },
  { value: 'calc', label: 'Calculus 1', count: 6 }, { value: 'ds', label: 'Data Structure', count: 7 },
];
const pillSubject: SelectOption[] = [{ value: 'all', label: 'All' }, { value: 'calc', label: 'Calculus 1' }];
const locationOptions: SelectOption[] = [
  { value: 'lpu', label: 'LPU · Jalandhar', meta: 'Campus' }, { value: 'online', label: 'LPU · Online', meta: 'Remote' }, { value: 'home', label: 'Home' },
];
const barOne: SelectOption[] = [{ value: 'lpu', label: 'LPU · Jalandhar' }];
const roleOptions: SelectOption[] = [{ value: 'swe', label: 'Software engineer' }];
const typeOptions: SelectOption[] = [{ value: 'startup', label: 'Startup' }];
const studyOptions: SelectOption[] = [{ value: '45', label: '45 minutes' }];
const keyOption: SelectOption[] = [{ value: 'k', label: 'default_location' }];
const viewOptions: SelectOption[] = [{ value: 'subject', label: 'By subject' }, { value: 'category', label: 'By category' }];

const PillSubject = (p: { value?: string; force?: 'hover' | 'focus' | 'open'; disabled?: boolean; clear?: boolean }) => (
  <Select variant="pill" prefix="Subject:" options={pillSubject} value={p.value ?? 'all'} neutralValue={p.clear === false ? undefined : 'all'} forceState={p.force} disabled={p.disabled} onChange={noop} />
);
const Bar = (p: { force?: 'hover' | 'focus' | 'open'; disabled?: boolean }) => <Select variant="bar" options={barOne} value="lpu" forceState={p.force} disabled={p.disabled} onChange={noop} />;
const Field = (p: { force?: 'hover' | 'focus' | 'open'; disabled?: boolean; error?: string; value?: string }) => (
  <Select variant="field" label="Target role" options={roleOptions} value={p.value} placeholder="Choose a role" forceState={p.force} disabled={p.disabled} error={p.error} onChange={noop} />
);

/* ---------- 01 Anatomy ---------- */
type Pin = { n: number; px: number; py: number; label: string; lx: number; dx: number; right?: boolean };
const pins: Pin[] = [
  { n: 2, px: 46, py: 58, label: '13/16 · 400 · slate 600', lx: 63, dx: 446 },
  { n: 1, px: 46, py: 100, label: '36 tall · pill · slate 300', lx: 63, dx: 385 },
  { n: 6, px: 46, py: 317, label: '36 · radius 10 · slate 100', lx: 63, dx: 397 },
  { n: 5, px: 46, py: 382, label: 'radius 16 · pad 6 · shadow', lx: 63, dx: 385 },
  { n: 3, px: 1122, py: 58, label: '13/16 · 500 · slate 900', lx: 0, dx: 536, right: true },
  { n: 4, px: 1122, py: 85, label: '16 · flips when open', lx: 0, dx: 608, right: true },
  { n: 7, px: 1122, py: 169, label: 'check · purple 500', lx: 0, dx: 769, right: true },
];
function AnatomyFigure() {
  return (
    <div className={`${s.anatomy} ${s.dots}`}>
      <div className={s.aSel}>
        <div className={s.zoom}>
          <Select variant="pill" prefix="Sort:" options={sortOptions} value="newest" defaultOpen defaultActive="shortest" onChange={noop} />
        </div>
      </div>
      {pins.map((p) => {
        const lo = Math.min(p.px, p.dx), w = Math.abs(p.px - p.dx);
        return (
          <Fragment key={p.n}>
            <i className={s.aLeader} style={{ left: lo, top: p.py, width: w }} />
            <i className={s.aDot} style={{ left: p.dx - 3, top: p.py - 3 }} />
            <span className={s.aPin} style={{ left: p.px - 12, top: p.py - 12 }}>{p.n}</span>
            <span className={s.aLabel} style={p.right ? { right: 1312 - p.px + 24, top: p.py - 20, textAlign: 'right' } : { left: p.lx + 4, top: p.py - 20 }}>{p.label}</span>
          </Fragment>
        );
      })}
      <p className={s.aCaption}>Shown at 2× · pill select open, “Shortest first” under the pointer. Purple = parts.</p>
    </div>
  );
}
const parts: { title: string; body: ReactNode }[] = [
  { title: 'Trigger', body: 'A button, 36 tall, pill radius, 1px slate 300 border. Opens the menu below it.' },
  { title: 'Prefix', body: 'What is being chosen, in slate 600 regular (“Sort:”, “Subject:”). Pill variant only; fields use a label above.' },
  { title: 'Value', body: 'The current choice, slate 900 medium. Never empty: “All” or the default is a value too.' },
  { title: 'Chevron', body: '16px, slate 600 at rest, slate 900 on hover and open. Flips 180° while the menu is open.' },
  { title: 'Menu', body: 'White, radius 16, padding 6, 1px slate 200 and the popover shadow. 8 below the trigger, at least its width.' },
  { title: 'Option', body: '36 tall, radius 10, 14/20 regular. Slate 100 behind the option under the pointer or the keyboard.' },
  { title: 'Selected mark', body: 'Purple 500 check on the right, label in violet 800 medium. The check, not the colour, says which one.' },
];

/* ---------- 02 Variants ---------- */
const Variant = ({ title, boards, body, children }: { title: string; boards: string; body: string; children: ReactNode }) => (
  <div className={s.vCard}>
    <div className={s.vHead}><h3>{title}</h3><span>{boards}</span></div>
    <Stage cls={s.vStage}>{children}</Stage>
    <p className={s.vBody}>{body}</p>
  </div>
);

/* ---------- 03 States ---------- */
const dash = <span key="d">—</span>;
const states: [string, ReactNode, ReactNode, ReactNode, string][] = [
  ['Default', <PillSubject key="p" />, <Bar key="b" />, <Field key="f" />, 'Slate 300 border, white. Showing the default value (“All”, “Newest”).'],
  ['Hover', <PillSubject key="p" force="hover" />, <Bar key="b" force="hover" />, <Field key="f" force="hover" />, 'Slate 50 fill, slate 400 border, chevron slate 900. Hover devices only.'],
  ['Focused', <PillSubject key="p" force="focus" />, <Bar key="b" force="focus" />, <Field key="f" force="focus" />, '4px violet 200 ring on :focus-visible.'],
  ['Open', <PillSubject key="p" force="open" />, <Bar key="b" force="open" />, <Field key="f" force="open" value="swe" />, 'Purple 500 border, chevron flipped, menu below.'],
  ['Applied', <PillSubject key="p" value="calc" />, dash, dash, 'A value other than the default: violet 50 fill, purple 500 border, violet 800 text, and a clear (×) button. Says “this list is filtered”.'],
  ['Disabled', <PillSubject key="p" disabled />, <Bar key="b" disabled />, <Field key="f" disabled />, 'Slate 50, slate 200 border, slate 400 text. Only while the list it filters is loading.'],
  ['Error', dash, dash, <Field key="f" error="Pick a role to build your plan" />, 'Field only: red 600 border and a message under it with an icon.'],
];

/* ---------- 04 Menu ---------- */
const MenuCard = ({ title, body, children }: { title: string; body: string; children: ReactNode }) => (
  <div className={s.mCard}>
    <Stage cls={s.mStage}><div className={s.mFit}>{children}</div></Stage>
    <h3 className={s.mTitle}>{title}</h3>
    <p className={s.foot}>{body}</p>
  </div>
);
const sw = (hex: string) => <span className={s.swatch} style={{ background: hex }} />;
const val = (hex: string, text?: string) => <span className={s.valRow}>{sw(hex)}{text ?? hex}</span>;

/* ---------- 06 Patterns ---------- */
const Pat = ({ title, body, children, cls }: { title: string; body: string; children: ReactNode; cls?: string }) => (
  <div className={s.pat}>
    <Stage cls={`${s.patStage} ${cls ?? ''}`}>{children}</Stage>
    <h3 className={s.patTitle}>{title}</h3>
    <p className={s.foot}>{body}</p>
  </div>
);
const Chip = ({ label, count, on }: { label: string; count: number; on?: boolean }) => (
  <span className={s.chip} data-on={on || undefined}>{label}<b>{count}</b></span>
);

/* ---------- 07 Usage ---------- */
const Usage = ({ ok, note, children }: { ok: boolean; note: ReactNode; children: ReactNode }) => (
  <div className={s.uCell}>
    <div className={s.uWell}>{children}</div>
    <div className={`${s.uRule} ${ok ? s.uDo : s.uDont}`} />
    <p className={`${s.foot} ${s.uNote}`}><b className={ok ? s.okText : s.noText}>{ok ? 'Do.' : 'Don’t.'}</b> {note}</p>
  </div>
);

/* ---------- 08 Placement ---------- */
const placement: { title: string; body: string }[] = [
  { title: 'Menu below, left-aligned', body: 'The menu opens 8 below the trigger, left edges lined up. In the top bar it right-aligns, so it doesn’t run off the screen.' },
  { title: 'Flips when there’s no room', body: 'Near the bottom of the window the menu opens above. It never covers its own trigger.' },
  { title: 'Width', body: 'At least the trigger’s width, 220–320. Long options truncate with an ellipsis and a tooltip; the menu doesn’t grow past 320.' },
  { title: 'Filters sit together', body: 'Pill selects go after the chips, 8 apart, right-aligned on the filter row. Order: what (Subject), then how (Sort).' },
  { title: 'Choosing applies at once', body: 'Pill and top bar selects apply when an option is picked; no Apply button. Field selects save with their form.' },
  { title: 'Mobile', body: 'Under 600px the menu opens as a bottom sheet (Popover board 29) with 48 tall options. Pills keep their size; the filter row scrolls.' },
];

/* ---------- 11 Tokens ---------- */
type Tok = [string, ReactNode, ReactNode, ReactNode, ReactNode];
const tokenGroups: { group: string; rows: Tok[] }[] = [
  { group: 'Trigger', rows: [
    ['Fill · hover · disabled', '--select-bg · -bg-hover · -bg-disabled', <>--bg-surface · --bg-subtle-2 · --bg-canvas</>, '--slate-0 · 50 · 50', val('#FFFFFF', '#FFFFFF · #F8FAFC')],
    ['Border', '--select-border', '--border-default', '--slate-300', val('#CBD5E1')],
    ['Border · hover', '--select-border-hover', <>--border-strong <New /></>, '--slate-400', val('#94A3B8')],
    ['Border · open', '--select-border-open', '--action-primary', '--purple-500', val('#5E27F5')],
    ['Border · top bar', <>--select-border-quiet <New /></>, '--border-subtle', '--slate-200', val('#E2E8F0')],
    ['Prefix · value', '--select-prefix-fg · -value-fg', '--text-secondary · --text-primary', '--slate-600 · 900', val('#475569', '#475569 · #0F172A')],
    ['Chevron', '--select-chevron', '--text-secondary', '--slate-600', val('#475569')],
    ['Height · pill / top bar / field', <>--select-h-* <New /></>, <>--size-control-sm · -xs <New /> · -lg</>, '--size-36 · 32 · 44', '36 · 32 · 44'],
    ['Focus ring', '--select-focus', '--shadow-focus-soft', '--shadow-ring-lilac', '0 0 0 4px #C4AEFF'],
  ] },
  { group: 'Applied', rows: [
    ['Fill', <>--select-applied-bg <New /></>, '--bg-brand-wash-light', '--purple-50', val('#F5F1FF')],
    ['Border', '--select-applied-border', '--action-primary', '--purple-500', val('#5E27F5')],
    ['Text · chevron · clear', '--select-applied-fg', '--text-on-brand-subtle', '--violet-800', val('#3A23B3')],
  ] },
  { group: 'Field', rows: [
    ['Radius', '--select-field-radius', <>--radius-select-field <New /></>, <>--radius-12</>, '12px'],
    ['Placeholder', '--select-placeholder', '--text-muted', '--slate-500', val('#64748B')],
    ['Error border · text', '--select-error-*', '--status-error-fill · -text', '--red-600 · 700', val('#DC2626', '#DC2626 · #B91C1C')],
  ] },
  { group: 'Menu', rows: [
    ['Surface', '--select-menu-bg · -border · -shadow', '--bg-surface · --border-subtle · --shadow-popover', '--slate-0 · 200', val('#FFFFFF', '#FFFFFF · #E2E8F0')],
    ['Radius · padding', '--select-menu-radius · -pad', <>--radius-select-menu · --space-inset-xs <New /></>, '--radius-16 · --space-1-5', '16 · 6'],
    ['Option · active', '--select-option-bg-active', '--bg-hover', '--slate-100', val('#F1F5F9', '#F1F5F9 · radius 10')],
    ['Option · selected', '--select-option-fg-selected · -check', '--text-on-brand-subtle · --action-primary', '--violet-800 · --purple-500', val('#3A23B3', '#3A23B3 · #5E27F5')],
    ['Motion', '--select-duration · -easing', '--motion-duration-quick · --motion-easing-enter', '--duration-150 · --easing-enter', '150ms · 4px'],
  ] },
];

export function SelectGuidelines() {
  return (
    <div className={s.page}>
      <header className={s.hero}>
        <p className={s.eyebrow}>Design system v1.1 · 02 Components · Gateway</p>
        <h1 className={s.title}>Select</h1>
        <div className={s.heroRow}>
          <p className={s.lead}>Three variants, seven states. A select picks one value from a list that opens below it: a filter on a list page, the student’s location in the top bar, a field in a form. Anatomy, states, menu, patterns, usage, accessibility and tokens on one page.</p>
          <p className={s.meta}>From boards 17, 17a–c and 28 · 14 Dec 2026 · Proposed</p>
        </div>
      </header>

      <Section n="01" title="Anatomy" lead="A trigger that shows the current value, and a menu of options that opens under it.">
        <AnatomyFigure />
        <ol className={s.legend3}>
          {parts.map((p, i) => <li key={p.title}><span className={s.pnumLight}>{i + 1}</span><div><h3>{p.title}</h3><p>{p.body}</p></div></li>)}
        </ol>
      </Section>

      <Section n="02" title="Variants" lead="Same menu, keyboard and states in all three. Pick by where the select sits.">
        <div className={s.cards3}>
          <Variant title="Pill filter" boards="Boards 17, 17a–c · Subject, Sort" body="Filters and sorts a list on the same page. Sits right of the filter chips. 36 tall, prefix + value, 13px.">
            <div className={s.row}><PillSubject /><Select variant="pill" prefix="Sort:" options={sortOptions} value="newest" onChange={noop} /></div>
          </Variant>
          <Variant title="Top bar" boards="Board 28 · Location" body="A setting the whole app uses. Leading icon, no prefix, 32 tall to sit with the 37 search field; quieter slate 200 border."><Bar /></Variant>
          <Variant title="Field" boards="Proposal · Goal builder, profile" body="Inside a form, with a label above, helper or error below. 44 tall, radius 12, 14px. Has an error state; the others don’t.">
            <div className={s.fieldFit}><Select variant="field" label="Target role" options={roleOptions} value="swe" helper="We’ll plan your phases around it." onChange={noop} /></div>
          </Variant>
        </div>
      </Section>

      <Section n="03" title="States" lead="Seven states. Applied is the one the boards are missing: a filter that is on must look different from one that is off.">
        <Table head={['State', 'Pill filter', 'Top bar', 'Field', 'What changes']} cls={s.stateTable} rows={states.map(([n, a, b, c, d]) => [<b key="n">{n}</b>, a, b, c, d])} />
      </Section>

      <Section n="04" title="Menu" lead="The list that opens. Shared with the Popover listbox (board 29): same surface, radius and shadow.">
        <div className={s.cards4}>
          <MenuCard title="Short list" body="Up to 7 options: just the list. Sort, attempts, time."><SelectMenu options={sortOptions} value="newest" idPrefix="m1" /></MenuCard>
          <MenuCard title="Long list with search" body="Over 7 options: a search field on top and counts on the right. The 58 subjects need it."><SelectMenu options={subjectOptions} value="all" activeValue="coding" idPrefix="m2" search={{ value: '', placeholder: 'Search subjects' }} /></MenuCard>
          <MenuCard title="No match" body="Says what found nothing and offers a way out; never an empty white box."><SelectMenu options={[]} idPrefix="m3" search={{ value: 'quantum', placeholder: 'Search subjects' }} noMatch={(q) => <p>No subjects match “{q}”.</p>} onClearSearch={noop} /></MenuCard>
          <MenuCard title="Loading" body="Three skeleton rows after 300 ms if options come from the server. Locations do; Sort doesn’t."><SelectMenu options={[]} loading idPrefix="m4" /></MenuCard>
        </div>
        <Table
          head={['Option state', 'Fill', 'Label', 'Mark']}
          rows={[
            [<b key="s">Default</b>, 'White', 'Slate 900, 400', 'None'],
            [<b key="s">Active</b>, val('#F1F5F9', '#F1F5F9'), 'Slate 900, 400', 'None'],
            [<b key="s">Selected</b>, 'White (slate 100 when active)', val('#3A23B3', '#3A23B3 500'), 'Purple 500 check'],
            [<b key="s">Disabled</b>, 'White', val('#94A3B8', '#94A3B8 400, with the reason as meta (“Opens 12 Dec”)'), 'None'],
          ]}
        />
      </Section>

      <Section n="05" title="Size & spacing" lead="One height per variant. The menu is the same for all three.">
        <Table
          head={['Variant', 'Height', 'Type', 'Icon', 'Padding', 'Shape']}
          rows={[
            [<b key="v">Pill filter</b>, '36', '13/16 · 400 prefix, 500 value', '16px', '0 12 0 16 · gap 6', 'Pill · 1px slate 300'],
            [<b key="v">Top bar</b>, '32 (hit area 44 on touch)', '13/16 · 500', '14px · 14px pin', '0 12 · gap 8', 'Pill · 1px slate 200'],
            [<b key="v">Field</b>, '44', '14/20 · 400; label 13/16 · 500', '18px', '0 12 0 14', 'Radius 12 · 1px slate 300'],
            [<b key="v">Menu</b>, 'Options 36, max 8 visible then scroll', '14/20', '16px check', 'Padding 6 · 8 below trigger', 'Radius 16 · width ≥ trigger, 220–320'],
          ]}
        />
      </Section>

      <Section n="06" title="Patterns" lead="The four shapes the Assessment, top bar and Plan screens need.">
        <div className={s.cards2}>
          <Pat title="Filter bar on a list" body="Boards 17, 17a–c. Chips switch the type; selects narrow by subject and order. An applied subject shows its clear button.">
            <div className={s.bar}>
              <Chip label="All" count={24} on /><Chip label="Practice" count={18} /><Chip label="Exams" count={6} />
              <PillSubject value="calc" /><Select variant="pill" prefix="Sort:" options={sortOptions} value="newest" onChange={noop} />
            </div>
          </Pat>
          <Pat title="Top bar location" body="Board 28. The menu right-aligns under the pill, 280 wide, with a small header. Shows a real place name, never the key." cls={s.patTall}>
            <div className={s.topbar}>
              <span className={s.searchBlob} />
              <Select variant="bar" options={locationOptions} value="lpu" defaultOpen menuHeader="Your locations" onChange={noop} />
            </div>
          </Pat>
          <Pat title="Form fields" body="Goal builder and profile (proposal). Label above, helper or error below; the error says what to do.">
            <div className={s.formCard}>
              <Select variant="field" label="Target role" options={roleOptions} value="swe" onChange={noop} />
              <Select variant="field" label="Company type" options={typeOptions} placeholder="Choose a type" error="Pick a company type" onChange={noop} />
              <Select variant="field" label="Daily study time" options={studyOptions} value="45" helper="You can change it any time." onChange={noop} />
            </div>
          </Pat>
          <Pat title="Filtered to nothing" body="When a select leaves the list empty, the empty state names the filter and offers to clear it.">
            <div className={s.formCard}>
              <div className={s.row}><PillSubject value="calc" /><Select variant="pill" prefix="Sort:" options={sortOptions} value="newest" onChange={noop} /></div>
              <p className={s.emptyTitle}>No exams in Calculus 1</p>
              <p className={s.emptyText}>Try another subject or clear the filter.</p>
              <button type="button" className={s.link}>Clear filters</button>
            </div>
          </Pat>
        </div>
      </Section>

      <Section n="07" title="Usage guidelines" lead="Five do/don’t pairs from the Assessment, top bar and Plan screens.">
        <div className={s.usageGrid}>
          <Usage ok note="An applied filter looks applied, with a way to clear it."><PillSubject value="calc" /></Usage>
          <Usage ok={false} note="Same look for “All” and “Calculus 1”."><PillSubject value="calc" clear={false} /></Usage>
          <Usage ok note="Two options, both short: a segmented toggle (Tabs)."><Tabs label="View" variant="segmented" items={[{ id: 'subject', label: 'By subject' }, { id: 'category', label: 'By category' }]} /></Usage>
          <Usage ok={false} note="A select hiding the only other choice."><Select variant="pill" prefix="View:" options={viewOptions} value="subject" onChange={noop} /></Usage>
          <Usage ok note="Search when the list runs long."><div className={s.uMenu}><SelectMenu options={subjectOptions.slice(0, 3)} value="all" idPrefix="u1" search={{ value: '', placeholder: 'Search subjects' }} /></div></Usage>
          <Usage ok={false} note="58 subjects to scroll past."><div className={`${s.uMenu} ${s.uClip}`}><SelectMenu options={[{ value: 'all', label: 'All subjects' }, { value: 'ai', label: 'Artificial Intelligence' }, { value: 'coding', label: 'Basic Coding' }, { value: 'calc', label: 'Calculus 1' }]} value="all" idPrefix="u2" /></div></Usage>
          <Usage ok note="The place the student picked, in words."><Bar /></Usage>
          <Usage ok={false} note="A raw key from the code."><Select variant="bar" options={keyOption} value="k" onChange={noop} /></Usage>
          <Usage ok note="Errors say what to do, under the field."><div className={s.uField}><Select variant="field" label="Company type" options={typeOptions} placeholder="Choose a type" error="Pick a company type" onChange={noop} /></div></Usage>
          <Usage ok={false} note="“Invalid input” tells the student nothing."><div className={s.uField}><Select variant="field" label="Company type" options={typeOptions} placeholder="Choose a type" error="Invalid input" onChange={noop} /></div></Usage>
        </div>
      </Section>

      <Section n="08" title="Placement & layout" lead="Where selects sit, and how the menu behaves at the edges.">
        <div className={s.cards3}>
          {placement.map((p, i) => (
            <div key={p.title} className={s.pCard}><span className={s.pnumLight}>{i + 1}</span><h3>{p.title}</h3><p>{p.body}</p></div>
          ))}
        </div>
      </Section>

      <Section n="09" title="Accessibility & behaviour" lead="Keyboard, screen reader, touch. Follows the WAI-ARIA select-only combobox / listbox pattern.">
        <Table
          head={['Topic', 'Rule']}
          rows={[
            [<b key="t">Roles</b>, <>Trigger: <Code>&lt;button aria-haspopup=&quot;listbox&quot; aria-expanded&gt;</Code> ; menu <Code>role=&quot;listbox&quot;</Code> ; options <Code>role=&quot;option&quot;</Code> with <Code>aria-selected</Code> . With search: the input is the <Code>role=&quot;combobox&quot;</Code> and owns the listbox.</>],
            [<b key="t">Name</b>, 'Prefix + value is the accessible name: “Subject: Calculus 1”. Fields use their visible label, plus the value.'],
            [<b key="t">Keyboard</b>, 'Enter, Space or ↓ opens and puts focus on the selected option. ↑ ↓ move, Home / End jump, typing a letter jumps to the next match. Enter picks and closes; Esc closes without changing; Tab closes and moves on.'],
            [<b key="t">Focus</b>, <>Back to the trigger after closing. Active option via <Code>aria-activedescendant</Code> , so focus stays in one place.</>],
            [<b key="t">Clear button</b>, 'Its own button outside the trigger, named “Clear subject filter”. After clearing, focus returns to the select and the list announces its new count.'],
            [<b key="t">Errors</b>, <><Code>aria-invalid=&quot;true&quot;</Code> and <Code>aria-describedby</Code> pointing to the message.</>],
            [<b key="t">Target size</b>, 'Pill 36 and field 44; top bar 32 with a 44 hit area on touch. Options 36 (48 in the bottom sheet).'],
            [<b key="t">Contrast</b>, 'Value slate 900 17.9:1, prefix slate 600 7.58:1, applied violet 800 on violet 50 9.9:1. Border slate 300 is 1.48:1, so the chevron and text carry the control; the field border is slate 400 on focus.'],
            [<b key="t">Motion</b>, 'Menu fades and moves 4px over 150ms; the chevron flips over 150ms. With reduced motion, only the fade.'],
          ]}
        />
      </Section>

      <Section n="10" title="Against Gateway foundations" lead="What the source boards do differently, and what this spec settles on.">
        <div className={s.cards3}>
          <Note title="No applied state">“Subject: All” and “Subject: Calculus 1” look the same on boards 17a–c. Added the Applied state with a clear button.</Note>
          <Note title="aria-haspopup=&quot;menu&quot;">The Subject and Sort pills say menu, but they pick a value. They should be listbox; a menu is for actions.</Note>
          <Note title="600 weight">The pill labels use 13/600. Here: prefix 400, value 500.</Note>
          <Note title="Two borders, three heights">Filter pills: slate 300, 36 tall. Location: slate 200, 32 tall. Search: 37. Kept 36 and 32 on purpose (list vs top bar); the search field should be 36 too.</Note>
          <Note title="“default_location” on screen">The top bar shows the raw key when no location is set. Show “Choose location” in slate 500 instead.</Note>
          <Note title="58 subjects, no search">The Subject menu would list 58 items. Add search above 7 options.</Note>
        </div>
      </Section>

      <Section n="11" title="Tokens" lead="Component → semantic → primitive. NEW: added for Select. The menu surface is the Popover’s (board 29); focus and text tokens are shared with Tabs and Checkbox.">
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
        <p className={s.foot}>Story IDs when built: <Code>gateway-components-select--guidelines</Code>, <Code>--playground</Code>. Inventory row A-P11 on the SkillWiz AI Learn sheet.</p>
      </Section>
      <span hidden><Icon name="check" /></span>
      <Section n="12" title="Spec for code" lead="Machine-readable version of this page. Engineers and code assistants read this first: where the source is, copy-paste code, and every prop."><SelectSpec /></Section>
    </div>
  );
}
