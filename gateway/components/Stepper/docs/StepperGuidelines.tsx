import { Fragment, type ReactNode } from 'react';
import { Checkbox } from '../../Checkbox';
import { StepMarker, Stepper, type StepperStep } from '../Stepper';
import s from './StepperGuidelines.module.css';
import { StepperSpec } from './StepperSpec';

/* The Stepper page, written from the PDF: same sections, numbers, wording and order. */

const noop = () => {};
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

const TAG = 'In progress · you’re here';

/* ---------- Step data used by several figures ---------- */
const phaseSteps: StepperStep[] = [
  { id: 'a', state: 'done', title: 'Control flow and Boolean logic', action: 'Revisit', onActivate: noop },
  { id: 'b', state: 'current', number: 5, tag: TAG, title: 'Modules, packages, pip and virtual environments' },
  { id: 'c', state: 'upcoming', number: 6, title: 'Git and GitHub version control workflow' },
  { id: 'd', state: 'upcoming', number: 7, title: 'Classes, objects and instance methods' },
];
const process: StepperStep[] = [
  { id: 'a', state: 'current', number: 1, title: 'Learn your baseline', description: 'Take it once. See what you know in each subject.' },
  { id: 'b', state: 'upcoming', number: 2, title: 'Practise the gaps', description: 'Get a short set on your weakest topic.' },
  { id: 'c', state: 'upcoming', number: 3, title: 'Beat your best', description: 'Retake and watch each subject grow.' },
];

/* ---------- 01 Anatomy ---------- */
const anatomySteps: StepperStep[] = [
  { id: 'a', state: 'done', title: 'Control flow and Boolean logic', description: 'Done · 4 of 11', action: 'Revisit', onActivate: noop },
  { id: 'b', state: 'current', number: 5, tag: TAG, title: 'Modules, packages, pip and virtual environments', description: 'Import modules safely and install pinned dependencies with pip.' },
  { id: 'c', state: 'upcoming', number: 6, title: 'Git and GitHub version control workflow', description: 'Branch, commit and push with a useful README.' },
];

function AnatomyFigure() {
  const right = (n: number, y: number, from: number, label: string) => (
    <>
      <i className={s.aLeader} style={{ left: from, top: y, width: 1011 - from }} />
      <i className={s.aDot} style={{ left: from - 3, top: y - 3 }} />
      <span className={s.aPin} style={{ left: 999, top: y - 12 }}>{n}</span>
      <span className={s.aLabel} style={{ left: 1030, top: y + 8 }}>{label}</span>
    </>
  );
  const left = (n: number, y: number, to: number, label: string) => (
    <>
      <i className={s.aLeader} style={{ left: 62, top: y, width: to - 62 }} />
      <i className={s.aDot} style={{ left: to - 3, top: y - 3 }} />
      <span className={s.aPin} style={{ left: 38, top: y - 12 }}>{n}</span>
      <span className={s.aLabel} style={{ left: 38, top: y + 10 }}>{label}</span>
    </>
  );
  return (
    <div className={`${s.anatomy} ${s.dots}`}>
      <div className={s.aZoom}><Stepper label="Anatomy" steps={anatomySteps} /></div>
      {right(6, 82, 802, '13/18 · 500 · purple 500')}
      {right(3, 218, 629, '11/16 · 500 · caps')}
      {right(4, 268, 775, '15/22 · 700 current, 500 others')}
      {right(5, 361, 759, '13/19 · 400 · slate 600')}
      {left(2, 150, 190, '2 · 4 clear')}
      {left(1, 219, 160, '32 × 32 · circle')}
      <span className={s.aRedV} style={{ left: 233, top: 148, height: 39 }} />
      <span className={s.aRedLabel} style={{ left: 243, top: 158 }}>20</span>
      <span className={s.aRedH} style={{ left: 223, top: 263, width: 32 }} />
      <span className={s.aRedLabel} style={{ left: 224, top: 270 }}>16</span>
      <p className={s.aCaption}>Shown at 2× · vertical, three steps. Purple = parts, red = spacing.</p>
    </div>
  );
}

