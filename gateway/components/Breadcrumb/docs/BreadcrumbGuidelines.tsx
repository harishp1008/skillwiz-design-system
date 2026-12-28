import type { ReactNode } from 'react';
import t from '../../../patterns/Table/docs/TableDocs.module.css';
import { Card, Code, Hero, New, Rules, Section, Tokens, type TokenGroup } from '../../../patterns/Table/docs/docKit';
import { Breadcrumbs, type BreadcrumbsItem } from '../Breadcrumbs';
import { LocationPicker, type LocationLevel, type LocationOption } from '../LocationPicker';
import { BreadcrumbSpec } from './BreadcrumbSpec';
import s from './BreadcrumbGuidelines.module.css';

/** “Parent / Parent / Current” as levels. */
const path = (...names: string[]): BreadcrumbsItem[] => names.map((text, i) => (i === names.length - 1 ? { text, isCurrent: true } : { text, href: '#' }));
const Trail = ({ of, large }: { of: string[]; large?: boolean }) => <Breadcrumbs forceView="trail" size={large ? 'large' : 'medium'}>{path(...of)}</Breadcrumbs>;
const QA = ['Question Bank', 'Quantitative Aptitude', 'Number Series'];
const DEEP = [...QA, 'Sequences'];

/* ---------- 01 ---------- */
const parts: [string, string][] = [
  ['Parent link', 'One for each level above. Always goes to a real page.'],
  ['Separator', 'Only for the eye. Screen readers skip it.'],
  ['Current page', 'Where they are now. Darker, medium weight, not a link.'],
];
const Mark = ({ n, x, y }: { n: number; x: number; y: number }) => <span className={s.mark} style={{ left: x, top: y }}>{n}</span>;
const Lead = ({ x, y, w = 1, h = 1 }: { x: number; y: number; w?: number; h?: number }) => <span className={s.lead} style={{ left: x, top: y, width: w, height: h }} />;
const Dot = ({ x, y }: { x: number; y: number }) => <span className={s.dot} style={{ left: x, top: y }} />;
const Note = ({ x, y, children }: { x: number; y: number; children: ReactNode }) => <span className={s.note} style={{ left: x, top: y }}>{children}</span>;

/* ---------- 06 ---------- */
const subjects: LocationOption[] = [{ value: 'qa', label: 'Quantitative Aptitude', code: 'QA' }];
const units: LocationOption[] = [{ value: 'pct', label: 'Percentages' }, { value: 'ns', label: 'Number Series' }, { value: 'pl', label: 'Profit and Loss' }];
const topics: LocationOption[] = [{ value: 'seq', label: 'Sequences' }];
const levels = (subject?: string, unit?: string, topic?: string, depth = 3): LocationLevel[] => [
  { label: 'Subject', options: subjects, value: subject },
  { label: 'Unit', options: units, value: unit },
  { label: 'Topic', options: topics, value: topic },
].slice(0, depth);
const none = () => {};
const Picker = ({ of, open }: { of: LocationLevel[]; open?: number }) => <LocationPicker levels={of} onChange={none} forceOpen={open} />;

/* ---------- 07 ---------- */
const Screen = ({ name, note, cover, children }: { name: string; note: string; cover?: boolean; children: ReactNode }) => (
  <div><div className={`${s.screen} ${cover ? s.cover : ''}`}>{children}</div><h3 className={s.cap}>{name}</h3><p className={s.capNote}>{note}</p></div>
);
const Heading = ({ title, sub }: { title: string; sub: string }) => <><p className={s.title}>{title}</p><p className={s.subtitle}>{sub}</p></>;

/* ---------- 09 ---------- */
const Use = ({ ok, note, of }: { ok?: boolean; note: string; of: string[] }) => (
  <div className={t.uCell}>
    <div className={`${t.uWell} ${s.well}`}><div className={s.tile}><Breadcrumbs forceView="trail" maxItems={4}>{path(...of)}</Breadcrumbs></div></div>
    <div className={`${t.uRule} ${ok ? t.uDo : t.uDont}`} />
    <p className={t.note2}><b className={ok ? t.okText : t.noText}>{ok ? 'Do.' : 'Don’t.'}</b> {note}</p>
  </div>
);

