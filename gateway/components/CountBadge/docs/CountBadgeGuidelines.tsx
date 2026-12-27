import { useState, type ReactNode } from 'react';
import { Button } from '../../Button';
import { Icon, type IconName } from '../../Icon';
import t from '../../../patterns/Table/docs/TableDocs.module.css';
import { Card, Code, Hero, New, Props, Rules, Section, Tokens, type PropRow, type TokenGroup } from '../../../patterns/Table/docs/docKit';
import { CountBadge, type CountBadgeProps } from '../CountBadge';
import { CountBadgeSpec } from './CountBadgeSpec';
import s from './CountBadgeGuidelines.module.css';

const Bell = ({ n, icon = 'bell', focus, children }: { n?: number; icon?: IconName; focus?: boolean; children?: ReactNode }) => (
  <span className={s.iconBtn} data-focus={focus || undefined}>
    <Icon name={icon} size="md" />
    {n === undefined ? children : <CountBadge appearance="brand" placement="corner">{n}</CountBadge>}
  </span>
);
const New3 = ({ n }: { n: number }) => <CountBadge appearance="brand">{n}</CountBadge>;
const Tab = ({ label, on, ...badge }: { label: string; on?: boolean } & CountBadgeProps) => (
  <span className={s.tab} data-on={on || undefined}>{label}<CountBadge isSelected={on} {...badge} /></span>
);
const Tabs = ({ children }: { children: ReactNode }) => <div className={`${s.panel} ${s.tabs}`}>{children}</div>;
const Chip = ({ label, n, on, off }: { label: string; n: number; on?: boolean; off?: boolean }) => (
  <button type="button" tabIndex={-1} className={s.chip} aria-pressed={on ?? false} data-off={off || undefined}>
    {label}<CountBadge isSelected={on} isDisabled={off}>{n}</CountBadge>
  </button>
);
const Heading = ({ appearance }: { appearance?: CountBadgeProps['appearance'] }) => (
  <div className={s.panel}><span className={s.heading}>Available to you <CountBadge appearance={appearance}>{24}</CountBadge></span></div>
);

/* ---------- 01 ---------- */
const parts: [string, string][] = [
  ['Pill', '20 tall, at least 20 wide, 6 at the sides. One digit makes a circle.'],
  ['Number', '12/16 bold, tabular figures so it doesn’t shift as it changes.'],
  ['Corner pill', '18 tall, 4 at the sides. Same 12 bold number.'],
  ['White ring', '2px around the corner pill, so it stays clear of the button’s outline.'],
];
const Mark = ({ n, x, y }: { n: number; x: number; y: number }) => <span className={s.mark} style={{ left: x, top: y }}>{n}</span>;
const Lead = ({ x, y, w = 1, h = 1 }: { x: number; y: number; w?: number; h?: number }) => <span className={s.line} style={{ left: x, top: y, width: w, height: h }} />;
const Dot = ({ x, y }: { x: number; y: number }) => <span className={s.dot} style={{ left: x, top: y }} />;
const Note = ({ x, y, children }: { x: number; y: number; children: ReactNode }) => <span className={s.note} style={{ left: x, top: y }}>{children}</span>;

/* ---------- 02 ---------- */
const P = (name: string, rest = '') => <><b>{name}</b><span className={s.rest}>{rest}</span></>;
const today: ReactNode[][] = [
  [P('Icon buttons', ' (chat, messages, notifications)'), '28, 31, 17a', 'New', '16 tall, 9 bold', 'Corner, brand'],
  ['', '17, 20', 'New', '18 tall, 10 bold, white border inside', 'Corner, brand'],
  ['', 'Placement hub, admin dashboard', 'New', '18 tall, 11 bold · 22 tall, 12 bold', 'Corner, brand'],
  [P('Side nav item', ' (Mentors 2)'), '22', 'New', '22 tall, 12 bold', '20, brand'],
  [P('Section heading', ' (Available to you 24)'), '17, 17a', 'Total', '20 tall, 12 at weight 600', '20, neutral'],
  [P('Section heading', ' (My drives 3, Waiting on you 9)'), 'Placement hub', 'Total', '20 tall, 12 bold · 28 tall, 13 bold', '20, neutral'],
  [P('Tab', ' (Marking scheme 4, Live 4)'), '20, Placement hub', 'Total', 'About 16 to 20 tall, 12 bold', '20, neutral · selected'],
  [P('Tab', ' (All 1,284, Mine 312)'), 'Q09', 'Total', '24 tall, white at 20% when selected', '20, neutral · selected'],
  [P('Filter chip', ' (Practice 18)'), '17a, 50', 'Total', '15 tall, 11 bold · 20 tall, 12 medium', '20, neutral · selected'],
  [P('Flag count', ' (Duplicates 12, Reported 6)'), 'Q02', 'Problem', '22 tall, 12 bold, status colours', '20, warning, danger, information'],
];

