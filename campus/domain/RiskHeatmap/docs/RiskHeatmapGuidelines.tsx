import type { ReactNode } from 'react';
import { SourceLinks } from '../../../components/shared/docs/SourceLinks';
import { base, c, Card, DoDont, Section, Table } from '../../../components/shared/docs/specKit';
import { Tooltip } from '../../../components/Tooltip';
import p from '../../LiveStudentCard/docs/LiveStudentCardGuidelines.module.css';
import { HeatmapOpenContext, RiskHeatmap, type RiskHeatmapStudent } from '../RiskHeatmap';
import { cohort, five, shrunk, students, three, two } from './samples';
import s from './RiskHeatmapGuidelines.module.css';

/* The Heatmap cell page, written from the PDF: same sections, numbers, wording and order. */

const LABEL = 'Cohort risk heatmap';
const Pair = ({ children }: { children: ReactNode }) => <div className={p.pair}>{children}</div>;
const Note = ({ title, children }: { title: string; children: ReactNode }) => (
  <p className={p.note}>
    <b>{title}</b> {children}
  </p>
);
const Grid = ({ of, current }: { of: RiskHeatmapStudent[]; current?: number }) => (
  <RiskHeatmap label={LABEL} students={of} currentId={current === undefined ? undefined : of[current]?.id} legend={false} />
);

const LEGEND: [string, string][] = [
  ['Square.', 'One student. 15 × 15px, 4px corners.'],
  ['Now viewing.', 'A blue ring with a white gap. The student shown in the main view.'],
  ['Gap.', '3px on every side.'],
  ['Tooltip.', 'Name and risk level, on hover or focus.'],
  ['Low risk.', 'Dashed and pale, so it stays in the background.'],
];

/* Callouts around the five squares at five times size: number, dot position, line. */
const CALLOUTS: [number, number, number, [number, number, number, number]][] = [
  [1, -80, 54, [-70, 54, 51, 1]],
  [2, 22, 124, [22, 94, 1, 20]],
  [3, 263, 124, [263, 55, 1, 59]],
  [4, 530, -52, [293, -52, 228, 1]],
  [5, 530, 54, [435, 54, 86, 1]],
];

const anatomy = students(['HHMLL'], { 0: 'Rohit Das' });