/* ---------- 12, 13 ---------- */
const tk = (name: string) => <>{name} <New /></>;
const tokens: TokenGroup[] = [{ rows: [
  ['Link', tk('--breadcrumb-link'), '--type-body-sm · --text-secondary', '13/20 · 400 · --slate-600', '#475569', 'slate-600'],
  ['Link · hover, pressed', tk('--breadcrumb-link-hover'), '--text-brand', '--purple-700', '#4114AF', 'purple-700'],
  ['Link · pressed background', tk('--breadcrumb-link-bg-pressed'), '--bg-brand-wash-light', '--purple-50', '#F5F1FF', 'purple-50'],
  ['Current page', tk('--breadcrumb-current'), '--text-primary', '13/20 · 500 · --slate-900', '#0F172A', 'slate-900'],
  ['Current page · large', '—', '--type-h4 · --text-primary', '16/20 · 700 · --slate-900', '#0F172A', 'slate-900'],
  ['Separator', tk('--breadcrumb-separator'), '--text-placeholder', '--slate-400', '#94A3B8', 'slate-400'],
  ['“…” button', tk('--breadcrumb-more-bg'), '--bg-subtle · --radius-sm', '--slate-100 · 6', '#F1F5F9', 'slate-100'],
  ['Gap', '—', '--space-1', '4', '4'],
  ['Focus', '—', '--focus-shadow · --radius-xs', '--indigo-500 · 4', '#44439D', 'indigo-500'],
] }];
type Row = [prop: string, type: string, def: string, note: string];
/** Like the shared props table, with the owner’s name over the first column. A leading * marks a GATEWAY addition. */
const PropTable = ({ name, rows }: { name: string; rows: Row[] }) => (
  <div className={`${t.tableWrap} ${t.plain}`}>
    <table className={`${t.table} ${t.props}`}>
      <thead><tr>{[name, 'Type', 'Default', 'Description'].map((h) => <th key={h}>{h}</th>)}</tr></thead>
      <tbody>
        {rows.map(([prop, type, def, note]) => (
          <tr key={prop}>
            <td><Code>{prop.replace('*', '')}</Code>{prop.startsWith('*') ? <b className={t.gateway}>GATEWAY</b> : null}</td>
            <td><Code>{type}</Code></td>
            <td>{def}</td>
            <td>{note}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);
const crumbsProps: Row[] = [
  ['children', 'BreadcrumbsItem[]', 'required', 'The levels, top one first.'],
  ['label', 'string', 'Breadcrumb', 'The name of the navigation.'],
  ['maxItems', 'number', '3', 'More than this, and the middle goes into “…”. Atlassian’s default is 8.'],
  ['itemsBeforeCollapse · itemsAfterCollapse', 'number', '1 · 1', 'How many stay on each side of “…”.'],
  ['ellipsisLabel', 'string', '—', '“Show 2 more levels”.'],
  ['*size', 'medium | large', 'medium', '13/20 or 16/24.'],
  ['testId', 'string', '—', 'For tests.'],
];
const itemProps: Row[] = [
  ['text', 'string', 'required', 'The page’s name.'],
  ['href', 'string', '—', 'Where it goes. Without it, it’s plain text.'],
  ['iconBefore', 'string', '—', 'Only “home”, on the first level.'],
  ['*isCurrent', 'boolean', 'false', 'The page they’re on. The last level.'],
  ['*isLoading', 'boolean', 'false', 'Shows the skeleton.'],
];
const pickerProps: Row[] = [
  ['*levels', '{ label, options, value }[]', 'required', 'Subject, Unit, Topic. Each becomes a Select.'],
  ['*label', 'string', 'Saving to', 'Shown before the first one.'],
  ['*onChange', '(path) => void', 'required', 'Gives back the full path.'],
];

export function BreadcrumbGuidelines() {
  return (
    <div className={t.page}>
      <Hero
        title="Breadcrumb"
        lead="Shows where this page sits and lets people go up a level. It shows the place, not the history: it’s the same however they got there."
        meta="From boards 12, 14, 20, 21, 51 and Question Bank · 28 Dec 2026 · Proposed"
      />

      <Section n="01" title="Anatomy" lead="Links to every level above, then the page you’re on.">
        <div className={`${s.anatomy} ${t.dots}`} inert>
          <div className={s.board}>
            <div className={s.specimen}><div className={s.zoom}><Trail of={QA} /></div></div>
            <Mark n={2} x={513} y={29} /><Note x={531} y={21}>16 · gap 4</Note><Lead x={513} y={40} h={63} /><Dot x={513} y={103} />
            <Note x={40} y={87}>13/20 · 400</Note><Mark n={1} x={51} y={117} /><Lead x={62} y={117} w={264} /><Dot x={326} y={117} />
            <Note x={1170} y={87}>13/20 · 500</Note><Mark n={3} x={1231} y={117} /><Lead x={980} y={117} w={240} /><Dot x={980} y={117} />
            <p className={s.caption}>Shown at 1.7×.</p>
          </div>
        </div>
        <ol className={`${t.legend4} ${s.three}`}>
          {parts.map(([name, text], i) => <li key={name}><span className={t.pnumLight}>{i + 1}</span><div><h3>{name}</h3><p>{text}</p></div></li>)}
        </ol>
        <Rules head={['Part', 'Base component', 'Used as']} rows={[
          ['Links, current page', 'A-P21 Typography', 'Body small 13/20. Links 400, slate 600. Current page 500, slate 900. On hover, our link colour and underline'],
          ['Separator, back arrow, home', 'A-P03 Icon', 'chevron-right, chevron-left, house, all at 16'],
          ['“…” menu', 'A-T04 Popover', 'Menu items 36 high'],
          ['Location picker', 'A-P11 Select', 'Pill, 36 high, one for each level'],
          ['Only here', 'None', 'The small “…” button, 24 × 20. Our Icon button starts at 36, too tall for this line'],
        ]} />
      </Section>

      <Section n="02" title="Types" lead="Two for getting around, one for choosing a place.">
        <div className={s.types} inert>
          <Card name="Trail" note="The default. Pages two or more levels deep."><Trail of={QA} /></Card>
          <Card name="Back link" note="Phones only, under 480. One level up, named after that page."><Breadcrumbs forceView="back">{path('Number Series', 'Sequences')}</Breadcrumbs></Card>
          <Card name="Location picker" note="For forms. Says where something will be saved, and lets them change it."><Picker of={levels('qa', 'ns', undefined, 2)} /></Card>
        </div>
      </Section>

      <Section n="03" title="Link states" lead="The same for every parent link.">
        <div className={t.cards4} inert>
          <Card name="Default" note="Quiet, so the page title stays first."><Trail of={QA.slice(0, 2)} /></Card>
          <Card name="Hover" note="Purple 700 and underlined, like our other links."><Breadcrumbs forceView="trail" forceState="hover">{path(...QA.slice(0, 2))}</Breadcrumbs></Card>
          <Card name="Pressed" note="Adds a light purple background."><Breadcrumbs forceView="trail" forceState="pressed">{path(...QA.slice(0, 2))}</Breadcrumbs></Card>
          <Card name="Focused" note="Our focus ring, radius 4."><Breadcrumbs forceView="trail" forceState="focus">{path(...QA.slice(0, 2))}</Breadcrumbs></Card>
        </div>
      </Section>

      <Section n="04" title="How many levels" lead="Count the current page as a level.">
        <div className={t.cards3} inert>
          <Card name="1 level" note="No breadcrumb. The side navigation already shows it." stage={s.tall}><p className={s.only}>Question Bank</p></Card>
          <Card name="2 or 3 levels" note="Show them all." stage={s.tall}><div className={s.rows}><Trail of={['Question Bank', 'Drafts']} /><Trail of={QA} /></div></Card>
          <Card name="4 or more" note="First and last stay. The rest go into “…”." stage={s.tall}><Trail of={DEEP} /></Card>
          <Card name="“…” open" note="A Popover with the hidden levels, top one first." stage={s.open}><Breadcrumbs forceView="trail" forceOpen>{path(...DEEP)}</Breadcrumbs></Card>
          <Card name="Long name" note="Parents are cut at 160 wide. The full name shows on hover and on focus." stage={s.tall}><Breadcrumbs forceView="trail" forceTooltip={1}>{path('Question Bank', 'Cloud Native Architecture and DevOps', 'Kubernetes')}</Breadcrumbs></Card>
          <Card name="No access to a level" note="Keep the name so the path makes sense, but it isn’t a link: no hover, no focus." stage={s.tall}>
            <Breadcrumbs forceView="trail">{[{ text: 'Question Bank', href: '#' }, { text: 'Quantitative Aptitude' }, { text: 'Number Series', isCurrent: true }]}</Breadcrumbs>
          </Card>
        </div>
      </Section>

      <Section n="05" title="Sizes" lead="Medium almost everywhere.">
        <div className={t.cards3} inert>
          <Card name="Medium · 13/20" note="Above a page title."><Trail of={QA} /></Card>
          <Card name="Large · 16/24" note="When there’s no separate title. The current page is the page’s heading."><Trail large of={['Question Bank', 'Add questions']} /></Card>
          <Card name="With a home icon" note="Optional. The icon replaces the word “Dashboard”, and is read as “Dashboard”.">
            <Breadcrumbs forceView="trail">{[{ text: 'Dashboard', href: '#', iconBefore: 'home' }, { text: 'Plan', href: '#' }, { text: 'Phase 1', isCurrent: true }]}</Breadcrumbs>
          </Card>
        </div>
      </Section>

      <Section n="06" title="Location picker" lead="Subject, then unit, then topic. Each one is a Select.">
        <div className={t.cards2} inert>
          <Card name="Nothing chosen" note="The next level opens once the one before it is chosen."><Picker of={levels()} /></Card>
          <Card name="All chosen" note="The subject shows its two-letter code."><Picker of={levels('qa', 'ns', 'seq')} /></Card>
          <Card name="Unit open" note="Pick another unit and the topic clears. Pick another subject and both clear." stage={s.picking}><Picker of={levels('qa', 'ns', undefined, 2)} open={1} /></Card>
          <Card name="Too long for one line" note="Wraps to a new line and starts with the separator." stage={s.picking}><div className={s.wrap}><Picker of={levels('qa', 'ns', 'seq')} /></div></Card>
        </div>
      </Section>

      <Section n="07" title="On our screens" lead="First thing in the page header, 8 above the title.">
        <div className={t.cards2} inert>
          <Screen name="Question Bank · Drafts" note="On the page background."><Trail of={['Question Bank', 'Drafts']} /><Heading title="Drafts" sub="Pick up where you left off." /></Screen>
          <Screen name="Plan · phase" note="Three levels, so all are shown."><Trail of={['Dashboard', 'Plan', 'Phase 1']} /><Heading title="Python Foundations" sub="Phase 1 of 4" /></Screen>
          <Screen name="Assessments · details" note="On the cover banner. Same colours, still easy to read." cover><Trail of={['Assessments', 'proctor_4']} /><Heading title="proctor_4" sub="Practice · Not attempted" /></Screen>
          <Screen name="Question Bank · add questions" note="Large trail as the heading, with the picker below it."><Trail large of={['Question Bank', 'Add questions']} /><div className={s.below}><Picker of={levels('qa', 'ns', undefined, 2)} /></div></Screen>
        </div>
      </Section>

      <Section n="08" title="Small screens" lead="It never wraps and never scrolls sideways.">
        <Rules head={['Width of the page area', 'What happens']} rows={[
          ['768 and up', 'The full trail, with the rules from 04.'],
          ['480 to 767', 'If it doesn’t fit: middle levels go into “…” first, then parent names are cut. The current page is cut last.'],
          ['Under 480', 'The trail becomes a Back link to the level above.'],
        ]} />
      </Section>

      <Section n="09" title="Usage guidelines" lead="Three pairs.">
        <div className={t.cards3} inert>
          <Use ok note="Name the page." of={['Assessments', 'Java final']} />
          <Use ok note="Same path every time, however they arrived." of={['Dashboard', 'Plan', 'Phase 1']} />
          <Use ok note="Places inside each other." of={['Question Bank', 'Drafts']} />
          <Use note="A word that fits any page. It doesn’t say which one this is." of={['Assessments', 'Details']} />
          <Use note="The steps they took. That’s the browser’s Back button." of={['Dashboard', 'Search', 'Plan', 'Phase 1']} />
          <Use note="Steps in a task. Use the Stepper (A-T15)." of={['System check', 'Instructions', 'Photo']} />
        </div>
        <p className={s.after}>Also leave it out during a test and in Start test: those screens have one way out, and it’s a button.</p>
      </Section>

      <Section n="10" title="Behaviour and accessibility" lead="Keyboard and screen reader.">
        <Rules head={['Topic', 'Rule']} rows={[
          ['Structure', <>A <Code>&lt;nav&gt;</Code> named “Breadcrumb”, with an ordered list inside. The page has only one.</>],
          ['Current page', <>Text with <Code>aria-current=page</Code>. In Large it’s also the page’s <Code>&lt;h1&gt;</Code>.</>],
          ['Separators', <><Code>aria-hidden</Code>, so nobody hears “greater than”.</>],
          ['“…”', 'A button read as “Show 2 more levels”. Enter opens it, arrows move, Esc closes and returns to it.'],
          ['Long names', 'The full name is always in the link, so it’s read in full even when it’s cut on screen.'],
          ['Tap area', 'Links are 20 tall but take taps in 44, using the space above and below.'],
          ['Picker', 'Not navigation. It’s a group named “Saving to”, and each Select has its own label: Subject, Unit, Topic.'],
          ['Unsaved work', 'If a link would lose changes, the Confirmation dialog (54) asks first.'],
          ['Page name still loading', 'A Skeleton (A-P17) in place of the name. The parent links work straight away.'],
        ]} />
      </Section>

      <Section n="11" title="What we have today" lead="Six looks for one component.">
        <Rules head={['Where', 'Drawn as', 'Becomes']} rows={[
          ['12 · Plan, 14 · Phase', 'Links slate 900, 500, always underlined. Current 600', 'Trail, medium'],
          ['20, 21 · Assessment details', 'Link purple, bold. Current page “Details”, lighter than the link', 'Trail, medium. Current page is the test’s name'],
          ['Question Bank · Drafts', 'Slate 500, › as text. The title says “Question Bank”', 'Trail, medium. The title becomes “Drafts”'],
          ['Question Bank · Add question', '16, with an icon separator', 'Trail, large'],
          ['Question Bank · New assessment', '12, no link look, current page not marked', 'Trail, medium'],
          ['Question Bank · Components', 'Page, Back link and Picker. Picker has purple boxes, radius 10', 'This spec. The picker uses our Select'],
        ]} />
        <div className={t.cards3}>
          <div className={t.warn}><h3>Changed from the style guide</h3><p>Links are slate 600, not 500. Slate 500 drops to 3.58:1 on the cover banner; slate 600 stays at 5.70:1. The current page is 500, not 600, by the three-weight rule.</p></div>
          <div className={t.warn}><h3>Hover colour</h3><p>The style guide says slate 900 and underlined. The Question Bank board shows purple 700. This follows the board, so it matches our other links.</p></div>
          <div className={t.warn}><h3>To confirm</h3><p>Whether the picker stays part of Breadcrumb or becomes its own row in the sheet. It’s made of Selects, and it isn’t navigation.</p></div>
        </div>
      </Section>

      <Section n="12" title="Tokens" lead="Component → semantic → primitive.">
        <Tokens groups={tokens} />
      </Section>

      <Section n="13" title="Properties" lead="Names follow Atlassian’s Breadcrumbs. GATEWAY marks what we add.">
        <PropTable name="Breadcrumbs" rows={crumbsProps} />
        <PropTable name="BreadcrumbsItem" rows={itemProps} />
        <PropTable name="LocationPicker" rows={pickerProps} />
        <p className={t.foot}>Atlassian’s newer React versions mark maxItems, itemsBeforeCollapse and itemsAfterCollapse as deprecated. We keep the names for now. Our “…” opens a menu; theirs expands the row. Story IDs when built: <Code>gateway-components-breadcrumb--guidelines</Code>, <Code>--playground</Code>. Inventory row A-P27.</p>
      </Section>

      <Section n="14" title="Spec for code" lead="Machine-readable version of this page. Engineers and code assistants read this first: where the source is, copy-paste code, and every prop.">
        <BreadcrumbSpec />
      </Section>
    </div>
  );
}