/* ---------- 04 ---------- */
const Fill = ({ c, hex }: { c: string; hex: string }) => <span style={{ whiteSpace: 'nowrap' }}><i className={s.sw} style={{ background: `var(--gw-color-${c})` }} />{hex}</span>;
const look = (name: string, badge: ReactNode, fill: [string, string], text: [string, string], contrast: string, use: string): ReactNode[] =>
  [name, badge, <Fill c={fill[0]} hex={fill[1]} />, <Fill c={text[0]} hex={text[1]} />, contrast, use];
const appearances: ReactNode[][] = [
  look('Brand', <New3 n={3} />, ['purple-500', '#5E27F5'], ['slate-0', '#FFFFFF'], '6.8:1', 'New or unread since the person last looked'),
  look('Neutral', <CountBadge>{24}</CountBadge>, ['slate-100', '#F1F5F9'], ['slate-600', '#475569'], '6.9:1', 'Totals. The default'),
  look('Neutral, selected', <CountBadge isSelected>{24}</CountBadge>, ['purple-100', '#ECE7FF'], ['purple-700', '#4114AF'], '9.0:1', 'Inside a selected tab, on white'),
  look('Neutral, selected on violet', <span className={`${s.looks} ${s.onViolet}`} aria-pressed="true" role="button"><CountBadge isSelected>{18}</CountBadge></span>, ['slate-0', '#FFFFFF'], ['purple-700', '#4114AF'], '10.8:1', 'Inside a filter chip that’s on'),
  look('Warning', <CountBadge appearance="warning">{12}</CountBadge>, ['amber-50', '#FFF2E0'], ['amber-700', '#B45309'], '4.6:1', 'Needs a look: duplicates'),
  look('Danger', <CountBadge appearance="danger">{6}</CountBadge>, ['red-50', '#FEF2F2'], ['red-700', '#B91C1C'], '5.9:1', 'Something is wrong: reported questions'),
  look('Information', <CountBadge appearance="information">{9}</CountBadge>, ['blue-50', '#EFF6FF'], ['blue-700', '#1D4ED8'], '6.2:1', 'Worth knowing: difficulty mismatch'),
];

/* ---------- 05 ---------- */
const In = ({ children }: { children: ReactNode }) => <span className={s.inCell}>{children}</span>;
const numbers: ReactNode[][] = [
  ['0', 'Hide the badge', 'Hide the badge', <In>Show <CountBadge>{0}</CountBadge> so the row doesn’t jump</In>],
  ['1 to 9', <In><New3 n={3} /> Exact</In>, <In><New3 n={3} /> Exact</In>, <In><CountBadge>{6}</CountBadge> Exact</In>],
  ['10 to 99', <In><CountBadge appearance="brand" max={9}>{24}</CountBadge> Stops at 9+</In>, <In><New3 n={24} /> Exact</In>, <In><CountBadge>{58}</CountBadge> Exact</In>],
  ['100 and up', <In><CountBadge appearance="brand" max={9}>{100}</CountBadge></In>, <In><New3 n={100} /> Stops at 99+</In>, <In><CountBadge>{1284}</CountBadge> Exact, with a comma from 1,000</In>],
  ['Not loaded yet', 'No badge', 'No badge', 'No badge. Never show 0 while loading'],
];

