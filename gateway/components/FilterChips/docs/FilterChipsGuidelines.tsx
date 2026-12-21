import { Fragment, useState, type ReactNode } from 'react';
import { Select } from '../../Select';
import { FilterChip, FilterChips, type FilterChipOption } from '../FilterChips';
import s from './FilterChipsGuidelines.module.css';
import { FilterChipsSpec } from './FilterChipsSpec';

/* The Filter chips page, written from the PDF: same sections, numbers, wording and order. */

const Code = ({ children }: { children: ReactNode }) => <code className={s.code}>{children}</code>;
const New = () => <em className={s.new}>NEW</em>;
const noop = () => {};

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
const Note = ({ title, children }: { title: string; children: ReactNode }) => (
  <div className={`${s.note} ${s.warn}`}><h3>{title}</h3><p>{children}</p></div>
);
const Usage = ({ ok, note, children }: { ok: boolean; note: ReactNode; children: ReactNode }) => (
  <div className={s.uCell}>
    <div className={s.uWell}><div className={s.doStage}>{children}</div></div>
    <div className={`${s.uRule} ${ok ? s.uDo : s.uDont}`} />
    <p className={`${s.foot} ${s.uNote}`}><b className={ok ? s.okText : s.noText}>{ok ? 'Do.' : 'Don’t.'}</b> {note}</p>
  </div>
);
const Card = ({ name, note, stage, children }: { name: string; note: ReactNode; stage?: string; children: ReactNode }) => (
  <div className={s.card}>
    <div className={`${s.stage} ${s.dots} ${stage ?? ''}`}>{children}</div>
    <h3>{name}</h3>
    <p>{note}</p>
  </div>
);

const TYPE: FilterChipOption[] = [
  { value: 'all', label: 'All', count: 24 },
  { value: 'practice', label: 'Practice', count: 18 },
  { value: 'exams', label: 'Exams', count: 6 },
];
const LEVEL: FilterChipOption[] = [
  { value: 'easy', label: 'Easy', count: 412 },
  { value: 'medium', label: 'Medium', count: 538 },
  { value: 'hard', label: 'Hard', count: 298 },
];
const WHEN: FilterChipOption[] = [
  { value: 'today', label: 'Today' },
  { value: 'week', label: 'This week' },
  { value: 'month', label: 'This month' },
];
const DRAFTS: FilterChipOption[] = [
  { value: 'all', label: 'All', count: 1284 },
  { value: 'mine', label: 'Mine', count: 312 },
  { value: 'attention', label: 'Needs attention', count: 9 },
  { value: 'drafts', label: 'Drafts', count: 3 },
];
const TEN = ['All', 'Practice', 'Exams', 'Coding', 'Aptitude', 'Verbal', 'Core CS', 'Mock', 'Company', 'Live'].map((l) => ({ value: l, label: l }));

/* Live examples that really change, so every chip on the page can be tried. */
function Single({ options, initial, size, showCounts }: { options: FilterChipOption[]; initial: string; size?: 'sm' | 'md'; showCounts?: boolean }) {
  const [v, setV] = useState(initial);
  return <FilterChips aria-label="Filter by type" options={options} value={v} onChange={(x) => setV(x as string)} size={size} showCounts={showCounts} />;
}
function Multi({ initial, withClear = true }: { initial: string[]; withClear?: boolean }) {
  const [v, setV] = useState(initial);
  return <FilterChips multiple aria-label="Filter by difficulty" options={LEVEL} value={v} onChange={(x) => setV(x as string[])} onClear={withClear ? () => setV([]) : undefined} />;
}

