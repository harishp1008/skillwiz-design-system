import { useState, type ReactNode } from 'react';
import { pathsWhere, val } from '../../../foundations/foundations';
import { SideNav, SideNavDrawer, SideNavLink, SideNavStage, type SideNavItem } from '../SideNav';
import { demoItems } from './demoItems';
import s from './SideNavGuidelines.module.css';
import { SideNavSpec } from './SideNavSpec';

/* The Side navigation page, laid out like the PDF: eight numbered sections. Section 08 (tokens) is generated from the token files. */

const Code = ({ children }: { children: ReactNode }) => <code className={s.code}>{children}</code>;
const student = { name: 'Divya K', detail: 'B.Tech CSE · 2027' };
const withBadge = demoItems.map((i) => (i.id === 'mentors' ? { ...i, badge: 2 } : i));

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

const Note = ({ title, children }: { title: string; children: ReactNode }) => (
  <div className={s.note}><h3>{title}</h3><p>{children}</p></div>
);

const Rail = ({ collapsed, label, activeId = 'assessment', items = demoItems }: { collapsed?: boolean; label: string; activeId?: string; items?: SideNavItem[] }) => (
  <div className={s.railCol}>
    {label}
    <div className={s.railFrame} style={{ width: collapsed ? undefined : undefined }}>
      <SideNav items={items} activeId={activeId} collapsed={collapsed} student={student} />
    </div>
  </div>
);

/* ---------- 01 Overview ---------- */
function Overview() {
  return (
    <div className={s.railPair}>
      <Rail label="Expanded · 248px" />
      <Rail collapsed label="Collapsed · 80px" />
      <div className={s.cardsStack} style={{ flex: 1, minWidth: 280 }}>
        <Note title="When to use">Every signed-in student page on tablet landscape and desktop. One active item at a time, always the section the page belongs to (an assessment detail page keeps Assessment active).</Note>
        <Note title="When not to use">Test-taking, proctored and full-screen flows. Hide the nav there so the student can&apos;t leave a timed test by accident; give a single Exit action in the test header instead.</Note>
        <Note title="Badges">A count shows only above zero, beside the label. In the collapsed nav it becomes an 8px dot on the icon, and the count moves into the tooltip.</Note>
      </div>
    </div>
  );
}