const parts: { title: string; body: ReactNode }[] = [
  { title: 'Marker', body: '32 × 32 circle (vertical) or 28 × 28 (horizontal). Holds a check, the step number or an icon. Its fill carries the state; never resized inside one stepper.' },
  { title: 'Connector', body: '2px line, radius 1, 4px clear of each marker. Slate 200 ahead of the learner, green 600 behind them, so the line shows how far they’ve come.' },
  { title: 'Status tag', body: 'Current step only. 11/16 medium, uppercase, violet 100 on violet 800. Says it in words: “In progress · you’re here”.' },
  { title: 'Title', body: '15/22 (vertical) or 14/20 (horizontal). Medium; bold on the current step. Names the outcome, not “Step 2”.' },
  { title: 'Description', body: '13/19 regular, slate 600. One line of what happens in the step. Optional; keep it on every step or none.' },
  { title: 'Action', body: 'Optional text link on done steps (“Revisit”). Only done and current steps are interactive; upcoming steps are not links.' },
];

/* ---------- 03 Step states ---------- */
const Conn = ({ done }: { done?: boolean }) => <span className={`${s.conn} ${done ? s.connDone : ''}`} />;
const stateRows: ReactNode[][] = [
  [<b key="s">Done</b>, <StepMarker key="v" state="done" />, <StepMarker key="h" state="done" size="md" />, <Conn key="c" done />, 'Finished. Green 600 fill, white check. Connector after it turns green.', 'Medium · slate 900', 'Revisit link optional'],
  [<b key="s">Current</b>, <StepMarker key="v" state="current" number={5} />, <StepMarker key="h" state="current" number={5} size="md" />, <Conn key="c" />, 'Where the learner is. Purple 500 fill, white number, 4px violet 100 halo, status tag.', 'Bold · slate 900', <Code key="b">aria-current=&quot;step&quot;</Code>],
  [<b key="s">Upcoming</b>, <StepMarker key="v" state="upcoming" number={6} />, <StepMarker key="h" state="upcoming" number={6} size="md" />, <Conn key="c" />, 'Not started yet. White fill, 1.5px slate 300 border, slate 600 number.', 'Medium · slate 900', 'Not a link'],
  [<b key="s">Gate</b>, <StepMarker key="v" state="gate" />, <StepMarker key="h" state="gate" size="md" />, <Conn key="c" />, 'A checkpoint that closes the sequence. Orange 50 fill, orange 700 flag icon, orange caption above the title.', 'Medium · slate 900', 'Says what opens it'],
  [<b key="s">Locked</b>, <StepMarker key="v" state="locked" />, <StepMarker key="h" state="locked" size="md" />, <Conn key="c" />, 'Can’t start until something else happens (a date, a pass mark). Slate 100 fill, slate 500 lock; title slate 500.', 'Medium · slate 500', 'Reason in the description'],
];

const interactiveStep = (force?: 'hover' | 'focus'): StepperStep[] => [{ id: 'x', state: 'done', title: 'Control flow and Boolean logic', onActivate: noop, forceState: force }];

/* ---------- 05 Patterns ---------- */
const gateList: StepperStep[] = [
  { id: 'a', state: 'done', title: 'Setup' }, { id: 'b', state: 'done', title: 'REPL' }, { id: 'c', state: 'done', title: 'Scripts' }, { id: 'd', state: 'done', title: 'Control flow' },
  { id: 'e', state: 'current', number: 5, tag: TAG, title: 'Modules, packages, pip and virtual environments' },
  { id: 'f', state: 'upcoming', number: 6, title: 'Git and GitHub version control workflow' },
  { id: 'g', state: 'gate', caption: 'Phase checkpoint', title: 'Phase practice checkpoint', description: '60% to pass · opens when all 11 milestones are done' },
];
const afterAttempt: StepperStep[] = [
  { id: 'a', state: 'done', title: 'Learn your baseline', description: 'Attempt 1 · 12 Dec' },
  { id: 'b', state: 'current', number: 2, tag: 'Up next', title: 'Practise the gaps' },
  { id: 'c', state: 'locked', title: 'Beat your best', description: 'Opens after the practice set' },
];
const horizontalProgress: StepperStep[] = [
  { id: 'a', state: 'done', title: 'Learn your baseline' },
  { id: 'b', state: 'current', number: 2, title: 'Practise the gaps' },
  { id: 'c', state: 'upcoming', number: 3, title: 'Beat your best' },
];

