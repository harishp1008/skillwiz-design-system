import { Fragment, type ReactNode } from 'react';
import { Tabs, type TabItem } from '../Tabs';
import s from './TabsGuidelines.module.css';
import { TabsSpec } from './TabsSpec';

/* The Tabs page, written from the PDF: same sections, numbers, wording and order. */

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

const Note = ({ title, children, warn, n }: { title: string; children: ReactNode; warn?: boolean; n?: number }) => (
  <div className={`${s.note} ${warn ? s.warn : ''}`}>
    {n ? <span className={s.nchip}>{n}</span> : null}
    <h3>{title}</h3>
    <p>{children}</p>
  </div>
);

/* ---------- Shared pieces ---------- */
const Bars = () => <div className={s.bars}><i /><i /></div>;

const sections = (): TabItem[] => [
  { id: 'overview', label: 'Overview' },
  { id: 'marking', label: 'Marking scheme', count: 4 },
  { id: 'questions', label: 'Questions', count: 15 },
];

const fourSections: TabItem[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'marking', label: 'Marking scheme', count: 4 },
  { id: 'questions', label: 'Questions', count: 15 },
  { id: 'result', label: 'Your result' },
];
const filters: TabItem[] = [{ id: 'all', label: 'All', count: 24 }, { id: 'practice', label: 'Practice', count: 18 }, { id: 'exams', label: 'Exams', count: 6 }];
const segTwo: TabItem[] = [{ id: 'subject', label: 'By subject' }, { id: 'category', label: 'By category' }];

/* ---------- 01 Anatomy ---------- */
function AnatomyFigure() {
  const pinTop = (n: number, x: number, y: number, to: number, label: string, lx: number) => (
    <>
      <i className={s.aLeaderV} style={{ left: x, top: y, height: to - y }} />
      <i className={s.aDot} style={{ left: x - 3, top: to - 3 }} />
      <span className={s.aPin} style={{ left: x - 12, top: y - 12 }}>{n}</span>
      <span className={s.aLabel} style={{ left: lx, top: y - 8 }}>{label}</span>
    </>
  );
  const pinLeft = (n: number, y: number, to: number, label: string) => (
    <>
      <i className={s.aLeader} style={{ left: 51, top: y, width: to - 51 }} />
      <i className={s.aDot} style={{ left: to - 3, top: y - 3 }} />
      <span className={s.aPin} style={{ left: 39, top: y - 12 }}>{n}</span>
      <span className={s.aLabel} style={{ left: 41, top: y + 14 }}>{label}</span>
    </>
  );
  return (
    <div className={`${s.anatomy} ${s.dots}`}>
      <div className={s.aZoom}>
        <div className={s.aCard}>
          <Tabs label="Anatomy" items={sections().slice(0, 3).map((t, i) => ({ ...t, panel: i === 0 ? <div className={s.aPanel}><h4>What is this assessment all about?</h4><Bars /></div> : undefined }))} />
        </div>
      </div>
      {pinTop(2, 515, 50, 142, '52 tall · 14/20 · 500 / 700', 533)}
      {pinTop(3, 977, 50, 174, '12/16 · 700 · pill', 994)}
      {pinLeft(1, 193, 179, 'flex · gap 32 · pad 0 32')}
      {pinLeft(4, 244, 243, '2 · purple 500')}
      <i className={s.aLeader} style={{ left: 1142, top: 335, width: 38 }} />
      <i className={s.aDot} style={{ left: 1139, top: 332 }} />
      <span className={s.aPin} style={{ left: 1180, top: 323 }}>5</span>
      <span className={s.aLabel} style={{ left: 1142, top: 359 }}>tabpanel</span>
      <span className={s.aRedT} style={{ left: 178, top: 128, width: 64 }} />
      <span className={s.aRedLabel} style={{ left: 203, top: 106 }}>32</span>
      <span className={s.aRedT} style={{ left: 382, top: 128, width: 64 }} />
      <span className={s.aRedLabel} style={{ left: 407, top: 106 }}>32</span>
      <span className={s.aRedR} style={{ left: 1148, top: 142, height: 102 }} />
      <span className={s.aRedLabel} style={{ left: 1158, top: 185 }}>52</span>
      <p className={s.aCaption}>Shown at 2× · page tabs on the assessment detail header. Purple = parts, red = spacing.</p>
    </div>
  );
}