/* ---------- 06 motion ---------- */
function Live({ name, note, children }: { name: string; note: string; children: (n: number) => ReactNode }) {
  const [n, setN] = useState(0);
  return (
    <Card name={name} note={note}>
      <div className={s.arrows}>
        {children(n)}
        <Button size="sm" label="Add" onClick={() => setN(n + 1)} />
        <Button size="sm" label="Clear" onClick={() => setN(0)} />
      </div>
    </Card>
  );
}
const motion: ReactNode[][] = [
  ['New things arrive', 'Purple badge rises 4px and grows from 80%, once', '140ms, enter', <Code key="a">--gw-count-badge-pop-rise · -pop-scale</Code>],
  ['Number changes', 'The new number swaps in. Nothing moves', 'None', '—'],
  ['Cleared', 'Fades out with its last number. It never shrinks', '140ms, exit', <Code key="b">--gw-count-badge-duration</Code>],
  ['Page loads with a number', 'Fades in. Old news doesn’t pop', '140ms, enter', <Code key="c">--gw-count-badge-duration</Code>],
  ['Totals (grey and status colours)', 'Fade in with their heading, tab or chip. They never pop', '140ms, enter', <Code key="d">--gw-count-badge-duration</Code>],
  ['Reduced motion', 'Appears and clears at once', 'None', '—'],
];

/* ---------- 09 ---------- */
const Use = ({ ok, note, children }: { ok?: boolean; note: string; children: ReactNode }) => (
  <div className={t.uCell}>
    <div className={`${t.uWell} ${s.well}`}>{children}</div>
    <div className={`${t.uRule} ${ok ? t.uDo : t.uDont}`} />
    <p className={t.note2}><b className={ok ? t.okText : t.noText}>{ok ? 'Do.' : 'Don’t.'}</b> {note}</p>
  </div>
);
const WordTab = ({ label, word, on }: { label: string; word: string; on?: boolean }) => (
  <span className={s.tab} data-on={on || undefined}>{label}<span className={s.word2} data-on={on || undefined}>{word}</span></span>
);

/* ---------- 12, 13 ---------- */
const tk = (name: string) => <>{name} <New /></>;
const tokens: TokenGroup[] = [{ rows: [
  ['Height, min width', tk('--count-badge-size'), '—', '20', '20'],
  ['Corner height', tk('--count-badge-size-corner'), '—', '18', '18'],
  ['Side padding', tk('--count-badge-px'), '--space-1-5 · --space-1 (corner)', '6 · 4', '6 · 4'],
  ['Radius', tk('--count-badge-radius'), '--radius-pill', '999', '999'],
  ['Number', tk('--count-badge-text'), '--type-label-sm', '12/16 · 700', '12/16 · 700'],
  ['Ring', tk('--count-badge-ring'), '--bg-surface', '--slate-0', '2px #FFFFFF'],
  ['Brand', tk('--count-badge-brand-bg · -fg'), '--brand-fill-strong · --text-inverse', '--purple-500 · --slate-0', '#5E27F5', 'purple-500'],
  ['Neutral', tk('--count-badge-neutral-bg · -fg'), '--neutral-wash · --neutral-text', '--slate-100 · --slate-600', '#F1F5F9', 'slate-100'],
  ['Neutral, selected', tk('--count-badge-selected-bg · -fg'), '--bg-brand-wash · --text-on-brand-wash', '--purple-100 · --purple-700', '#ECE7FF', 'purple-100'],
  ['Warning', tk('--count-badge-warning-bg · -fg'), '--warning-wash · --warning-text', '--amber-50 · --amber-700', '#FFF2E0', 'amber-50'],
  ['Danger', tk('--count-badge-danger-bg · -fg'), '--error-wash · --error-text', '--red-50 · --red-700', '#FEF2F2', 'red-50'],
  ['Information', tk('--count-badge-info-bg · -fg'), '--info-wash · --info-text', '--blue-50 · --blue-700', '#EFF6FF', 'blue-50'],
  ['Fade and pop time', tk('--count-badge-duration'), '--motion-duration-fast', '--duration-140', '140ms'],
  ['Appear · clear easing', tk('--count-badge-easing-in · -out'), '--motion-easing-enter · -exit', '--easing-enter · -exit', '—'],
  ['Pop rise · scale', tk('--count-badge-pop-rise · -scale'), '—', '4px · 0.8', '4px · 0.8'],
] }];
const properties: PropRow[] = [
  ['children', 'number', 'required', 'The number. We format it: comma from 1,000, “+” over max.'],
  ['appearance', "'neutral' | 'brand' | 'warning' | 'danger' | 'information'", "'neutral'", 'What the number says. Atlassian has no brand; the other names are theirs.'],
  ['max', 'number | false', 'by place', '9 on icon buttons, 99 for new in the side nav, false for totals. Atlassian’s default is 99 everywhere.'],
  ['*placement', "'inline' | 'corner'", "'inline'", 'Corner sets the 18 size, the ring and the position on an Icon button.'],
  ['*isSelected', 'boolean', 'false', 'Set by Tabs and Filter chips, not by hand.'],
  ['*isDisabled', 'boolean', 'false', 'Set by the parent.'],
  ['*shouldHideZero', 'boolean', 'by appearance', 'True for brand, false for the rest.'],
  ['testId', 'string', '—', 'Adds data-testid.'],
];