const Pat = ({ title, note, children }: { title: string; note: ReactNode; children: ReactNode }) => (
  <div className={s.pat}>
    <div className={`${s.patStage} ${s.dots}`}><div className={s.patCard}>{children}</div></div>
    <h3 className={s.patTitle}>{title}</h3>
    <p className={s.foot}>{note}</p>
  </div>
);

/* ---------- 06 Usage ---------- */
const Usage = ({ ok, note, children, tall }: { ok: boolean; note: ReactNode; children: ReactNode; tall?: boolean }) => (
  <div className={s.uCell}>
    <div className={`${s.uWell} ${tall ? s.uTall : ''}`}><div className={s.uCard}>{children}</div></div>
    <div className={`${s.uRule} ${ok ? s.uDo : s.uDont}`} />
    <p className={`${s.foot} ${s.uNote}`}><b className={ok ? s.okText : s.noText}>{ok ? 'Do.' : 'Don’t.'}</b> {note}</p>
  </div>
);
const dotted = (c: string, t: string) => <li key={t}><i className={s.dotMark} style={{ background: c }} />{t}</li>;
const nine = ['Setup', 'REPL', 'Scripts', 'Control', 'Modules', 'Git', 'OOP', 'Packaging', 'Arrays'];

/* ---------- 10 Tokens ---------- */
const sw = (hex: string) => <span className={s.swatch} style={{ background: hex }} />;
type Tok = [string, ReactNode, ReactNode, ReactNode, ReactNode];
const tokenGroups: { group: string; rows: Tok[] }[] = [
  { group: 'Done', rows: [
    ['Marker fill', '--stp-done-bg', <>--status-success-fill-step <New /></>, '--green-600', <span className={s.valRow} key="v">{sw('#059669')}#059669</span>],
    ['Marker fill · hover', '--stp-done-bg-hover', '--status-success-fill-strong', '--green-700', <span className={s.valRow} key="v">{sw('#047857')}#047857</span>],
    ['Glyph', '--stp-done-fg', '--text-inverse', '--slate-0', <span className={s.valRow} key="v">{sw('#FFFFFF')}#FFFFFF</span>],
    ['Connector after', <>--stp-line-done <New /></>, '--status-success-fill-step', '--green-600', <span className={s.valRow} key="v">{sw('#059669')}#059669</span>],
  ] },
  { group: 'Current', rows: [
    ['Marker fill', '--stp-current-bg', '--action-primary', '--purple-500', <span className={s.valRow} key="v">{sw('#5E27F5')}#5E27F5</span>],
    ['Number', '--stp-current-fg', '--text-inverse', '--slate-0', <span className={s.valRow} key="v">{sw('#FFFFFF')}#FFFFFF</span>],
    ['Halo', <>--stp-current-halo <New /></>, <>--shadow-focus-tint <New /></>, '--violet-100', '0 0 0 4px #DEDAFF'],
    ['Tag', '--stp-tag-bg · --stp-tag-fg', <>--bg-brand-subtle · --text-on-brand-subtle <New /></>, '--violet-100 · --violet-800', <span className={s.valRow} key="v">{sw('#DEDAFF')}#DEDAFF · #3A23B3</span>],
  ] },
  { group: 'Upcoming', rows: [
    ['Marker fill', '--stp-upcoming-bg', '--bg-surface', '--slate-0', <span className={s.valRow} key="v">{sw('#FFFFFF')}#FFFFFF</span>],
    ['Marker border', '--stp-upcoming-border', '--border-default', '--slate-300', <span className={s.valRow} key="v">{sw('#CBD5E1')}#CBD5E1 · 1.5px</span>],
    ['Number', '--stp-upcoming-fg', '--text-secondary', '--slate-600', <span className={s.valRow} key="v">{sw('#475569')}#475569</span>],
    ['Connector', '--stp-line', '--border-subtle', '--slate-200', <span className={s.valRow} key="v">{sw('#E2E8F0')}#E2E8F0</span>],
  ] },
  { group: 'Gate · Locked', rows: [
    ['Gate fill · icon', '--stp-gate-bg · --stp-gate-fg', <>--status-gate-bg · --status-gate-fg <New /></>, <>--orange-50 · --orange-700</>, <span className={s.valRow} key="v">{sw('#FFF1E5')}#FFF1E5 · #994400</span>],
    ['Locked fill · icon', '--stp-locked-bg · --stp-locked-fg', '--bg-subtle · --text-muted', '--slate-100 · --slate-500', <span className={s.valRow} key="v">{sw('#F1F5F9')}#F1F5F9 · #64748B</span>],
    ['Locked title', '--stp-locked-title', '--text-muted', '--slate-500', <span className={s.valRow} key="v">{sw('#64748B')}#64748B</span>],
  ] },
  { group: 'Size, type & motion', rows: [
    ['Marker · vertical', <>--stp-marker-lg <New /></>, <>--size-control-step-lg <New /></>, '--size-32', '32px'],
    ['Marker · horizontal', <>--stp-marker-md <New /></>, <>--size-control-step-md <New /></>, <>--size-28 <New /></>, '28px'],
    ['Connector', '--stp-line-width · --stp-line-gap', '—', '—', '2px · 4px clear'],
    ['Marker → text', '--stp-gap', <>--space-inline-lg <New /></>, '--space-4', '16px'],
    ['Between steps', '--stp-step-gap', <>--space-stack-lg <New /></>, '--space-5', '20px (16 dense)'],
    ['Title', '--stp-title-font-*', <>--type-step-title <New /></>, <>--font-size-15 · --line-height-22 <New /></>, '500 · 15 / 22 (700 current)'],
    ['Description', '--stp-desc-font-*', <>--type-step-desc <New /></>, <>--font-size-13 · --line-height-19 <New /></>, '400 · 13 / 19'],
    ['Focus ring', '--stp-focus', '--shadow-focus-soft', '--violet-200', '0 0 0 4px #C4AEFF'],
    ['Motion', '--stp-duration · --stp-easing', '--motion-duration-base · --motion-easing-standard', '--duration-200 · --easing-standard', '200ms'],
  ] },
];

export function StepperGuidelines() {
  return (
    <div className={s.page}>
      <header className={s.hero}>
        <p className={s.eyebrow}>Design system v1.1 · 02 Components · Gateway</p>
        <h1 className={s.title}>Stepper</h1>
        <div className={s.heroRow}>
          <p className={s.lead}>Two orientations, five step states. A stepper shows where a learner is in an ordered sequence: the milestones of a phase, or the stages of a short process. Anatomy, states, patterns, usage, accessibility and tokens on one page.</p>
          <p className={s.meta}>From boards 14 and 20d · 14 Dec 2026 · Proposed</p>
        </div>
      </header>

      <Section n="01" title="Anatomy" lead="A marker per step, a connector between them, and the step’s words. The connector is drawn per step so its colour can show progress.">
        <AnatomyFigure />
        <ol className={s.legend3}>
          {parts.map((p, i) => (
            <li key={p.title}><span className={s.pnum}>{i + 1}</span><div><h3>{p.title}</h3><p>{p.body}</p></div></li>
          ))}
        </ol>
      </Section>

      <Section n="02" title="Orientations" lead="Same states and tokens in both. Pick by the number of steps and how much each one needs to say.">
        <div className={s.cards2}>
          <div className={s.orient}>
            <div className={s.orientHead}><h3>Vertical</h3><span>Board 14 · Phase detail milestones</span></div>
            <div className={s.panel}><Stepper label="Milestones" steps={phaseSteps} /></div>
            <p className={s.foot}>For long sequences with detail per step: milestones, phases, a course outline. Any number of steps; titles can wrap. Marker 32.</p>
          </div>
          <div className={s.orient}>
            <div className={s.orientHead}><h3>Horizontal</h3><span>Board 20d · Beat your own best</span></div>
            <div className={s.panel}><Stepper label="Beat your own best" orientation="horizontal" restack={false} steps={process} /></div>
            <p className={s.foot}>For a short process explained at a glance: 2–4 steps, titles of two to four words. Marker 28. Stacks to vertical under 560px of width.</p>
          </div>
        </div>
      </Section>

      <Section n="03" title="Step states" lead="Five states. Each one differs by fill, glyph and words, never by colour alone. Only done steps (and the current step, when it opens something) take hover and focus.">
        <Table head={['State', 'Vertical 32', 'Horizontal 28', 'Connector after', 'What it means and looks like', 'Title', 'Behaviour']} rows={stateRows} cls={s.stateTable} />
        <h3 className={s.group}>Interactive steps</h3>
        <div className={s.cards3}>
          {([['Default', undefined, 'Done step with a Revisit link.'], ['Hover', 'hover', 'Marker darkens to green 700; the title underlines. No lift or shadow.'], ['Focused', 'focus', 'Keyboard focus draws the 4px violet 200 ring around the whole row, as on Button and Checkbox.']] as const).map(([name, force, text]) => (
            <div key={name} className={s.orient}>
              <div className={s.orientHead}><h3 className={s.small2}>{name}</h3></div>
              <div className={`${s.panel} ${s.panelTight}`}><Stepper label={`${name} step`} steps={interactiveStep(force)} /></div>
              <p className={s.foot}>{text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section n="04" title="Size & spacing" lead="Two marker sizes, one per orientation. Change the spacing for the context, never the marker inside one stepper.">
        <Table
          head={['Variant', 'Marker', 'Number', 'Connector', 'Spacing', 'Type', 'Use for']}
          rows={[
            [<b key="a">Vertical</b>, '32', '14 · bold (current) / medium', '2 · 4 clear of marker', '16 marker → text · 20 between steps', 'Title 15/22 · desc 13/19', 'Milestones, phase outline'],
            [<b key="a">Vertical, dense</b>, '32', '14', '2', '16 · 16 between steps', 'Title only', 'Inside a card or side panel'],
            [<b key="a">Horizontal</b>, '28', '13 · bold / medium', '2 · 8 clear of marker', '12 between steps · 8 marker → title', 'Title 14/20 · desc 12/17', '2–4 step explainers'],
            [<b key="a">Touch</b>, '32', '14', '2', 'Interactive rows ≥ 44 tall', 'Same as vertical', 'Student app, phones'],
          ]}
        />
      </Section>

      <Section n="05" title="Patterns" lead="The four shapes the Plan and Assessment screens need.">
        <div className={s.patGrid}>
          <Pat title="Milestone list with a gate" note="Board 14. Done steps collapse into one summary row; the checkpoint closes the list as a gate.">
            <Stepper label="Milestones, 4 of 11 done" steps={gateList} collapseDone={{ title: '4 milestones completed', description: 'Setup · REPL · scripts · control flow' }} />
          </Pat>
          <Pat title="Process explainer" note="Board 20d before attempt 1. Nothing is done yet, so step 1 is current and the rest are upcoming.">
            <Stepper label="Beat your own best" orientation="horizontal" restack={false} steps={process} />
          </Pat>
          <Pat title="Same process, in progress" note="After attempt 1 (proposal). Step 3 stays locked until the practice set is done; the description says why.">
            <Stepper label="Beat your own best" steps={afterAttempt} />
          </Pat>
          <Pat title="Horizontal, in progress" note="The 20d explainer once a learner has started: the connector behind them turns green.">
            <Stepper label="Beat your own best" orientation="horizontal" restack={false} steps={horizontalProgress} />
          </Pat>
        </div>
      </Section>

      <Section n="06" title="Usage guidelines" lead="Five do/don’t pairs from the Plan and Assessment screens.">
        <div className={s.usageGrid}>
          <Usage ok note="State in shape and words: check, number, “you’re here”.">
            <Stepper label="Milestones" steps={[{ id: 'a', state: 'done', title: 'Control flow' }, { id: 'b', state: 'current', number: 5, tag: 'You’re here', title: 'Modules and pip' }, { id: 'c', state: 'upcoming', number: 6, title: 'Git and GitHub' }]} />
          </Usage>
          <Usage ok={false} note="Coloured dots alone; the state is lost without colour.">
            <ul className={s.dotList}>{dotted('var(--gw-color-status-success-fill-step)', 'Control flow')}{dotted('var(--gw-color-action-primary)', 'Modules and pip')}{dotted('var(--gw-color-border-default)', 'Git and GitHub')}</ul>
          </Usage>
          <Usage ok note="Horizontal for 2–4 short steps.">
            <Stepper label="Beat your best" orientation="horizontal" restack={false} steps={[{ id: 'a', state: 'current', number: 1, title: 'Learn your baseline' }, { id: 'b', state: 'upcoming', number: 2, title: 'Practise the gaps' }, { id: 'c', state: 'upcoming', number: 3, title: 'Beat your best' }]} />
          </Usage>
          <Usage ok={false} note="Nine steps across: titles truncate and markers crowd.">
            <div className={s.nine}>
              {nine.map((t, i) => (
                <span key={t} className={s.nineCol}>
                  <StepMarker state={i < 4 ? 'done' : i === 4 ? 'current' : 'upcoming'} number={i + 1} size="md" />
                  <span className={s.nineTitle}>{t}</span>
                </span>
              ))}
            </div>
          </Usage>
          <Usage ok note="Collapse done steps; the current one stays above the fold.">
            <Stepper label="Milestones" steps={[...gateList.slice(0, 4), { id: 'e', state: 'current', number: 5, tag: 'You’re here', title: 'Modules, packages and pip' }]} collapseDone={{ title: '4 milestones completed', description: 'Setup · REPL · scripts · control flow' }} />
          </Usage>
          <Usage ok={false} tall note="Every done step at full height pushes “you’re here” down.">
            <Stepper label="Milestones" steps={[
              { id: 'a', state: 'done', title: 'Python 3.13 installation' }, { id: 'b', state: 'done', title: 'REPL and debugging' }, { id: 'c', state: 'done', title: 'Installation, REPL and scripts' }, { id: 'd', state: 'done', title: 'Control flow and Boolean logic' },
              { id: 'e', state: 'current', number: 5, title: 'Modules, packages and pip' },
            ]} />
          </Usage>
          <Usage ok note="Titles name the outcome of each step.">
            <Stepper label="Beat your best" steps={[{ id: 'a', state: 'current', number: 1, title: 'Learn your baseline' }, { id: 'b', state: 'upcoming', number: 2, title: 'Practise the gaps' }, { id: 'c', state: 'upcoming', number: 3, title: 'Beat your best' }]} />
          </Usage>
          <Usage ok={false} note="“Step 1, Step 2” repeats the marker and says nothing.">
            <Stepper label="Steps" orientation="horizontal" restack={false} steps={[{ id: 'a', state: 'current', number: 1, title: 'Step 1' }, { id: 'b', state: 'upcoming', number: 2, title: 'Step 2' }, { id: 'c', state: 'upcoming', number: 3, title: 'Step 3' }]} />
          </Usage>
          <Usage ok note="Things to tick off in any order are a checklist (Checkbox).">
            <div className={s.checks}><Checkbox label="Webcam on" /><Checkbox label="Full screen" /><Checkbox label="College ID ready" /></div>
          </Usage>
          <Usage ok={false} note="A stepper implies an order that isn’t there.">
            <Stepper label="Checks" steps={[{ id: 'a', state: 'upcoming', number: 1, title: 'Webcam on' }, { id: 'b', state: 'upcoming', number: 2, title: 'Full screen' }, { id: 'c', state: 'upcoming', number: 3, title: 'College ID ready' }]} />
          </Usage>
        </div>
      </Section>

      <Section n="07" title="Placement & layout" lead="Where steppers sit, and how they hold up when the space changes.">
        <div className={s.cards3}>
          <Note n={1} title="Vertical sits in a card">Inside a white card (radius 16, padding 22 · 24) with an H2 and a one-line rule on the right, as on board 14: “In order · each unlocks the next”.</Note>
          <Note n={2} title="Horizontal sits in a panel">Inside a slate 50 panel (radius 12, padding 24) under a short heading. Full width of its column; steps share the width equally.</Note>
          <Note n={3} title="Marker column is fixed">The marker column is exactly the marker width; text starts 16 after it. Titles that wrap stay in the text column, never under the marker.</Note>
          <Note n={4} title="Current step in view">On load, scroll the list so the current step is visible. Over 3 done steps: collapse them into a summary row that expands in place.</Note>
          <Note n={5} title="Under 560px, go vertical">A horizontal stepper restacks into the vertical layout with 28 markers. Don’t shrink titles or hide descriptions to make it fit.</Note>
          <Note n={6} title="Mirror in RTL">Vertical: markers move to the right edge. Horizontal: step 1 starts on the right and the connector runs right to left.</Note>
        </div>
      </Section>

      <Section n="08" title="Accessibility & behaviour" lead="Keyboard, screen reader, touch.">
        <Table
          head={['Topic', 'Rule']}
          rows={[
            [<b key="t">Element</b>, <>An ordered list: <Code>&lt;ol&gt;</Code> with one <Code>&lt;li&gt;</Code> per step. Wrap it in a <Code>&lt;nav&gt;</Code> only when the steps are links you can jump between.</>],
            [<b key="t">Current step</b>, <><Code>aria-current=&quot;step&quot;</Code> on the current <Code>&lt;li&gt;</Code>. The visible tag says the same in words.</>],
            [<b key="t">State in text</b>, <>Markers are <Code>aria-hidden</Code>. Each step carries hidden text: “Milestone 4, done”, “Milestone 5, in progress”, “Milestone 6, not started”, “Locked until …”.</>],
            [<b key="t">Count</b>, <>Give the list a name with the total: <Code>aria-label=&quot;Milestones, 4 of 11 done&quot;</Code>.</>],
            [<b key="t">Keyboard</b>, 'Only real actions are focusable (Revisit, a summary row, a current step that opens). Tab moves between them; Enter activates. Upcoming and locked steps are never in the tab order.'],
            [<b key="t">Collapsed steps</b>, <>The summary row is a <Code>&lt;button&gt;</Code> with <Code>aria-expanded</Code> and <Code>aria-controls</Code> pointing to the list it opens.</>],
            [<b key="t">Target size</b>, 'Interactive rows ≥ 24 tall (WCAG 2.5.8), ≥ 44 on touch. The whole row is the target, not only the link text.'],
            [<b key="t">Contrast</b>, <>White number on purple 500 6.81:1. White check on green 600 3.30:1 (icon, needs 3:1). Orange 700 on orange 50 4.88:1. Upcoming border slate 300 on white <b className={s.noText}>1.48:1, fails 3:1</b>; the slate 600 number (7.58:1) carries the state.</>],
            [<b key="t">Focus</b>, <>Ring on <Code>:focus-visible</Code> only: 4px violet 200 around the row. Violet 200 alone is 1.94:1 on white, so the row also takes a purple 500 title colour on focus.</>],
            [<b key="t">Motion</b>, 'When a step completes, the marker fill and the connector colour fade over 200ms standard ease, then the next step’s halo appears. Without reduced motion only; otherwise the change is instant.'],
          ]}
        />
      </Section>

      <Section n="09" title="Against Gateway foundations" lead="What the source boards do differently, and what this spec settles on.">
        <div className={s.cards3}>
          <Note warn title="Two purples for “current”">Boards 14 and 20d fill the current marker with violet 500 #5B47FF; Checkbox and Radio settled on <Code>--action-primary</Code> purple 500 #5E27F5. This spec uses purple 500. Board 14’s halo #D4DAFF isn’t on the ramp; use violet 100 #DEDAFF.</Note>
          <Note warn title="600 weight on board 14">Titles, numbers and the “In progress” tag use 600, which breaks the three-weight rule (400 · 500 · 700). Here: titles 500, current title 700, numbers 500 / 700, tag 500.</Note>
          <Note warn title="Two marker sizes, two number weights">Board 14: 32 marker, 13/600 number. Board 20d: 28 marker, 13/700. Kept as two sizes on purpose (vertical 32, horizontal 28); numbers now 14 and 13.</Note>
          <Note warn title="Orange isn’t a Gateway token yet">The checkpoint uses orange 700 #C2410C on orange 50 #FFF7ED. Add <Code>--status-gate-fg</Code> / <Code>--status-gate-bg</Code> or move gates to the warning ramp; one decision for Stepper and Phase card.</Note>
          <Note warn title="Connector colour is new">Board 14 draws one grey line behind all markers. Here the line is per step and turns green behind the learner. Needs a Figma variant per state.</Note>
          <Note warn title="Locked and horizontal-in-progress are proposals">No current screen shows a locked step or a horizontal stepper after step 1. Both depend on the backend knowing when a practice set is done.</Note>
        </div>
      </Section>

      <Section n="10" title="Tokens" lead="Component → semantic → primitive. NEW: added for the Stepper. The focus ring, text colours and purple 500 are shared with Button, Checkbox and Radio.">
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
        <p className={s.foot}>Story IDs when built: <Code>gateway-components-stepper--guidelines</Code>, <Code>--vertical</Code>, <Code>--horizontal</Code>. Inventory row A-T15 on the SkillWiz AI Learn sheet.</p>
      </Section>
      <Section n="11" title="Spec for code" lead="Machine-readable version of this page. Engineers and code assistants read this first: where the source is, copy-paste code, and every prop."><StepperSpec /></Section>
    </div>
  );
}