function Anatomy() {
  return (
    <div className={p.anatomy}>
      <div className={s.anatomyPlate}>
        <div className={s.figure}>
          <div className={s.still}><Grid of={anatomy} current={0} /></div>
          <div className={s.figTip}>
            <Tooltip content="Rohit Das · high risk" align="start" open><span /></Tooltip>
          </div>
          {CALLOUTS.map(([n, x, y, [lx, ly, w, h]]) => (
            <span key={n} aria-hidden="true">
              <span className={c.rule} style={{ left: lx, top: ly, width: w, height: h }} />
              <span className={`${c.numDark} ${s.dot}`} style={{ left: x, top: y }}>{n}</span>
            </span>
          ))}
        </div>
      </div>
      <ol className={`${p.legend} ${s.legend}`}>
        {LEGEND.map(([t, d], i) => (
          <li key={t}>
            <span className={c.numDark}>{i + 1}</span>
            <span><b className={base.strong}>{t}</b> {d}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** One high-risk square at twice the size, with the state held for the drawing. */
function State({ tip, ring, hover }: { tip?: boolean; ring?: boolean; hover?: boolean }) {
  const one = students(['H'], { 0: 'Neha Rao' });
  const square = (
    <span className={`${s.anchor} ${s.still} ${hover ? s.hovered : ''}`}><Grid of={one} current={ring ? 0 : undefined} /></span>
  );
  return <div className={s.big}>{tip ? <Tooltip content="Neha Rao · high risk" open>{square}</Tooltip> : square}</div>;
}

/** Three rows with one name held open. */
function TipDemo({ column, name }: { column: number; name: string }) {
  const list = three({ [column]: name });
  return (
    <HeatmapOpenContext.Provider value={list[column]?.id ?? null}>
      <div className={`${s.tipDemo} ${s.still}`}><Grid of={list} current={column} /></div>
    </HeatmapOpenContext.Provider>
  );
}

const Sheet = ({ className = '', children }: { className?: string; children: ReactNode }) => <div className={`${s.sheet} ${className}`}>{children}</div>;

const Scores = () => (
  <div className={s.scores}>
    {'88 88 88 88 88 44 44 44 12 12 12 12 12 12 12 12 12 44 12 88 12 12 12 12 12 12 12 12 12 12 12 12 12 12'.split(' ').map((n, i) => (
      <span key={i} data-score={n}>{n}</span>
    ))}
  </div>
);

const TOKENS: [string, [string, string][]][] = [
  ['Square', [['cell-size', '15px'], ['cell-gap', '3px'], ['cell-radius', '→ radius.chip']]],
  ['Risk', [['high', '→ color.risk.high.solid'], ['medium', '→ color.risk.watch.solid'], ['low-bg', '→ color.surface.muted'], ['low-border', '→ color.border.strong']]],
  ['Ring', [['ring-color', '→ color.action.default'], ['ring-width', '2px'], ['ring-gap', '→ color.surface.default']]],
];

const CODE = `import { RiskHeatmap } from '@/domain';

<RiskHeatmap
  label="Cohort risk heatmap"
  students={students}              // id, name, risk
  currentId="ACHINTYA2026"         // blue ring
  onSelect={openStudent}
  legend
/>`;

const prop = (name: string, type: string) => (
  <span className={p.prop}>
    <code>{name}</code>
    <span>{type}</span>
  </span>
);

export function RiskHeatmapGuidelines() {
  return (
    <div className={base.page}>
      <header>
        <p className={base.eyebrow}>Components</p>
        <h1 className={base.title}>Heatmap cell</h1>
        <p className={base.lead}>One small square for one student. Together, the squares show the whole class at a glance, so the proctor can spot trouble and jump to it.</p>
      </header>

      <Section n="01" title="Anatomy" intro="Five squares at 500%.">
        <Anatomy />
        <Pair>
          <Table head={['Property', 'Value']} rows={[
            ['Size', '15 × 15px, fixed'],
            ['Corners', '4px'],
            ['Gap', '3px'],
          ]} />
          <Table head={['Property', 'Value']} rows={[
            ['Per row', '17 squares in the 340px side panel'],
            ['Ring', '2px white, then 2px blue'],
            ['Content', 'None. No numbers, letters or icons inside.'],
          ]} />
        </Pair>
      </Section>

      <Section n="02" title="Risk levels" intro="The same levels as the Risk score badge and the student card.">
        <div className={c.cards3}>
          <Card white title="High" text="70 and above. Solid red."><div className={s.still}><Grid of={students(['HHHHH'])} /></div></Card>
          <Card white title="Medium" text="40 to 69. Solid amber."><div className={s.still}><Grid of={students(['MMMMM'])} /></div></Card>
          <Card white title="Low" text="Below 40, or no alert. Pale grey with a dashed border."><div className={s.still}><Grid of={students(['LLLLL'])} /></div></Card>
        </div>
        <Pair>
          <Note title="Why low risk is not green.">Most of the class is low risk. A wall of green would pull the eye away from the few red squares.</Note>
          <Note title="Why low risk is dashed.">Solid means “look here”. Dashed means “nothing to check”. It also separates low from the others without colour.</Note>
        </Pair>
      </Section>

      <Section n="03" title="States" intro="Each one shown on a high-risk square, at 200%.">
        <div className={s.four}>
          <Card white title="Default" text="Risk colour only."><State /></Card>
          <Card white title="Hover" text="2px blue outline and the name. Hover pointers only."><State tip hover /></Card>
          <Card white title="Focus" text="Blue ring and the name, from the keyboard."><State tip ring /></Card>
          <Card white title="Now viewing" text="The blue ring stays. No name unless hovered."><State ring /></Card>
        </div>
      </Section>

      <Section n="04" title="Grid and size" intro="The squares never change size. A bigger class gets more rows.">
        <div className={s.split}>
          <div className={s.stage}>
            <div className={s.panel}>
              <p className={s.panelTitle}>Cohort <span>176 students</span></p>
              <RiskHeatmap label={LABEL} students={cohort} currentId={cohort[0]?.id} />
            </div>
          </div>
          <div>
            <Table head={['Class', 'Rows', 'Grid height']} rows={[
              ['60 students', '4', '69px'],
              ['120 students', '8', '141px'],
              ['176 students', '11', '195px'],
              ['300 students', '18', '321px'],
            ]} />
            <div className={s.notes}>
              <Note title="Fixed at 15px.">Smaller squares are too hard to click and the ring would cover more of its neighbours. If the grid is taller than the space, the panel scrolls.</Note>
              <Note title="Fit to width.">As many 18px steps as the panel can hold, left aligned. The last row can be short.</Note>
            </div>
          </div>
        </div>
      </Section>

      <Section n="05" title="Desktop widths" intro="The heatmap sits in the 340px side panel, so it looks the same on every desktop screen. Only the student list above it changes.">
        <Table head={['Screen', 'Side panel', 'Squares per row', 'Grid, 176 students', 'Student list above', 'Rows you can see']} rows={[
          ['1280 × 720', '340px', '17', '303 × 195', '250px', 'About 2'],
          ['1366 × 768', '340px', '17', '303 × 195', '298px', 'Almost 3'],
          ['1440 × 900', '340px', '17', '303 × 195', '430px', '4'],
          ['1920 × 1080', '340px', '17', '303 × 195', '610px', '5 to 6'],
        ]} />
        <Pair>
          <Note title="Short window or big class.">The student list always keeps room for two rows (214px). After that, the heatmap scrolls inside its own box. It never pushes the list away.</Note>
          <Note title="Wide screens.">The panel does not grow at 1920. The extra width goes to the cameras.</Note>
        </Pair>
      </Section>

      <Section n="06" title="Tooltip" intro="The only place the name appears, so it must never be cut off.">
        <div className={c.cards3}>
          <Card white title="First three columns" text="Starts at the square’s left edge."><TipDemo column={0} name="Achintya Mishra" /></Card>
          <Card white title="Middle" text="Centred above the square."><TipDemo column={7} name="Isha Jain" /></Card>
          <Card white title="Last three columns" text="Ends at the square’s right edge."><TipDemo column={16} name="Aarav Gupta" /></Card>
        </div>
        <p className={p.after}>Text is always “Name · high risk”. Use the library Tooltip: 12px bold, dark background. One open at a time.</p>
      </Section>

      <Section n="07" title="Screens to align" intro="Where today’s Spotlight differs.">
        <Table head={['Part', 'Today', 'Change to']} rows={[
          ['Legend', 'High, Medium, Low in the latest screen', 'Add “Now viewing”, as on the canvas board'],
          ['Tooltip', '“Harveer Singh” points at the fourth square; he is the fifth', 'Arrow on the right student'],
          ['Ring', 'Covers 1px of the next square, because the ring is wider than the gap', 'Keep the ringed square on top of its neighbours'],
          ['Selected student', 'Square 1 is ringed, but Rohit Das is highlighted in the list', 'Square, list row and main view always show the same student'],
          ['Amber', '2.35 to 1 on white. Shapes need 3 to 1.', <>Darker amber, <code>color.feedback.warning.indicator</code>, is 3.49 to 1. <b className={base.strong}>To decide.</b></>],
          ['Red and amber', 'Told apart only by colour until you hover', <>Add ▲ and ◆ in the legend, or sort by level. <b className={base.strong}>To decide.</b></>],
        ]} />
      </Section>

      <Section n="08" title="Usage guidelines" intro="Three rules that keep it readable in one look.">
        <div className={c.usage}>
          <DoDont ok text="Keep squares at 15px and add rows."><Sheet><Grid of={five} /></Sheet></DoDont>
          <DoDont ok={false} text="Shrink the squares to fit a big class. Nobody can hit an 8px target."><Sheet className={s.shrunk}><Grid of={shrunk} /></Sheet></DoDont>
          <DoDont ok text="Show who is open with a ring. The risk colour stays."><Sheet><Grid of={two} current={5} /></Sheet></DoDont>
          <DoDont ok={false} text="Paint the open student blue. Their risk is lost."><Sheet className={s.painted}><Grid of={two} /></Sheet></DoDont>
          <DoDont ok text="Leave squares empty. The name is one hover away."><Sheet><Grid of={two} /></Sheet></DoDont>
          <DoDont ok={false} text="Put scores inside. At this size, nobody can read them."><Scores /></DoDont>
        </div>
      </Section>

      <Section n="09" title="Behaviour and accessibility" intro="How the grid works with a mouse, a keyboard and a screen reader.">
        <Pair>
          <Table head={['Topic', 'Rule']} rows={[
            ['Click', 'Opens that student in the main view. The ring and the list row move with it.'],
            ['Live updates', 'When a risk level changes, the square changes colour in place.'],
            ['Keyboard', 'The grid is one Tab stop. Arrow keys move, Enter opens. Without this, a proctor would press Tab 176 times.'],
            ['Focus and viewing', 'They look the same, so a focused square always shows its name too.'],
            ['Grid name', <><code>role=grid</code> named “Cohort risk heatmap”</>],
          ]} />
          <Table head={['Topic', 'Rule']} rows={[
            ['Square name', '“Achintya Mishra, high risk”'],
            ['Colour', 'Low is dashed. High and medium differ only by colour, so the name and level must be in the tooltip and the label.'],
            ['Contrast', 'Red on white 4.83 to 1, amber 2.35. Amber is below the 3 needed.'],
            ['Click area', '18px with the gap, below the 24px guideline. The student list beside it offers the same action at full size.'],
            ['Not drawn yet', 'Offline or not joined students, loading, and an empty class.'],
          ]} />
        </Pair>
      </Section>

      <Section n="10" title="Tokens" intro="Proposed component tokens. Each one points to a Campus token that already exists, or to a fixed size.">
        <div className={p.tokens}>
          {TOKENS.map(([title, rows]) => (
            <div key={title}>
              <h3 className={p.tokenTitle}>{title}</h3>
              {rows.map(([name, value]) => (
                <p key={name} className={p.token}><code>--cmp-heatmap-{name}</code> <span>{value}</span></p>
              ))}
            </div>
          ))}
        </div>
        <p className={p.after}>Reused as it is: <code>--cmp-tooltip-*</code> for the name.</p>
      </Section>

      <Section n="11" title="Spec for code" intro="Not in the library yet. This is the proposed API. The square is only used inside the grid, so the grid is the component.">
        <SourceLinks items={[
          { label: 'Tooltip source', path: 'campus/components/Tooltip' },
          { label: 'Component tokens', path: 'campus/tokens/component/component.json' },
        ]} />
        <Pair>
          <pre className={p.pre}><code>{CODE}</code></pre>
          <div className={p.rules}>
            <div className={p.ruleBox}>
              <h3>Must</h3>
              <ul>
                <li>Work out the level from the score, as the student card does.</li>
                <li>Keep one Tab stop for the whole grid.</li>
                <li>Give every square the name and level.</li>
              </ul>
            </div>
            <div className={p.ruleBox}>
              <h3>Must not</h3>
              <ul>
                <li>Resize the squares.</li>
                <li>Use green for low risk.</li>
                <li>Put text inside a square.</li>
              </ul>
            </div>
          </div>
        </Pair>
        <Pair>
          <Table head={['Prop', 'Notes']} rows={[
            [prop('students', '{ id, name, risk }[]'), 'Drawn in the order given.'],
            [prop('currentId', 'string'), 'The student in the main view.'],
            [prop('onSelect', 'function'), 'Gets the student’s id.'],
          ]} />
          <Table head={['Prop', 'Notes']} rows={[
            [prop('label', 'string'), 'Name for screen readers.'],
            [prop('legend', 'boolean'), 'Shows the four-item legend. Default on.'],
          ]} />
        </Pair>
        <h3 className={p.openTitle}>Open question</h3>
        <p>Should squares sit in risk order, or keep a fixed place? Suggested: a fixed place, because a proctor learns where a student is, and a new red square is easy to spot. The list beside it already sorts by risk.</p>
      </Section>
    </div>
  );
}