/* ---------- 01 Anatomy ---------- */
const parts: { title: string; body: string }[] = [
  { title: 'Container', body: '36 tall, full radius, 1px border. Off: white with slate 300 border. On: violet 50 with purple 500 border.' },
  { title: 'Tick', body: 'Multi-select only, 14px, violet 800. Shows a chip is on without relying on colour.' },
  { title: 'Label', body: '14/20 medium. Off slate 900, on violet 800. One or two words, sentence case.' },
  { title: 'Count', body: 'Optional 20px pill, 12 medium, tabular figures. Slate 100 when off, white when on.' },
  { title: 'Group', body: 'Chips 8 apart in a labelled group; wraps on desktop, scrolls sideways on mobile.' },
];
type Pin = { n: number; kind: 'l' | 't' | 'r'; y: number; x?: number; dotY?: number; label: string; labelSide?: 'l' | 'r' };
/* The row is two chips at 1.6x, centred. x is how far in from the row's left edge. */
const ROW_W = 395;
const SHIFT = 60;
const CX = `calc(50% + ${SHIFT}px)`;
const pins: Pin[] = [
  { n: 1, kind: 'l', y: 196, label: '36 · full radius · violet 50 / purple 500' },
  { n: 2, kind: 't', y: 40, x: 36, dotY: 164, label: 'tick 14 · violet 800', labelSide: 'l' },
  { n: 3, kind: 't', y: 40, x: 103, dotY: 166, label: '14/20 · 500', labelSide: 'r' },
  { n: 4, kind: 't', y: 82, x: 178, dotY: 160, label: 'count 20 · 12 · 500', labelSide: 'r' },
  { n: 5, kind: 'r', y: 178, label: 'gap 8 · wraps' },
];
function AnatomyFigure() {
  return (
    <div className={`${s.anatomy} ${s.dots}`}>
      <div className={s.aRow}>
        <div className={s.zoomC}>
          <FilterChip label="Practice" count={18} on tick />
          <FilterChip label="Exams" count={6} />
        </div>
      </div>
      {pins.map((p) => (
        <Fragment key={p.n}>
          {p.kind === 'l' ? (
            <>
              <i className={s.aLeader} style={{ left: 52, top: p.y, right: `calc(50% - ${SHIFT}px + ${ROW_W / 2}px)` }} />
              <span className={s.aPin} style={{ left: 28, top: p.y - 12 }}>{p.n}</span>
              <span className={s.aLabel} style={{ left: 28, top: p.y - 30 }}>{p.label}</span>
            </>
          ) : p.kind === 'r' ? (
            <>
              <i className={s.aLeader} style={{ right: 52, top: p.y, left: `calc(${CX} + ${ROW_W / 2}px)` }} />
              <span className={s.aPin} style={{ right: 28, top: p.y - 12 }}>{p.n}</span>
              <span className={s.aLabel} style={{ right: 28, top: p.y - 30 }}>{p.label}</span>
            </>
          ) : (
            <>
              <i className={s.aLeaderV} style={{ left: `calc(${CX} - ${ROW_W / 2}px + ${p.x}px)`, top: p.y + 12, height: (p.dotY ?? 0) - p.y - 12 }} />
              <i className={s.aDot} style={{ left: `calc(${CX} - ${ROW_W / 2}px + ${p.x}px - 3px)`, top: (p.dotY ?? 0) - 3 }} />
              <span className={s.aPin} style={{ left: `calc(${CX} - ${ROW_W / 2}px + ${p.x}px - 12px)`, top: p.y - 12 }}>{p.n}</span>
              <span className={s.aLabel} style={p.labelSide === 'l' ? { right: `calc(50% - ${SHIFT}px + ${ROW_W / 2}px - ${p.x}px + 22px)`, top: p.y - 8 } : { left: `calc(${CX} - ${ROW_W / 2}px + ${p.x}px + 22px)`, top: p.y - 8 }}>{p.label}</span>
            </>
          )}
        </Fragment>
      ))}
      <p className={s.aCaption}>Shown at 1.6× · multi-select, one chip on. Purple = parts.</p>
    </div>
  );
}

/* ---------- 03 Sizes ---------- */
const sizes: { size: 'md' | 'sm'; name: string; spec: string; use: string }[] = [
  { size: 'md', name: 'M · 36', spec: 'Label 14/20 · count 20 · padding 14 / 6', use: 'Page filters: assessments, question lists' },
  { size: 'sm', name: 'S · 28', spec: 'Label 13/20 · count 16 · padding 10 / 6', use: 'Picker dialogs, side panels, Genie' },
];