const parts: { title: string; body: ReactNode }[] = [
  { title: 'Tab list', body: 'A row of tabs on a 1px slate 200 divider. Padding 0 32 (page) or 0 16 (compact); tabs 32 apart. Scrolls sideways when it overflows; never wraps.' },
  { title: 'Tab', body: 'Label only, 14/20. Medium when not selected, bold when selected; the bold weight is reserved so the row doesn’t shift (see 09). Height 52 is the click target.' },
  { title: 'Count', body: 'Optional pill after the label, 6 apart: 12/16 bold, slate 100 on slate 600; violet 100 on violet 800 when its tab is selected. Counts items, never alerts.' },
  { title: 'Indicator', body: '2px purple 500 line under the selected tab, laid over the divider (margin-bottom −1). Same width as the tab; it moves, it doesn’t fade.' },
  { title: 'Panel', body: 'The content the selected tab shows. Starts right under the divider; the tab list and panel read as one surface.' },
];

/* ---------- 02 Variants ---------- */
const Fig = ({ children, tight }: { children: ReactNode; tight?: boolean }) => <div className={`${s.panel} ${s.dots} ${s.varStage} ${tight ? s.varTight : ''}`}>{children}</div>;

function Variants() {
  return (
    <div className={s.cards3}>
      <div className={s.orient}>
        <div className={s.orientHead}><h3>Page</h3><span>Boards 18, 20, 21 · assessment sections</span></div>
        <Fig>
          <div className={`${s.miniCard} ${s.z75}`}>
            <Tabs label="Assessment sections" items={sections().slice(0, 3)} />
          </div>
        </Fig>
        <p className={s.foot}>Switches the main sections of a page. Attached under the page header, 52 tall, 14px. Up to 6 tabs; counts allowed.</p>
      </div>
      <div className={s.orient}>
        <div className={s.orientHead}><h3>Compact</h3><span>Board 31 · List popover</span></div>
        <Fig>
          <div className={`${s.miniCard} ${s.popCard}`}>
            <div className={s.popHead}><b>Notifications</b><a className={s.popLink}>Mark all as read</a></div>
            <Tabs variant="compact" label="Notifications" items={[{ id: 'all', label: 'All', panel: <Bars /> }, { id: 'unread', label: 'Unread', count: 1, panel: <Bars /> }]} />
          </div>
        </Fig>
        <p className={s.foot}>Filters inside a small surface: popovers, side panels, cards. 36 tall, 13px, 20 apart, padding 0 16. Two or three tabs.</p>
      </div>
      <div className={s.orient}>
        <div className={s.orientHead}><h3>Segmented</h3><span>Boards 20, 21 · distribution toggle</span></div>
        <Fig>
          <div className={s.miniCard}>
            <div className={s.overline}>Question distribution</div>
            <div className={s.segRow}><span className={s.segNote}>15 questions</span><Tabs variant="segmented" label="Question distribution" defaultValue="category" items={segTwo} /></div>
          </div>
        </Fig>
        <p className={s.foot}>Two or three ways to view the same data in one card. Pill track, 32 tall, 13px. Short labels; no counts.</p>
      </div>
    </div>
  );
}