export function CountBadgeGuidelines() {
  return (
    <div className={t.page}>
      <Hero
        title="Count badge"
        lead="A small number that says one of two things: how many new things are waiting (purple), or how many items are in this group (grey). It only shows a number, and it can’t be clicked; the button, tab or chip it sits on can."
        meta="From boards 17, 20, 28, 50, Q02, Q09 · 24 Dec 2026 · Proposed"
      />

      <Section n="01" title="Anatomy" lead="One pill, two placements: beside a label, or on the corner of an icon button.">
        <div className={`${s.anatomy} ${t.dots}`} inert>
          <div className={s.board}>
            <span className={s.word}>Questions</span>
            <span className={s.big} style={{ left: 676, top: 154 }}><CountBadge>{15}</CountBadge></span>
            <span className={s.big} style={{ left: 1028, top: 128 }}><Bell n={3} /></span>
            <Note x={509} y={26}>20 tall · min 20 · pad 6</Note><Mark n={1} x={687} y={34} /><Lead x={687} y={45} h={125} /><Dot x={687} y={170} />
            <Mark n={2} x={737} y={34} /><Note x={753} y={26}>12/16 · 700</Note><Lead x={737} y={45} h={128} /><Dot x={737} y={173} />
            <Note x={1033} y={26}>2px white</Note><Mark n={4} x={1117} y={34} /><Lead x={1117} y={45} h={65} /><Dot x={1117} y={110} />
            <Note x={1178} y={104}>18 tall · pad 4</Note><Mark n={3} x={1300} y={134} /><Lead x={1155} y={134} w={134} /><Dot x={1155} y={134} />
            <p className={s.caption}>Beside a label (Questions 15, board 20) and on an icon button (Notifications, board 28). Drawn at 3×.</p>
          </div>
        </div>
        <ol className={t.legend4}>
          {parts.map(([name, text], i) => <li key={name}><span className={t.pnumLight}>{i + 1}</span><div><h3>{name}</h3><p>{text}</p></div></li>)}
        </ol>
      </Section>

      <Section n="02" title="Where we use it today" lead="The same number is drawn more than ten ways: about 15 to 28 tall, text from 9 to 13, three weights. The last column is what each becomes.">
        <Rules head={['Place', 'Screens', 'Says', 'Today', 'With this spec']} rows={today} />
      </Section>

      <Section n="03" title="Placements" lead="From our own screens.">
        <div className={t.cards3} inert>
          <Card name="On an icon button" note="New things only. The corner is the one place that uses the 18 size.">
            <div className={s.row}><Bell n={3} icon="message-square" /><Bell n={2} icon="mail" /><Bell n={12} /></div>
          </Card>
          <Card name="In the side nav" note="New things only, at the right end of the row. Collapsed nav: move it to the icon’s corner.">
            <div className={`${s.panel} ${s.navItem}`}><span><Icon name="users" size="md" />Mentors</span><New3 n={2} /></div>
          </Card>
          <Card name="Beside a heading" note="How many items the section holds. 8 after the title."><Heading /></Card>
          <Card name="In a tab" note="How many items the tab holds. Follows the tab’s selected state.">
            <Tabs><Tab label="Marking scheme" on>{4}</Tab><Tab label="Questions">{15}</Tab></Tabs>
          </Card>
          <Card name="In a filter chip" note="How many results the filter gives. White when the chip is on.">
            <div className={s.row}><Chip label="All" n={24} /><Chip label="Practice" n={18} on /><Chip label="Exams" n={6} /></div>
          </Card>
          <Card name="On a flag" note="A total that is itself a problem. The label says what the problem is.">
            <div className={`${s.panel} ${s.flags}`}>
              <div>Duplicates<CountBadge appearance="warning">{12}</CountBadge></div>
              <div>Reported by students<CountBadge appearance="danger">{6}</CountBadge></div>
              <div>Difficulty mismatch<CountBadge appearance="information">{9}</CountBadge></div>
            </div>
          </Card>
        </div>
      </Section>

      <Section n="04" title="Appearance" lead="Colour carries the meaning, so pick by what the number says, not by how the screen looks.">
        <Rules head={['Appearance', 'Looks like', 'Fill', 'Text', 'Contrast', 'Use for']} rows={appearances} />
      </Section>

      <Section n="05" title="Numbers" lead="What to show at zero and when it gets big.">
        <Rules head={['Number', 'On an icon button', 'New, in the side nav', 'Total (heading, tab, chip)']} rows={numbers} />
      </Section>

      <Section n="06" title="States & motion" lead="The badge has no hover, pressed or focus state of its own. It follows what it sits on. It moves only when something new arrives, or when it clears.">
        <div className={t.cards4} inert>
          <Card name="Default and selected" note="Changes with the tab, at the same moment."><Tabs><Tab label="Questions">{15}</Tab><Tab label="Questions" on>{15}</Tab></Tabs></Card>
          <Card name="Focus" note="The ring goes around the button. The badge stays on top of it."><Bell n={3} focus /></Card>
          <Card name="Disabled" note="Text goes to slate 400 with the label."><Chip label="Exams" n={0} off /></Card>
          <Card name="Number changes" note="The new number swaps in with no motion. At zero the badge fades out in 140ms.">
            <div className={s.arrows}><New3 n={3} /><Icon name="arrow-right" size="sm" /><New3 n={2} /><Icon name="arrow-right" size="sm" /><span>hidden</span></div>
          </Card>
        </div>
        <div className={t.cards2}>
          <Live name="On an icon button" note="Press Add: the first one pops up, and later ones only change the number. Press Clear: it fades.">{(n) => <Bell n={n} />}</Live>
          <Live name="In the side nav" note="The same motion beside a label.">{(n) => <div className={`${s.panel} ${s.navItem}`}><span><Icon name="users" size="md" />Mentors</span><New3 n={n} /></div>}</Live>
        </div>
        <Rules head={['Moment', 'What happens', 'Time', 'Token']} rows={motion} />
      </Section>

      <Section n="07" title="Corner placement" lead="Set once, used on every icon button.">
        <div className={s.corner}>
          <div className={`${s.cornerStage} ${t.dots}`} inert><span className={s.x2}><Bell n={3} /></span><span className={s.x2}><Bell n={12} /></span></div>
          <Rules head={['Rule', 'Value']} rows={[
            ['Position on a 40 button', 'Pill starts 26 from the left edge and 6 above the top'],
            ['Growth', 'To the right, away from the icon. “9+” never moves left over the glyph'],
            ['Icon', 'Stays clear: the pill must not touch it'],
            ['Space between buttons', 'At least 12, so “9+” doesn’t reach the next one'],
            ['Hit area', 'The badge is part of the button. Clicking it opens the same popover'],
          ]} />
        </div>
      </Section>

      <Section n="08" title="Count badge or something else?" lead="Other small round numbers on our screens that aren’t count badges.">
        <Rules head={['Use', 'When', 'From our screens']} rows={[
          ['Count badge', 'How many', 'Questions 15 · 3 new messages'],
          ['Status pill (39)', 'A word, not a number', 'Live · Closed'],
          ['Stepper number', 'Which step, in order', '1 System check'],
          ['Streak chip', 'A score the student earned', '13-day streak'],
          ['Avatar group', 'How many more people', '+4 after the faces'],
          ['Plain text', 'The number needs a unit', '6 questions · 30 min'],
        ]} />
      </Section>

      <Section n="09" title="Usage guidelines" lead="Three pairs: do on top, don’t below.">
        <div className={t.cards3} inert>
          <Use ok note="Grey for totals. Nothing here is new, so nothing should ask for attention."><Heading /></Use>
          <Use ok note="Clear it when the person opens the list, not when they read each item."><Bell n={3} /></Use>
          <Use ok note="Counts on every tab in the row, or on none."><Tabs><Tab label="Marking scheme" on>{4}</Tab><Tab label="Questions">{15}</Tab></Tabs></Use>
          <Use note="Purple for a total. It looks unread and competes with the real alerts in the top bar."><Heading appearance="brand" /></Use>
          <Use note="A 9px number on top of the icon. It’s below our 12 minimum and hides the bell."><Bell><span className={s.tiny}>3</span></Bell></Use>
          <Use note="Words in a badge. Put the unit in the label, and use a status pill for “New”."><Tabs><WordTab label="Marking scheme" word="4 types" on /><WordTab label="Questions" word="New" /></Tabs></Use>
        </div>
      </Section>

      <Section n="10" title="Accessibility" lead="Keyboard and screen reader.">
        <Rules head={['Topic', 'Rule']} rows={[
          ['Name', <>The number belongs to the control’s name: <Code>aria-label="Notifications, 3 new"</Code>, “Questions, 15”. The badge itself is <Code>aria-hidden</Code>.</>],
          ['Capped numbers', '“9+” is read as “more than 9 new”, not “nine plus”.'],
          ['New arrivals', 'Don’t announce every change. The toast or the list does that.'],
          ['Not colour alone', 'New and total are told apart by place and label too: new sits on an icon or nav item, totals sit beside a title.'],
          ['Contrast', 'Every text and fill pair is at least 4.5:1 (section 04). Disabled is exempt.'],
          ['Text size', '12 is the smallest. The pill grows with browser text size; don’t lock its height in px at 200% zoom.'],
        ]} />
      </Section>

      <Section n="11" title="Against Gateway foundations" lead="What the boards and the style guide do differently, and what this spec settles.">
        <div className={t.cards4}>
          <div className={t.warn}><h3>Text below 12</h3><p>Icon buttons use 9, 10 and 11. The style guide’s smallest size is 12, so the corner pill is 18 tall with a 12 number.</p></div>
          <div className={t.warn}><h3>Old purples</h3><p>Boards 22, 28 and 31 use #5B47FF, and selected tabs use #DEDAFF. The tokens now say #5E27F5 and #ECE7FF, so this spec uses those.</p></div>
          <div className={t.warn}><h3>Weight</h3><p>Counts use 500, 600, 700. All become 700. Filter chips (50) shows 500 and needs the same change.</p></div>
          <div className={t.warn}><h3>Square count in filter tabs</h3><p>Style guide §17.6 draws a 22 square badge with a border. This spec uses the pill there too. Needs your decision.</p></div>
        </div>
      </Section>

      <Section n="12" title="Tokens" lead="Component → semantic → primitive.">
        <Tokens groups={tokens} />
      </Section>

      <Section n="13" title="Properties" lead="Named after Atlassian’s Badge. GATEWAY marks our additions, in the same naming style.">
        <Props rows={properties} />
        <p className={t.foot}>Story IDs when built: <Code>gateway-components-count-badge--guidelines</Code>, <Code>--playground</Code>. Inventory row A-P05. Atlassian’s style prop is left out on purpose, so colours can’t be set by hand.</p>
      </Section>

      <Section n="14" title="Spec for code" lead="Machine-readable version of this page. Engineers and code assistants read this first: where the source is, copy-paste code, and every prop.">
        <CountBadgeSpec />
      </Section>
    </div>
  );
}