/* ---------- 04 States ---------- */
const states: { name: string; note: string; node: ReactNode }[] = [
  { name: 'Off', note: 'White, slate 300 border.', node: <FilterChip label="Practice" count={18} /> },
  { name: 'Off · hover', note: 'Slate 50 fill, slate 500 border.', node: <FilterChip label="Practice" count={18} forceState="hover" /> },
  { name: 'On', note: 'Violet 50 fill, purple 500 border, violet 800 label.', node: <FilterChip label="Practice" count={18} on /> },
  { name: 'On · hover', note: 'Fill to violet 100.', node: <FilterChip label="Practice" count={18} on forceState="hover" /> },
  { name: 'Focused', note: '2px white gap + 2px purple 500 ring, on or off.', node: <FilterChip label="Practice" count={18} on forceState="focus" /> },
  { name: 'On · multi', note: 'Tick before the label.', node: <FilterChip label="Medium" count={538} on tick /> },
  { name: 'Count 0', note: 'Stays visible and clickable, showing 0. Hiding it makes the row jump.', node: <FilterChip label="Exams" count={0} /> },
  { name: 'Disabled', note: 'Slate 50, slate 400 label. Only while the list is loading the first time.', node: <FilterChip label="Exams" count={0} disabled /> },
];

/* ---------- 05 Behaviour ---------- */
const behaviour: [string, ReactNode][] = [
  ['What changes', 'The list below updates in place, under 300ms, with no page load. Scroll position resets to the top of the list, not the page.'],
  ['Counts', 'Each count is what you’d see after tapping it, given the other filters (Subject, Sort, search). Counts update with the list; while they load the old number stays, never a spinner.'],
  ['Order', 'Fixed order the team sets (All, then the most used). Never re-sorted by count, so people learn where each chip is.'],
  ['URL', <>The selection goes in the address ( <Code>?type=practice</Code> ) so Back and shared links keep it.</>],
  ['Overflow', 'Desktop wraps to a second line; over 8 chips, move the rest into a Select (37). Under 768 the row scrolls sideways with a fade at the edge, and the on chip scrolls into view.'],
  ['Empty result', 'A chip that leads to 0 still works and shows the Empty state (A-P18) with a way back: “No exams yet · Show all”.'],
  ['Motion', 'Fill and border change in 150ms; the tick fades and scales in. With reduced motion, the change is instant.'],
];

/* ---------- 06 Chips, tabs or select? ---------- */
const compare: [string, string, string][] = [
  ['Filter chips', 'The same list, narrowed. Up to about 8 options, worth seeing all at once, with counts', 'All 24 · Practice 18 · Exams 6'],
  ['Tabs (34)', 'Different content or a different layout per option', 'Overview · Marking scheme · Questions'],
  ['Select (37)', 'Many options, or a secondary filter that can sit behind a click', 'Subject: All · Sort: Newest'],
];

/* ---------- 09 Accessibility ---------- */
const a11y: [string, ReactNode][] = [
  ['Element', <>Each chip is a <Code>&lt;button aria-pressed&gt;</Code> inside <Code>role=&quot;group&quot;</Code> with an <Code>aria-label</Code> (“Filter by type”). The count is read with the label: “Practice, 18, pressed”.</>],
  ['Keys', 'Tab reaches each chip; Space or Enter toggles. Single-select rows may use arrow keys with roving tabindex, but Tab still works.'],
  ['Announce', 'After the list updates, a polite live region says the result: “18 assessments”. Focus stays on the chip.'],
  ['Not colour alone', 'On chips change fill, border and label colour; multi-select adds a tick. Border purple 500 is 6.1:1 on white.'],
  ['Contrast', 'Off border slate 300 is decorative; the label (slate 900, 17.9:1) carries the chip. On label violet 800 on violet 50 is 9.6:1.'],
  ['Target size', 'M is 36 tall with 8 gaps; on touch the hit area extends to 44 with padding. S (28) is pointer-only.'],
  ['Zoom', 'At 200% the row wraps; chips never truncate their label.'],
];