/* ---------- 03 States ---------- */
const none = '';
const Cell = ({ variant, force, selected, disabled, label, count }: { variant: 'page' | 'compact' | 'segmented'; force?: 'hover' | 'focus'; selected?: boolean; disabled?: boolean; label: string; count?: number }) => (
  <div className={s.stateCell}>
    <Tabs
      label="State"
      variant={variant}
      value={selected ? 'x' : none}
      items={[{ id: 'x', label, count, forceState: force, disabled }]}
    />
  </div>
);
const stateRows: ReactNode[][] = [
  { n: 'Default', c: {}, t: 'Slate 600 label, medium. No line.' },
  { n: 'Hover', c: { force: 'hover' as const }, t: 'Label goes slate 900; a slate 300 line previews the indicator. Hover devices only.' },
  { n: 'Focused', c: { force: 'focus' as const }, t: '4px violet 200 ring on :focus-visible, plus slate 900 label.' },
  { n: 'Selected', c: { selected: true }, t: 'Violet 800 label, bold. 2px purple 500 indicator. Count turns violet.' },
  { n: 'Disabled', c: { disabled: true }, t: 'Slate 400 label and count. Stays in the tab order with aria-disabled so it can say why.' },
].map((r) => [
  <b key="s">{r.n}</b>,
  <Cell key="p" variant="page" label="Marking scheme" count={4} {...r.c} />,
  <Cell key="c" variant="compact" label="Unread" count={1} {...r.c} />,
  <Cell key="g" variant="segmented" label="By subject" {...r.c} />,
  r.t,
]);

/* ---------- 05 Patterns ---------- */
const Pat = ({ title, note, children }: { title: string; note: ReactNode; children: ReactNode }) => (
  <div className={s.pat}>
    <div className={`${s.patStage} ${s.dots}`}>{children}</div>
    <h3 className={s.patTitle}>{title}</h3>
    <p className={s.foot}>{note}</p>
  </div>
);

/* ---------- 06 Usage ---------- */
const Usage = ({ ok, note, children }: { ok: boolean; note: ReactNode; children: ReactNode }) => (
  <div className={s.uCell}>
    <div className={s.uWell}><div className={s.uCard}>{children}</div></div>
    <div className={`${s.uRule} ${ok ? s.uDo : s.uDont}`} />
    <p className={`${s.foot} ${s.uNote}`}><b className={ok ? s.okText : s.noText}>{ok ? 'Do.' : 'Don’t.'}</b> {note}</p>
  </div>
);