/* ---------- 02 Anatomy ---------- */
const parts: [string, ReactNode][] = [
  ['Container', '248px wide, white, 1px slate-200 right border, padding 24 / 16 / 20.'],
  ['Nav item', '48px tall, 12px radius, 14px side padding, 14px icon-to-label gap, 8px between items.'],
  ['Icon', '22px, currentColor. Stroke tracks the label: 1.75 at rest, 2.25 and a light fill when active.'],
  ['Label', 'Inter 15/20. 500 at rest, 700 when active. One line; truncate with an ellipsis.'],
  ['Active item', <>Light violet-100 fill, bold violet-800 label and a filled icon. The label and icon carry the state; the fill is a soft extra cue. Marked with <Code>aria-current=&quot;page&quot;</Code>.</>],
  ['Collapse toggle', 'A nav item styled as a button. Pinned above the divider.'],
  ['Divider', '1px slate-200, 16px above and below.'],
  ['Student', '40px avatar, name 15/20 bold, programme and batch 13/18 slate-600. Opens the profile.'],
  ['Log out', 'A nav item styled as a button. Always last.'],
];
function Anatomy() {
  return (
    <div className={s.railPair}>
      <Rail label="Expanded" />
      <ol className={s.legend} style={{ flex: 1, minWidth: 320 }}>
        {parts.map(([t, d], i) => (
          <li key={t}>
            <span className={s.pnum}>{i + 1}</span>
            <div><strong>{t}</strong><p>{d}</p></div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ---------- 03 Nav item states ---------- */
const mk = (id: string, label: string, icon: SideNavItem['icon'], force?: SideNavItem['forceState'], badge?: number): SideNavItem => ({ id, label, icon, href: '#', forceState: force, badge });
const stateCells: { name: string; note: string; item: SideNavItem; active?: boolean }[] = [
  { name: 'Default', note: 'slate-600 text, no fill', item: mk('c', 'Classroom', 'users') },
  { name: 'Hover', note: 'slate-100 fill, slate-900 text', item: mk('c', 'Classroom', 'users', 'hover') },
  { name: 'Focus (keyboard)', note: '2px violet-500 ring, 3px white gap', item: mk('c', 'Classroom', 'users', 'focus') },
  { name: 'Pressed', note: 'slate-200 fill', item: mk('c', 'Classroom', 'users', 'pressed') },
  { name: 'Active', note: 'violet-100 fill, violet-800, bold, filled icon', item: mk('a', 'Assessment', 'award'), active: true },
  { name: 'Active + hover', note: 'violet-150 fill #CFC9FF', item: mk('a', 'Assessment', 'award', 'hover'), active: true },
];
function States() {
  return (
    <>
      <h3 className={s.h3}>Expanded</h3>
      <div className={s.stateGrid}>
        {stateCells.map((c) => (
          <div key={c.name} className={s.stateCell}>
            <SideNavStage><SideNavLink item={c.item} active={c.active} /></SideNavStage>
            <b className={s.stateName}>{c.name}</b>
            <span className={s.stateNote}>{c.note}</span>
          </div>
        ))}
      </div>
      <h3 className={s.h3}>Collapsed</h3>
      <div className={s.stateGridCollapsed}>
        {stateCells.map((c) => (
          <div key={c.name} className={s.stateCell}>
            <SideNavStage collapsed><SideNavLink item={c.item} active={c.active} collapsed /></SideNavStage>
            <b className={s.stateName}>{c.name}</b>
            <span className={s.stateNote}>{c.note}</span>
          </div>
        ))}
      </div>
      <div className={s.stateGrid}>
        <div className={s.stateCell}>
          <SideNavStage><SideNavLink item={mk('m', 'Mentors', 'user-check', undefined, 2)} /></SideNavStage>
          <b className={s.stateName}>With a badge</b><span className={s.stateNote}>A count beside the label</span>
        </div>
        <div className={s.stateCell}>
          <SideNavStage collapsed><SideNavLink item={mk('m', 'Mentors', 'user-check', undefined, 2)} collapsed /></SideNavStage>
          <b className={s.stateName}>Badge, collapsed</b><span className={s.stateNote}>8px dot on the icon</span>
        </div>
        <div className={`${s.stateCell} ${s.tipDemo}`}>
          <SideNavStage collapsed><SideNavLink item={mk('c', 'Classroom', 'users', 'focus')} collapsed /></SideNavStage>
          <b className={s.stateName}>Collapsed tooltip</b><span className={s.stateNote}>Shows on hover and keyboard focus</span>
        </div>
      </div>
      <Note title="Hover and pressed only tint in slate">So the violet active item is always the strongest thing in the column. Focus uses a ring with a white gap, never a fill, so it shows on the active item too.</Note>
    </>
  );
}

/* ---------- 05 Responsive ---------- */
function Responsive() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className={s.bp}>
        <Note title="1280px and up">Expanded by default (248px). Content keeps its max width; the page does not reflow when the nav collapses, it just gains margin.</Note>
        <Note title="1024 – 1279px">Collapsed by default (80px) so content has room. Expand overlays the page rather than pushing it.</Note>
        <Note title="Under 1024px">Hidden. A menu button in the top bar opens the expanded nav as a drawer with a scrim. Esc, the scrim and choosing a destination all close it.</Note>
      </div>
      <div className={s.drawerDemo}>
        <button type="button" className={s.code} onClick={() => setOpen(true)} aria-haspopup="dialog">Open the drawer</button>
        <SideNavDrawer open={open} onClose={() => setOpen(false)}>
          <SideNav items={withBadge} activeId="assessment" student={student} onNavigate={() => setOpen(false)} />
        </SideNavDrawer>
        <p className={s.sub}>The student&apos;s choice to collapse is remembered per device (<Code>useSideNav</Code> does this). Breakpoints only decide the default.</p>
      </div>
    </>
  );
}

/* ---------- 08 Tokens ---------- */
function Tokens() {
  const paths = pathsWhere('sidenav.', 'component');
  return (
    <>
      <div className={`${s.tableWrap} ${s.tokTable}`}>
        <table className={s.table}>
          <thead><tr><th>Component token</th><th>Resolves to</th></tr></thead>
          <tbody>
            {paths.map((p) => (
              <tr key={p}>
                <td className={s.mono}>--gw-{p.replace('.', '-')}</td>
                <td className={s.mono}>{val(p)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className={s.cards3}>
        <Note title="New primitives"><Code>--color-violet-150</Code> (#CFC9FF), <Code>--size-22</Code>, <Code>--size-80</Code>, <Code>--size-248</Code>, <Code>--line-height-18</Code> and the focus shadow <Code>--shadow-ring-violet-gap-wide</Code> (3px gap, 2px ring).</Note>
        <Note title="New semantic tokens"><Code>--color-bg-nav-active</Code>, <Code>--color-bg-nav-active-hover</Code>, <Code>--size-sidenav-expanded</Code> / <Code>-collapsed</Code>, <Code>--size-nav-icon</Code>, <Code>--type-nav-*</Code>, <Code>--type-nav-meta-*</Code> and <Code>--shadow-focus-nav</Code>.</Note>
        <Note title="Reused as they are">Surface, subtle border, text, hover and pressed fills, the Button&apos;s brand violet, item height, spacing, avatar size, label type and motion. Nothing existing changed value.</Note>
      </div>
      <div className={s.cards2}>
        <div className={`${s.note} ${s.warn}`}><h3>Decision: item radius</h3><p>The PDF says 12px and names <Code>--radius-md</Code>, but Gateway&apos;s <Code>radius-md</Code> is 10px and <Code>radius-lg</Code> is 14px. The component keeps the PDF&apos;s 12px as a documented value; point it at the scale if 10 or 14 is acceptable.</p></div>
        <div className={`${s.note} ${s.warn}`}><h3>Decision: icon stroke</h3><p>The anatomy says 1.75 at rest and 2.25 when active; the measurements table says &quot;stroke 2, same&quot;. The component follows the anatomy.</p></div>
        <div className={`${s.note} ${s.warn}`}><h3>Decision: focus and badge colour</h3><p>The PDF gives #5B47FF (violet-500) for the focus ring and the badge. Gateway&apos;s <Code>focus-ring</Code> is indigo-500 and <Code>action-primary</Code> is purple-500 (#5E27F5), so the ring uses a new violet shadow and the badge uses the Button&apos;s brand violet.</p></div>
        <div className={`${s.note} ${s.warn}`}><h3>Decision: breakpoint and timing values</h3><p>1280px is the content max width (the PDF&apos;s expanded breakpoint), 1024 is <Code>breakpoint-1024</Code>. The 120ms label fade and 150ms state change are not on the motion scale, so 140ms is used.</p></div>
        <div className={`${s.note} ${s.warn}`}><h3>Not in the PDF</h3><p>Count badge size, the active icon fill opacity, the scrim opacity, the avatar colours and the tooltip look are chosen, not specified. The three numeric ones are marked provisional.</p></div>
        <div className={`${s.note} ${s.warn}`}><h3>Not built</h3><p>Hiding the nav in test flows, the top-bar menu button and moving focus back on close beyond the drawer itself are app concerns.</p></div>
      </div>
      <p className={s.foot}>Three tiers: primitives (raw values) → semantic (a job) → component (<Code>--gw-sidenav-*</Code>). Screens use semantic tokens, components use component tokens, and only <Code>tokens.css</Code> mentions a primitive.</p>
    </>
  );
}

export function SideNavGuidelines() {
  return (
    <div className={s.page}>
      <header className={s.hero}>
        <p className={s.eyebrow}>Gateway · Organism · Navigation</p>
        <h1 className={s.title}>Side navigation</h1>
        <p className={s.lead}>
          <b>The student app&apos;s main way around.</b> Seven destinations, a collapse toggle, the signed-in student and log out. It sits on the left of every page at desktop widths and folds into a drawer on small screens.
        </p>
      </header>

      <Section n="01" title="Overview" lead="Expanded is the default. Collapsed keeps every destination one click away and shows labels as tooltips."><Overview /></Section>
      <Section n="02" title="Anatomy" lead="Nine parts. Only the item list changes between products; the footer is fixed."><Anatomy /></Section>
      <Section n="03" title="Nav item states" lead="Hover and pressed only tint the fill in slate, so the violet active item is always the strongest thing in the column. Focus uses a ring with a white gap, never a fill."><States /></Section>

      <Section n="04" title="Measurements" lead="All values on the 4px grid. Touch targets are 48px tall, above the 44px minimum.">
        <Table
          head={['Property', 'Expanded', 'Collapsed', 'Token']}
          rows={[
            ['Width', '248px', '80px', <Code key="a">--gw-sidenav-w / --gw-sidenav-w-collapsed</Code>],
            ['Padding', '24 top, 16 sides, 20 bottom', 'same', <Code key="b">--gw-sidenav-pad-top / -pad-x / -pad-bottom</Code>],
            ['Item height', '48px', '48px square', <Code key="c">--gw-sidenav-item-h</Code>],
            ['Item radius', '12px', '12px', <Code key="d">--gw-sidenav-item-radius</Code>],
            ['Item side padding', '14px', '0, centred', <Code key="e">--gw-sidenav-item-pad-x</Code>],
            ['Gap between items', '8px', '8px', <Code key="f">--gw-sidenav-item-stack-gap</Code>],
            ['Icon', '22px, stroke 1.75 · active 2.25', 'same', <Code key="g">--gw-sidenav-icon-size / -icon-stroke</Code>],
            ['Icon to label', '14px', '—', <Code key="h">--gw-sidenav-item-gap</Code>],
            ['Label', 'Inter 15/20, 500 · active 700', 'hidden, in tooltip', <Code key="i">--gw-sidenav-label-*</Code>],
            ['Avatar', '40px', '40px', <Code key="j">--gw-sidenav-avatar-size</Code>],
            ['Collapse animation', 'width, 200ms standard ease', 'labels fade at 140ms', <Code key="k">--gw-sidenav-collapse-*</Code>],
            ['State change', 'background-color, color · 140ms ease-out', 'same', <>hover only under <Code>(hover: hover)</Code></>],
          ]}
        />
      </Section>

      <Section n="05" title="Responsive behaviour" lead="The student's choice to collapse is remembered per device. Breakpoints only decide the default."><Responsive /></Section>

      <Section n="06" title="Usage" lead="Keep it short and predictable. Students use it many times a day; anything that moves or renames itself costs them a second look.">
        <div className={s.pairs}>
          <Pair
            good={<div className={s.miniRail}><SideNavStage><SideNavLink item={mk('c', 'Courses', 'book-open')} /><SideNavLink item={mk('a', 'Assessment', 'award')} active /></SideNavStage></div>}
            bad={<div className={s.miniRail}><SideNavStage><SideNavLink item={mk('c', 'Courses', 'book-open')} active /><SideNavLink item={mk('a', 'Assessment', 'award')} active /></SideNavStage></div>}
            goodNote="One active item: the section the page lives in. Sub-pages keep their parent active."
            badNote="Two active items. Never highlight a parent and a child at once."
          />
          <Pair
            good={<div className={s.miniRail}><SideNavStage><SideNavLink item={mk('e', 'Code editor', 'terminal')} /><SideNavLink item={mk('m', 'Mock interview', 'video')} /></SideNavStage></div>}
            bad={<div className={s.miniRail}><SideNavStage><SideNavLink item={mk('e', 'Code editor and online compiler', 'terminal')} /><SideNavLink item={mk('m', 'Mock interview with AI', 'video')} /></SideNavStage></div>}
            goodNote="Short, sentence-case labels. One or two words: “Code editor”, “Mock interview”."
            badNote="Long labels truncate in the expanded nav and make the tooltip the only way to read them."
          />
        </div>
      </Section>

      <Section n="07" title="Accessibility" lead="Checked against WCAG 2.2 AA.">
        <Table
          head={['Requirement', 'How']}
          rows={[
            ['Landmark', <><Code>&lt;aside aria-label=&quot;Sidebar&quot;&gt;</Code> wrapping <Code>&lt;nav aria-label=&quot;Main&quot;&gt;</Code>. One main nav per page.</>],
            ['Current page', <><Code>aria-current=&quot;page&quot;</Code> on the active link. Colour is never the only signal; the label also turns bold.</>],
            ['Links and buttons', 'Destinations are links. Collapse and Log out are buttons, because they change state rather than navigate.'],
            ['Collapse toggle', <><Code>aria-expanded</Code> true/false and <Code>aria-controls=&quot;sidenav&quot;</Code>. Its name flips between “Collapse sidebar” and “Expand sidebar”.</>],
            ['Collapsed names', <>Every icon-only item has <Code>aria-label</Code> and a tooltip on hover and focus. Badges add the count to the name: “Mentors, 2 new”.</>],
            ['Keyboard', 'Tab moves through items in order. Enter follows a link; Enter or Space activates a button. The drawer traps focus and returns it to the menu button on close.'],
            ['Focus', '2px violet-500 ring outside a 3px white gap, so it reads on white and on the light active item.'],
            ['Contrast', 'Label slate-600 on white 7.6:1. Active label and icon violet-800 on violet-100 7.5:1. The light fill is only 1.35:1 against the white rail, so it is never the only signal: the active item also changes colour, weight (500 → 700) and icon (outline → filled), plus aria-current.'],
            ['Target size', '48px × full width (expanded) or 48px square (collapsed).'],
            ['Motion', 'Collapse animates width only. With reduced motion it switches instantly.'],
          ]}
        />
      </Section>

      <Section n="08" title="Tokens" lead="Component tokens point at Gateway semantic tokens, so a brand change flows through."><Tokens /></Section>
      <Section n="09" title="Spec for code" lead="Machine-readable version of this page. Engineers and code assistants read this first: where the source is, copy-paste code, and every prop."><SideNavSpec /></Section>
    </div>
  );
}