/* ---------- 11 Tokens ---------- */
const tokenGroups: { group: string; rows: ReactNode[][] }[] = [
  { group: 'Container', rows: [
    ['Height M / S', <>--chip-h <New /></>, '—', '36 · 28', '36 · 28'],
    ['Radius', '--chip-radius', '--radius-full', '999', '999'],
    ['Off fill / border', '--chip-bg · --chip-border', '--color-bg-surface · --color-border-default', '--slate-0 · --slate-300', '#CBD5E1'],
    ['Off hover', '--chip-bg-hover · --chip-border-hover', '--color-bg-subtle · --color-border-strong', '--slate-50 · --slate-500', '#64748B'],
    ['On fill', '--chip-bg-selected', '--color-bg-brand-wash', '--violet-50', '#F5F1FF'],
    ['On hover fill', '--chip-bg-selected-hover', '--color-bg-brand-subtle', '--violet-100', '#DEDAFF'],
    ['On border', '--chip-border-selected', '--color-action-primary', '--purple-500', '#5E27F5'],
    ['Focus ring', '--chip-focus-ring', '--color-focus-ring', '--purple-500 · 2 + 2', '#5E27F5'],
  ] },
  { group: 'Content', rows: [
    ['Label off / on', '--chip-label · -selected', '--color-text-primary · --color-text-brand', '--slate-900 · --violet-800', '#3A23B3'],
    ['Count fill off / on', '--chip-count-bg · -selected', '--color-bg-muted · --color-bg-surface', '--slate-100 · --slate-0', '#F1F5F9'],
    ['Count text', '--chip-count-fg · -selected', '--color-text-secondary · --color-text-brand', '--slate-600 · --violet-800', '#475569'],
    ['Disabled', '--chip-bg-disabled · --chip-label-disabled', '--color-bg-subtle · --color-text-disabled', '--slate-50 · --slate-400', '#94A3B8'],
    ['Gap / motion', '--chip-gap · --chip-motion', '--space-2 · --dur-fast', '8 · 150ms ease-out', '8 · 150ms'],
  ] },
];