/* ---------- 10 Tokens ---------- */
const sw = (hex: string) => <span className={s.swatch} style={{ background: hex }} />;
const val = (hex: string, text?: string) => <span className={s.valRow}>{sw(hex)}{text ?? hex}</span>;
type Tok = [string, ReactNode, ReactNode, ReactNode, ReactNode];
const tokenGroups: { group: string; rows: Tok[] }[] = [
  { group: 'Tab list', rows: [
    ['Divider', '--tabs-divider', '--border-subtle', '--slate-200', val('#E2E8F0', '#E2E8F0 · 1px')],
    ['Gap · page / compact', '--tabs-gap · --tabs-gap-compact', <>--space-inline-xl · --space-inline-md <New /></>, '--space-8 · --space-5', '32px · 20px'],
    ['Padding · page / compact', '--tabs-pad-x · --tabs-pad-x-compact', <>--space-inset-lg · --space-inset-md <New /></>, '--space-8 · --space-4', '0 32 · 0 16'],
  ] },
  { group: 'Tab', rows: [
    ['Label', '--tabs-fg', '--text-secondary', '--slate-600', val('#475569')],
    ['Label · hover / focus', '--tabs-fg-hover', '--text-primary', '--slate-900', val('#0F172A')],
    ['Label · selected', '--tabs-fg-selected', '--text-on-brand-subtle', '--violet-800', val('#3A23B3')],
    ['Label · disabled', '--tabs-fg-disabled', '--text-disabled', '--slate-400', val('#94A3B8')],
    ['Indicator', '--tabs-indicator · --tabs-indicator-width', <>--action-primary · --size-tab-indicator <New /></>, '--purple-500 · --size-2', val('#5E27F5', '#5E27F5 · 2px')],
    ['Indicator · hover', '--tabs-indicator-hover', '--border-default', '--slate-300', val('#CBD5E1', '#CBD5E1 · 2px')],
    ['Height · page / compact', '--tabs-h · --tabs-h-compact', <>--size-control-tab <New /> · --size-control-sm</>, <>--size-52 <New /> · --size-36</>, '52px · 36px'],
    ['Label type', '--tabs-label-font-* · --tabs-label-sm-font-*', <>--type-tab-label · --type-tab-label-sm <New /></>, '--font-size-14 · --font-size-13', '500 / 700 · 14 / 20 · 13 / 16'],
    ['Focus ring', '--tabs-focus', '--shadow-focus-soft', '--violet-200', '0 0 0 4px #C4AEFF'],
  ] },
  { group: 'Count', rows: [
    ['Fill · text', '--tabs-count-bg · --tabs-count-fg', '--bg-subtle · --text-secondary', '--slate-100 · --slate-600', val('#F1F5F9', '#F1F5F9 · #475569')],
    ['Fill · text · selected', '--tabs-count-bg-selected · --tabs-count-fg-selected', '--bg-brand-subtle · --text-on-brand-subtle', '--violet-100 · --violet-800', val('#DEDAFF', '#DEDAFF · #3A23B3')],
    ['Shape', '--tabs-count-radius · --tabs-count-px · --tabs-count-py', '--radius-rounded', '--radius-pill', 'pill · 1 7 · 12/16 · 700'],
  ] },
  { group: 'Segmented', rows: [
    ['Track', '--tabs-seg-track-bg · --tabs-seg-track-pad', '--bg-subtle · --space-segment', '--slate-100 · --space-1', val('#F1F5F9', '#F1F5F9 · pad 4')],
    ['Selected pill', '--tabs-seg-thumb-bg · --tabs-seg-thumb-shadow', '--bg-surface · --shadow-1', '--slate-0 · --shadow-soft-slate', val('#FFFFFF', '#FFFFFF · 0 1 2 / 6%')],
    ['Height', '--tabs-seg-h · --tabs-seg-track-h', <>--size-control-seg <New /> · --size-control-md</>, '--size-32 · --size-40', '32px · 40px'],
  ] },
  { group: 'Motion', rows: [
    ['Indicator slide', '--tabs-transition-indicator-duration · -easing', '--motion-duration-base · --motion-easing-standard', '--duration-200 · --easing-standard', '200ms'],
    ['Label colour', '--tabs-transition-duration · -easing', <>--motion-duration-quick <New /> · --motion-easing-enter</>, <>--duration-150 <New /> · --easing-enter</>, '150ms'],
  ] },
];

export function TabsGuidelines() {
  return (
    <div className={s.page}>
      <header className={s.hero}>
        <p className={s.eyebrow}>Design system v1.1 · 02 Components · Gateway</p>
        <h1 className={s.title}>Tabs</h1>
        <div className={s.heroRow}>
          <p className={s.lead}>Three variants, five states. Tabs switch between views of the same thing without leaving the page: the sections of an assessment, the filters of a popover, two ways to slice one chart. Anatomy, states, patterns, usage, accessibility and tokens on one page.</p>
          <p className={s.meta}>From boards 18–21 and 31 · 14 Dec 2026 · Proposed</p>
        </div>
      </header>

      <Section n="01" title="Anatomy" lead="A list of tabs, an indicator under the selected one, and the panel it controls.">
        <AnatomyFigure />
        <ol className={s.legend3}>
          {parts.map((p, i) => (
            <li key={p.title}><span className={s.pnumLight}>{i + 1}</span><div><h3>{p.title}</h3><p>{p.body}</p></div></li>
          ))}
        </ol>
      </Section>

      <Section n="02" title="Variants" lead="Same behaviour and keyboard model in all three. Pick by where the tabs sit, not by taste.">
        <Variants />
      </Section>

      <Section n="03" title="States" lead="Five states, the same in every variant. Hover and press never move the tab; only the selected one changes weight.">
        <Table head={['State', 'Page', 'Compact', 'Segmented', 'What changes']} rows={stateRows} cls={s.stateTable} />
      </Section>

      <Section n="04" title="Size & spacing" lead="One height per variant. Change the variant for the context, never the height of one tab.">
        <Table
          head={['Variant', 'Height', 'Label', 'Gap · padding', 'Selected mark', 'Count', 'Use for']}
          rows={[
            [<b key="a">Page</b>, '52', '14/20 · 500 / 700', '32 · padding 0 32', '2px indicator', '12/16 count', 'Detail-page sections'],
            [<b key="a">Compact</b>, '36 (hit area 44 on touch)', '13/16 · 500 / 700', '20 · padding 0 16', '2px indicator', '“· 1” or count pill', 'Popovers, side panels'],
            [<b key="a">Segmented</b>, '32 in a 40 track', '13/16 · 500 / 700', '2 · track padding 4', 'White pill + shadow', 'None', 'Chart or list view toggle'],
          ]}
        />
      </Section>

      <Section n="05" title="Patterns" lead="The four shapes the Assessment and popover screens need.">
        <div className={s.patGrid}>
          <Pat title="Attached to the page header" note="Boards 20 and 21. The tab list shares the header card’s border; the bottom corners round off with it.">
            <div className={s.headerCard}>
              <div className={s.headerTop}><span>Practice · Quantitative Aptitude</span><h4>Aptitude practice set 1</h4></div>
              <div className={s.headerTabs}><Tabs label="Assessment sections" items={fourSections} /></div>
            </div>
          </Pat>
          <Pat title="Narrow width: scroll, don’t wrap" note="Under 600px the row scrolls sideways. A white fade and a chevron button show there’s more; the selected tab scrolls into view.">
            <div className={`${s.miniCard} ${s.narrow}`}><Tabs label="Assessment sections" items={sections().slice(0, 3)} /></div>
          </Pat>
          <Pat title="Counts that filter a list" note="Counts say how many items each tab holds and update as filters change. On board 17 these are filter chips today; see 06.">
            <div className={s.miniCard}><Tabs variant="compact" label="Filter" defaultValue="practice" items={filters} /></div>
          </Pat>
          <Pat title="Segmented inside a card" note="Two views of one chart. The card title stays the same; only the panel below the toggle changes.">
            <div className={s.miniCard}>
              <div className={s.overline}>Question distribution</div>
              <div className={s.segRow}><span className={s.segNote}>15 questions</span><Tabs variant="segmented" label="Question distribution" defaultValue="category" items={segTwo} /></div>
            </div>
          </Pat>
        </div>
      </Section>

      <Section n="06" title="Usage guidelines" lead="Five do/don’t pairs from the Assessment and popover screens.">
        <div className={s.usageGrid}>
          <Usage ok note="Tabs for views of the same assessment.">
            <div className={s.z75}><Tabs label="Assessment sections" items={sections().slice(0, 2)} /></div>
          </Usage>
          <Usage ok={false} note="Steps in an order are a Stepper, not tabs.">
            <div className={s.z75}><Tabs label="Steps" items={[{ id: 'a', label: '1. Rules' }, { id: 'b', label: '2. System check' }, { id: 'c', label: '3. Start' }]} /></div>
          </Usage>
          <Usage ok note="One row; scroll when it doesn’t fit.">
            <div className={`${s.narrow2} ${s.z75}`}><Tabs label="Assessment sections" items={[{ id: 'a', label: 'Overview' }, { id: 'b', label: 'Marking scheme' }, { id: 'c', label: 'Questions' }]} /></div>
          </Usage>
          <Usage ok={false} note="Two rows of tabs: nobody can tell which row is selected.">
            <div className={s.z75}>
              <Tabs label="Sections" items={[{ id: 'a', label: 'Overview' }, { id: 'b', label: 'Marking' }, { id: 'c', label: 'Questions' }]} />
              <Tabs label="More sections" value="" items={[{ id: 'd', label: 'Result' }, { id: 'e', label: 'Review' }, { id: 'f', label: 'Leaders' }]} />
            </div>
          </Usage>
          <Usage ok note="Segmented for two views of one chart.">
            <Tabs variant="segmented" label="Chart view" defaultValue="category" items={segTwo} />
          </Usage>
          <Usage ok={false} note="Segmented for page sections: it reads as a filter, not navigation.">
            <Tabs variant="segmented" label="Sections" items={[{ id: 'a', label: 'Overview' }, { id: 'b', label: 'Marking' }, { id: 'c', label: 'Questions' }]} />
          </Usage>
          <Usage ok note="Counts that say how many items a tab holds.">
            <div className={s.z75}><Tabs variant="compact" label="Filter" defaultValue="practice" items={filters} /></div>
          </Usage>
          <Usage ok={false} note="A red badge on a tab shouts; tabs aren’t notifications.">
            <div className={`${s.z75} ${s.fake}`}>
              <span className={s.fakeOn}>Overview</span>
              <span>Your result <i className={s.badge}>New</i></span>
            </div>
          </Usage>
          <Usage ok note="Short nouns, sentence case.">
            <div className={s.z75}><Tabs label="Assessment sections" items={[{ id: 'a', label: 'Overview' }, { id: 'b', label: 'Questions', count: 15 }]} /></div>
          </Usage>
          <Usage ok={false} note="Long or shouting labels push the row into scroll.">
            <div className={s.z75}><Tabs label="Assessment sections" items={[{ id: 'a', label: 'Assessment overview' }, { id: 'b', label: 'MARKING' }]} /></div>
          </Usage>
        </div>
      </Section>

      <Section n="07" title="Placement & layout" lead="Where tabs sit, and how they hold up when the space changes.">
        <div className={s.cards3}>
          <Note n={1} title="Directly above its panel">No gap between the divider and the panel. Nothing goes between a tab list and the content it switches.</Note>
          <Note n={2} title="Left-aligned, never stretched">Tabs sit at their natural width from the left. Equal-width stretched tabs only inside the segmented track.</Note>
          <Note n={3} title="2 to 6 tabs">One tab is a heading. More than six: rethink the sections, or move the rarely used ones to a “More” menu at the end.</Note>
          <Note n={4} title="Keep the choice">The selected tab survives refresh and back navigation (it’s in the URL hash: #marking). A deep link opens on its tab.</Note>
          <Note n={5} title="Under 600px, scroll">The row scrolls sideways with a fade and chevron. Don’t shrink labels, hide counts or switch to a dropdown.</Note>
          <Note n={6} title="Mirror in RTL">First tab on the right; arrow keys follow reading direction; the overflow fade and chevron move to the left.</Note>
        </div>
      </Section>

      <Section n="08" title="Accessibility & behaviour" lead="Keyboard, screen reader, touch. Follows the WAI-ARIA tabs pattern.">
        <Table
          head={['Topic', 'Rule']}
          rows={[
            [<b key="t">Roles</b>, <><Code>role=&quot;tablist&quot;</Code> with an <Code>aria-label</Code> (“Assessment sections”), each tab <Code>role=&quot;tab&quot;</Code> with <Code>aria-selected</Code> and <Code>aria-controls</Code>, each panel <Code>role=&quot;tabpanel&quot;</Code> with <Code>aria-labelledby</Code>.</>],
            [<b key="t">Keyboard</b>, 'Tab moves into the list on the selected tab, then out to the panel. ← → move between tabs, Home / End jump to the first / last. Focus wraps.'],
            [<b key="t">Activation</b>, 'Automatic: the panel changes as focus moves, because every panel here loads instantly. Use manual activation (Enter / Space) if a panel ever needs a fetch.'],
            [<b key="t">Roving tabindex</b>, <>Selected tab <Code>tabindex=&quot;0&quot;</Code>, the rest <Code>-1</Code>. The panel gets <Code>tabindex=&quot;0&quot;</Code> only when it has nothing focusable inside.</>],
            [<b key="t">Counts</b>, 'Part of the accessible name: “Marking scheme, 4”. If a count changes while open, don’t announce it.'],
            [<b key="t">Disabled</b>, <><Code>aria-disabled=&quot;true&quot;</Code>, still focusable, with the reason in a tooltip or the panel (“Your result opens on 18 Dec”).</>],
            [<b key="t">Target size</b>, 'Page tabs 52 tall; compact 36 with a 44 hit area on touch (padding extends the button, not the line). Width ≥ 24 (WCAG 2.5.8).'],
            [<b key="t">Contrast</b>, 'Selected violet 800 on white 10.4:1. Unselected slate 600 7.58:1. Disabled slate 400 2.56:1 (exempt, but give the reason in text). Indicator purple 500 on white 6.81:1.'],
            [<b key="t">Not colour alone</b>, 'Selected = indicator line + bold + violet. Each one alone would do; together they survive greyscale.'],
            [<b key="t">Motion</b>, 'The indicator slides to the new tab over 200ms standard ease; labels change colour over 150ms. With reduced motion the indicator jumps.'],
          ]}
        />
      </Section>

      <Section n="09" title="Against Gateway foundations" lead="What the source boards do differently, and what this spec settles on.">
        <div className={s.cards3}>
          <Note warn title="Two purples for the indicator">Boards 18–21 and 31 draw the line in violet 500 #5B47FF. Checkbox, Radio and Stepper settled on <Code>--action-primary</Code> purple 500 #5E27F5; this spec uses it too.</Note>
          <Note warn title="Bold makes the row shift">Switching tabs changes the label from 500 to 700, so the tabs to its right move by a few pixels. Reserve the bold width (a hidden bold copy of the label) so nothing jumps.</Note>
          <Note warn title="Popover tabs are 36 tall">Fine with a mouse; under 44 on touch. Extend the hit area with padding, not by making the row taller.</Note>
          <Note warn title="“Unread · 1” vs a count pill">Board 31 writes the count as text; the page tabs use a pill. Use the pill in both, so “1” reads the same everywhere.</Note>
          <Note warn title="Filter chips that behave like tabs">The All 24 · Practice 18 · Exams 6 row on board 17 switches one list. Chips allow several at once; this allows one. Either make it compact tabs or let several chips be on.</Note>
          <Note warn title="Segmented has no spec of its own">The distribution toggle only exists inside boards 20 and 21. It lives here as a Tabs variant so it gets keyboard rules, not as a separate control.</Note>
        </div>
      </Section>

      <Section n="10" title="Tokens" lead="Component → semantic → primitive. NEW: added for Tabs. Text colours, purple 500 and the focus ring are shared with Button, Checkbox, Radio and Stepper.">
        <div className={`${s.tableWrap} ${s.tableCard}`}>
          <table className={s.table}>
            <thead><tr>{['Property', 'Component token', 'Semantic token', 'Primitive', 'Value'].map((h) => <th key={h}>{h}</th>)}</tr></thead>
            <tbody>
              {tokenGroups.map((g) => (
                <Fragment key={g.group}>
                  <tr className={s.groupRow}><td colSpan={5}>{g.group}</td></tr>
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
        <p className={s.foot}>Story IDs when built: <Code>gateway-components-tabs--guidelines</Code>, <Code>--playground</Code>. Inventory row A-P09 on the SkillWiz AI Learn sheet.</p>
      </Section>
      <Section n="11" title="Spec for code" lead="Machine-readable version of this page. Engineers and code assistants read this first: where the source is, copy-paste code, and every prop."><TabsSpec /></Section>
    </div>
  );
}