export function FilterChipsGuidelines() {
  return (
    <div className={s.page}>
      <header className={s.hero}>
        <p className={s.eyebrow}>Design system v1.1 · 02 Components · Gateway</p>
        <h1 className={s.title}>Filter chips</h1>
        <div className={s.heroRow}>
          <p className={s.lead}>Narrows the list underneath, in place, with one tap. Each chip shows how many items it keeps. Two behaviours: single-select (one chip on, “All” first) for a list’s main split, and multi-select (any number on, with a tick) for facets like difficulty. Used on the assessments list and the Question Bank lists.</p>
          <p className={s.meta}>From boards 17–17c, Q02 · 21 Dec 2026 · Proposed</p>
        </div>
      </header>

      <Section n="01" title="Anatomy" lead="Five parts. The whole pill is the target; the count is part of the label, not a separate button.">
        <AnatomyFigure />
        <ol className={s.legend3}>
          {parts.map((p, i) => <li key={p.title}><span className={s.pnumLight}>{i + 1}</span><div><h3>{p.title}</h3><p>{p.body}</p></div></li>)}
        </ol>
      </Section>

      <Section n="02" title="Variants" lead="Two behaviours. They look the same at rest; the rules differ.">
        <div className={s.cardsV}>
          <Card name="Single-select · the main split" note="“All” comes first and is on by default. Picking another chip turns the last one off. Something is always on. Assessment type on 17, Mine / Needs attention on Q02." stage={s.stageV}>
            <Single options={TYPE} initial="all" />
          </Card>
          <Card name="Multi-select · facets" note="Any number on, each with a tick. None on means no filter. “Clear” appears once one is on. Difficulty and question type in the Question Bank." stage={s.stageV}>
            <Multi initial={['easy', 'medium']} />
          </Card>
          <Card name="Without counts" note="Leave the count out only when it would cost a slow query or never changes the decision (date ranges)." stage={s.stageV}>
            <Single options={WHEN} initial="today" showCounts={false} />
          </Card>
        </div>
      </Section>

      <Section n="03" title="Sizes" lead="Two sizes. M on pages; S inside panels, dialogs and the Genie rail.">
        <div className={`${s.tableWrap} ${s.plain}`}>
          <table className={`${s.table} ${s.sizeTbl}`}>
            <thead><tr><th>Size</th><th>Off</th><th>On</th><th>Spec</th><th>Use</th></tr></thead>
            <tbody>
              {sizes.map((r) => (
                <tr key={r.name}>
                  <td className={s.strong}>{r.name}</td>
                  <td><FilterChip label="Practice" count={18} size={r.size} /></td>
                  <td><FilterChip label="Practice" count={18} size={r.size} on /></td>
                  <td>{r.spec}</td>
                  <td>{r.use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section n="04" title="States" lead="Eight states. Hover only on pointer devices; on touch the chip goes straight to on.">
        <div className={s.cardsS}>
          {states.map((st) => <Card key={st.name} name={st.name} note={st.note} stage={s.stageSt}>{st.node}</Card>)}
        </div>
      </Section>

      <Section n="05" title="Behaviour" lead="What happens on a tap.">
        <div className={`${s.tableWrap} ${s.plain}`}>
          <table className={s.table}>
            <thead><tr><th>Rule</th><th>Detail</th></tr></thead>
            <tbody>{behaviour.map(([t, r]) => <tr key={t}><td className={s.strong}>{t}</td><td>{r}</td></tr>)}</tbody>
          </table>
        </div>
      </Section>

      <Section n="06" title="Chips, tabs or select?" lead="Three controls that all narrow what you see. Ask: is it the same list?">
        <div className={`${s.tableWrap} ${s.plain}`}>
          <table className={s.table}>
            <thead><tr><th>Use</th><th>When</th><th>Example</th></tr></thead>
            <tbody>{compare.map(([u, w, e]) => <tr key={u}><td className={s.strong}>{u}</td><td>{w}</td><td>{e}</td></tr>)}</tbody>
          </table>
        </div>
      </Section>

      <Section n="07" title="In context" lead="Two places on the boards, drawn with this spec.">
        <div className={s.cardsC}>
          <Card name="Assessments list · 17" note="Single-select type chips on the left, the Subject select on the right (Sort sits beside it on the full page), all 36 tall." stage={`${s.stageC} ${s.stageX}`}>
            <div className={s.ctxCard}>
              <h4 className={s.ctxHead}>Assessments</h4>
              <div className={s.ctxBar}>
                <Single options={TYPE} initial="all" />
                <Select variant="pill" prefix="Subject:" neutralValue="all" defaultValue="all" options={[{ value: 'all', label: 'All' }, { value: 'maths', label: 'Maths' }, { value: 'verbal', label: 'Verbal' }]} />
              </div>
              <div className={s.skelRow3}>
                {[0, 1, 2].map((i) => <div key={i} className={s.skelCard}><i className={s.bar} style={{ width: '40%' }} /><i className={s.bar} style={{ width: '75%' }} /><i className={s.bar} style={{ width: '45%', height: 8 }} /></div>)}
              </div>
            </div>
          </Card>
          <Card name="Question Bank drafts · Q02" note="Single-select, now with an on state. Large counts keep the comma." stage={`${s.stageC} ${s.stageX}`}>
            <div className={s.ctxCard}>
              <h4 className={s.ctxHead}>Question Bank · Drafts</h4>
              <Single options={DRAFTS} initial="mine" />
              <div className={s.skelList}>
                {[0, 1, 2].map((i) => <div key={i} className={s.skelLine}><i className={s.bar} /><i className={s.pillBar} /></div>)}
              </div>
            </div>
          </Card>
        </div>
      </Section>

      <Section n="08" title="Usage guidelines" lead="Three do/don’t pairs.">
        <div className={s.usageGrid2}>
          <Usage ok note="Counts tell people what they’ll get before they tap."><Single options={TYPE} initial="all" /></Usage>
          <Usage ok={false} note="Ten chips with no counts: a wall to read. Keep the main split in chips; move the rest to a Select."><div className={s.wrap480}><Single options={TEN} initial="All" showCounts={false} /></div></Usage>
          <Usage ok note="Multi-select chips show a tick, so “on” doesn’t depend on colour."><Multi initial={['easy', 'medium']} /></Usage>
          <Usage ok={false} note="Multi-select without ticks: two chips on look like a mistake in a single-select row.">
            <div style={{ display: 'flex', gap: 'var(--gw-chip-gap)' }}>
              <FilterChip label="Easy" count={412} on /><FilterChip label="Medium" count={538} on /><FilterChip label="Hard" count={298} />
            </div>
          </Usage>
          <Usage ok note="A zero-count chip still works and leads to an empty state with a way back.">
            <div className={s.stack}>
              <FilterChips aria-label="Filter by type" options={[{ value: 'all', label: 'All', count: 24 }, { value: 'practice', label: 'Practice', count: 18 }, { value: 'exams', label: 'Exams', count: 0 }]} value="exams" onChange={noop} />
              <p className={s.msg}>No exams yet · <span className={s.msgLink}>Show all</span></p>
            </div>
          </Usage>
          <Usage ok={false} note="Chips that switch content are tabs in disguise. Use Tabs (34).">
            <div className={s.stack}>
              <FilterChip label="Overview" on />
              <p className={s.msg}>Switches to the Overview content</p>
            </div>
          </Usage>
        </div>
      </Section>

      <Section n="09" title="Accessibility" lead="Keyboard and screen reader.">
        <div className={`${s.tableWrap} ${s.plain}`}>
          <table className={s.table}>
            <thead><tr><th>Topic</th><th>Rule</th></tr></thead>
            <tbody>{a11y.map(([t, r]) => <tr key={t}><td className={s.strong}>{t}</td><td>{r}</td></tr>)}</tbody>
          </table>
        </div>
      </Section>

      <Section n="10" title="Against Gateway foundations" lead="Where the boards differ.">
        <div className={s.cards2n}>
          <Note title="Two chip styles">Board 17 draws 13px / 600 labels with 11px / 700 counts; Q02 draws 14px / 700 labels with 24px counts. One spec: 14 / 500 label, 20px count at 12 / 500.</Note>
          <Note title="Weight 600 and 700">Both drafts use weights outside the three-weight rule. Labels are 500 in both states; on is shown by colour, border and tick, not weight, so chips don’t change width.</Note>
          <Note title="No on state on Q02">The Drafts chips all look the same, so nothing shows which list you’re in. Adds the on state.</Note>
          <Note title="Tabs used as filters">The Number Series board (All 15 · Sequences 9 · Missing term 4) uses underline tabs to filter one list. That is a chip row; proposal, not decided.</Note>
        </div>
      </Section>

      <Section n="11" title="Tokens" lead="Component → semantic → primitive.">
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
        <p className={s.foot}>Story IDs when built: <Code>gateway-components-filter-chips--guidelines</Code>, <Code>--playground</Code>. Props: <Code>options</Code> (<Code>value, label, count</Code>), <Code>value</Code>, <Code>onChange</Code>, <Code>multiple</Code>, <Code>size</Code> (sm · md), <Code>showCounts</Code>, <Code>aria-label</Code>, <Code>onClear</Code>. Inventory row A-P12.</p>
      </Section>
      <Section n="12" title="Spec for code" lead="Machine-readable version of this page. Engineers and code assistants read this first: where the source is, copy-paste code, and every prop."><FilterChipsSpec /></Section>
    </div>
  );
}
