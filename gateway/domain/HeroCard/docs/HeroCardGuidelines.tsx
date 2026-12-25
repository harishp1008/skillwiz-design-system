import type { CSSProperties, ReactNode } from 'react';
import { Button } from '../../../components/Button';
import { Icon } from '../../../components/Icon';
import { Code, Hero, New, Props, Rules, Section, Tokens } from '../../../patterns/Table/docs/docKit';
import k from '../../../patterns/Table/docs/TableDocs.module.css';
import { HeroCard } from '../HeroCard';
import { DayRing, type HeroDayState } from '../WeekRow';
import { HeroCardSpec } from './HeroCardSpec';
import s from './HeroCardGuidelines.module.css';
import { MissionList, scenes } from './MissionDemo';

/* The Hero card page, written from the PDF: same sections, numbers, wording and order. */

/* ---------- 01 Anatomy ---------- */
/** number, badge x/y, line end x, label. Positions are measured on the PDF figure. */
const pins: [number, number, number, number, string][] = [
  [2, 51, 123, 212, '14/20 · 500'],
  [4, 51, 184, 212, '32/40 · 16/24'],
  [5, 51, 326, 212, '48 · pill'],
  [9, 51, 406, 212, 'min 64'],
  [1, 51, 498, 188, '24 · border 1'],
  [7, 1232, 160, 1103, '22/28 · bar 8'],
  [8, 1232, 284, 1103, '16/20 · 700'],
  [10, 1232, 467, 1103, '56 · gap 8'],
];
const at = (x: number, y: number, w?: number) => ({ left: x, top: y, width: w }) as CSSProperties;

const parts: [string, string][] = [
  ['Container', 'White, 24 radius, 1px border, no shadow.'],
  ['Today line', '“Today · 120 min”. The total for the day, not what’s left.'],
  ['Streak chip', 'Mascot and count, the same chip as in the top bar.'],
  ['Title and reason', 'The next task, then one sentence on why it was picked. Up to 2 lines each.'],
  ['Main button', 'White, 48 high. The only button on the purple area.'],
  ['Week', 'Monday to Sunday. Shows which days count towards the streak.'],
  ['PRS score', 'Score, target, change this week and a bar.'],
  ['Your path', 'The path’s name and how much is complete.'],
  ['Mission progress', 'One segment per task, tasks done, time left, Show all or Hide.'],
  ['Task list', 'The Mission list component (A-D04). Closed by default.'],
];

function Anatomy() {
  return (
    <>
      <div className={s.scroll}>
        <div className={`${s.figure} ${k.dots}`}>
          <div className={s.figCard}><HeroCard {...scenes.inProgress} isExpanded><MissionList /></HeroCard></div>
          <div aria-hidden="true">
            {pins.map(([n, x, y, to, label]) => (
              <div key={n}>
                <i className={s.line} style={at(Math.min(x, to), y, Math.abs(to - x))} />
                <i className={s.dot} style={at(to, y)} />
                <span className={s.pin} style={at(x, y)}>{n}</span>
                <span className={s.pinLabel} style={at(x, y)} data-side={x > to ? 'right' : undefined}>{label}</span>
              </div>
            ))}
            <i className={s.lineV} style={{ left: 722, top: 30, height: 74 }} />
            <span className={s.pin} style={at(722, 30)}>3</span>
            <span className={s.chipLabel}>42 · chip</span>
            <span className={`${s.pin} ${s.pinOnPurple}`} style={at(711, 334)}>6</span>
          </div>
          <p className={s.figNote}>In progress: first task done, list open.</p>
        </div>
      </div>
      <ol className={s.legend}>
        {parts.map(([t, d], i) => (
          <li key={t}><span className={k.pnumLight}>{i + 1}</span><div><h3>{t}</h3><p>{d}</p></div></li>
        ))}
      </ol>
      <Rules
        head={['Part', 'Base component', 'Variant used', 'Spec']}
        rows={[
          ['Main button', 'A-P01 Button', 'Secondary, Large', 'Style guide 15.1'],
          ['Show all / Hide', 'A-P16 Disclosure', 'Inline', '36 · Disclosure'],
          ['Done', 'A-P06 Status pill', 'Done, medium', '39 · Status pill'],
          ['Score', 'A-T13 Stat tile · A-P13 Progress bar', 'No frame · 8 high', 'Style guide 20.3, 19.7'],
          ['Mission progress', 'A-P14 Segmented progress', '5 segments, 6 high', 'Not written yet'],
          ['Week', 'A-T17 Week row', 'On purple', 'Not written yet'],
          ['Loading', 'A-P17 Skeleton loader', 'Same shape as the card', 'Style guide 19.4'],
          ['Streak chip · Task list', 'A-D02 Streak chip · A-D04 Mission list', 'As they are', '28 · Top navigation · not written yet'],
          ['Purple area, title, path', 'None', 'Only in this card', 'This board'],
        ]}
      />
    </>
  );
}

/* Not the shared Card: its text rules would restyle the paragraphs inside a real Hero card. */
const Frame = ({ name, note, children }: { name: string; note: string; children: ReactNode }) => (
  <div className={s.frame}>
    <div className={`${s.frameStage} ${k.dots}`}>{children}</div>
    <h3>{name}</h3>
    <p>{note}</p>
  </div>
);

/* ---------- 02 States ---------- */
/** A real card at full width, drawn smaller for the grid. */
const Scaled = ({ width, scale, children }: { width: number; scale: number; children: ReactNode }) => (
  <div style={{ width, zoom: scale }}>{children}</div>
);
const states: [string, string, keyof typeof scenes][] = [
  ['Not started', 'Today is a dashed ring. The title is the first task and the button says “Start mission”.', 'notStarted'],
  ['In progress', 'The first finished task ticks today and adds 1 to the streak. The title moves to the next task and the button says “Continue”.', 'inProgress'],
  ['All done', 'All segments green, score updated. The button opens tomorrow’s first task, so there’s still one clear step.', 'complete'],
  ['Loading', 'Skeleton in the same shape, after 300ms. The purple area is there from the start.', 'loading'],
  ['Couldn’t load', 'Only the mission failed, so the streak and score stay. “Try again” reloads this card, not the page.', 'error'],
];

/* ---------- 03 Week ---------- */
const weekStates: [HeroDayState, string, string][] = [
  ['done', 'Done', 'At least one task finished'],
  ['todayOpen', 'Today, not yet', 'Dashed ring, no dash inside'],
  ['todayDone', 'Today, done', 'Larger, tick and a white ring'],
  ['upcoming', 'Coming up', 'Empty ring, faint fill'],
  ['missed', 'Missed', 'Dashed ring with a dash. No red'],
  ['paused', 'Paused', 'Exam day or shield. Streak kept'],
];

/* ---------- 05 Main button ---------- */
const buttonStates = [['Default', undefined], ['Hover · bg-hover', 'hover'], ['Pressed · brand-wash', 'pressed'], ['Focus · standard ring', 'focus']] as const;
const Continue = ({ force }: { force?: 'hover' | 'pressed' | 'focus' }) => (
  <Button variant="secondary" size="lg" label="Continue" icon={<Icon name="arrow-right" />} iconPosition="trailing" forceState={force} />
);

/* ---------- 07 Usage ---------- */
const Purple = ({ title, text, children }: { title: string; text?: string; children?: ReactNode }) => (
  <div className={s.mini}><b>{title}</b>{text ? <span>{text}</span> : null}{children ? <div>{children}</div> : null}</div>
);
const Score = ({ pct }: { pct: number }) => (
  <div className={s.miniScore}><p><b>32</b> / 75 target</p><div className={s.miniBar}><i style={{ inlineSize: `${pct}%` }} /></div></div>
);
const Usage = ({ ok, note, children }: { ok?: boolean; note: string; children: ReactNode }) => (
  <div>
    <div className={`${s.well} ${k.dots}`} data-ok={ok || undefined}>{children}</div>
    <p className={s.usageNote}><b data-ok={ok || undefined}>{ok ? 'Do.' : 'Don’t.'}</b> {note}</p>
  </div>
);

/* ---------- 09 Against Gateway foundations ---------- */
const settled: [string, string][] = [
  ['Purple', 'The screen and board 07 use the old indigo. The style guide proposes flat purple-900, which is almost black at this size. This spec uses purple-700 to purple-800, closest to the screen. To be confirmed.'],
  ['Weights and sizes', 'Titles were 800 and labels 600. By the three-weight rule: 700 and 500. The score is 22, as in the Stat tile. It was 32.'],
  ['Shadow', 'Board 07 has a card shadow. A card has a border or a shadow, never both, so the shadow goes. The orange days keep their glow: it belongs to the Week row.'],
  ['Numbers that didn’t add up', 'The five tasks are 120 min, not 135, so 75 are left, not 90. And the score bar was at 66% for 32 of 75.'],
  ['Streak count', 'The screen ticks today but still says 12. Here the first finished task makes it 13. The dev needs to confirm when it’s counted.'],
  ['Not designed yet', 'First day with no score or streak, a day with no tasks, and exam days. Each needs its own title and button.'],
];

const n = (t: string) => <>{t} <New /></>;

export function HeroCardGuidelines() {
  return (
    <div className={k.page}>
      <Hero title="Hero card" lead="The first card on the student dashboard. It says what to do today, gives one button to start it, and shows how today moves the streak, the score and the path. One per page, always at the top." meta="From boards 07 and 10, and the dashboard screen · 25 Dec 2026 · Proposed" />

      <Section n="01" title="Anatomy" lead="Ten parts in three areas: today (purple), progress (white, right) and the task list (white, below).">
        <Anatomy />
      </Section>

      <Section n="02" title="States" lead="The card follows the student’s day. The first four keep the same height, so the page below doesn’t jump.">
        <div className={k.cards2}>
          {states.map(([name, note, key]) => (
            <Frame key={name} name={name} note={note}>
              <Scaled width={938} scale={0.62}><HeroCard {...scenes[key]}><MissionList /></HeroCard></Scaled>
            </Frame>
          ))}
        </div>
      </Section>

      <Section n="03" title="Week" lead="The Week row: 36 done, 44 today, 34 for the rest. “Today, not yet” and “Paused” are new, proposed here.">
        <div className={k.cards3}>
          {weekStates.map(([state, name, note]) => (
            <div key={state} className={s.weekCell}>
              <div className={s.weekDay} data-state={state}>
                <span>{state.startsWith('today') ? 'Today' : 'M'}</span>
                <DayRing state={state} />
              </div>
              <div><b>{name}</b><p>{note}</p></div>
            </div>
          ))}
        </div>
      </Section>

      <Section n="04" title="Widths" lead="It fills the content column and reacts to its own width, not the window’s. That matters because opening Genie takes 360 away.">
        <div className={s.widths}>
          <Frame name="720 to 880 · Genie open" note="Still two columns, 64 / 36. The week moves above the button.">
            <Scaled width={768} scale={0.7}><HeroCard {...scenes.inProgress}><MissionList /></HeroCard></Scaled>
          </Frame>
          <Frame name="480 to 720" note="Progress moves under the purple area, side by side.">
            <Scaled width={600} scale={0.68}><HeroCard {...scenes.inProgress}><MissionList /></HeroCard></Scaled>
          </Frame>
          <Frame name="Under 480 · phone" note="One column, 20 padding, title 28/34, full-width button.">
            <Scaled width={360} scale={0.66}><HeroCard {...scenes.inProgress}><MissionList /></HeroCard></Scaled>
          </Frame>
        </div>
        <Rules
          head={['Card width', 'When', 'Layout', 'Padding', 'Title']}
          rows={[
            ['880 and up', 'Desktop, Genie as a rail', 'Two columns 64 / 36, button and week on one line', '24', '32/40'],
            ['720 to 880', 'Desktop, Genie open (768)', 'Two columns 64 / 36, week above the button', '24', '32/40'],
            ['480 to 720', 'Tablet', 'Purple on top, score and path side by side below', '24', '32/40'],
            ['Under 480', 'Phone', 'One column', '20', '28/34'],
          ]}
        />
      </Section>

      <Section n="05" title="Main button" lead="Button, Secondary, Large. White with a purple label, so it stands out here; a Primary would disappear. Two words at most.">
        <div className={k.cards4}>
          {buttonStates.map(([name, force]) => (
            <div key={name} className={s.buttonStage}><Continue force={force} /><span>{name}</span></div>
          ))}
        </div>
        <Rules
          head={['Tap', 'What happens']}
          rows={[
            ['Main button', 'Opens the task named in the title. Coming back, the card already shows the new state.'],
            ['Streak chip', 'Opens the Streak popover (32), like the chip in the top bar.'],
            ['Show all / Hide', 'Opens the task list inside the card in 200ms. The choice is remembered for the day.'],
            ['A task row', 'Opens that task. The whole row is the link. The circle isn’t a checkbox; tasks tick themselves when finished.'],
            ['PRS score · Your path', 'Not links yet. Proposal: open PRS details (13) and the Plan (12).'],
          ]}
        />
      </Section>

      <Section n="06" title="Writing" lead="It’s the first thing a student reads each day, so keep it short and specific.">
        <Rules
          head={['Part', 'Rule', 'Write', 'Not']}
          rows={[
            ['Today line', 'A dot between the two. Always “min”', 'Today · 120 min', 'Today135 minutes'],
            ['Title', 'The task, starting with a verb. Up to 40 characters', 'Practice System Design', 'System Design module 4'],
            ['Reason', 'One sentence or two, capital first letter, up to 90 characters', 'Your coding is strong. System Design is the thinnest area in your plan.', 'your coding is peak, System Design is…'],
            ['Button', 'Sentence case', 'Start mission', 'Start Mission'],
            ['Time left', 'The sum of the tasks not done', '75 min left', 'A figure that doesn’t match the rows'],
          ]}
        />
      </Section>

      <Section n="07" title="Usage guidelines" lead="Three pairs: do on top, don’t below.">
        <div className={k.cards3}>
          <Usage ok note="One button, one next step."><Purple title="Practice System Design"><Continue /></Purple></Usage>
          <Usage ok note="The bar matches the number: 32 of 75 is 43%."><Score pct={43} /></Usage>
          <Usage ok note="Say why this task was picked."><Purple title="Practice System Design" text="System Design is the thinnest area in your plan." /></Usage>
          <Usage note="Two buttons that make the student choose."><Purple title="Practice System Design"><Continue /><span className={s.ghost}>View plan</span></Purple></Usage>
          <Usage note="A bar at 66% for 32 of 75. It promises more than the student has."><Score pct={66} /></Usage>
          <Usage note="Cheering with no task and no reason."><Purple title="Keep going, champion!" text="You’re doing amazing. Don’t break the chain now." /></Usage>
        </div>
      </Section>

      <Section n="08" title="Accessibility" lead="Keyboard, screen reader and contrast.">
        <Rules
          head={['Topic', 'Rule']}
          rows={[
            ['Structure', <><Code>{'<section aria-labelledby>'}</Code> with the title as <Code>h2</Code>. The week and the tasks are lists.</>],
            ['Order', 'Today line, streak, title, reason, button, week, score, path, tasks. Under 880 the week comes before the button.'],
            ['Week', 'Each day is read in full: “Thursday, today, done”. The rings are never focusable.'],
            ['Progress bars', <><Code>role="progressbar"</Code> with text: “32 of 75”, “1 of 5 tasks done”.</>],
            ['Show all', <>A button with <Code>aria-expanded</Code>. Focus stays on it.</>],
            ['Mascot', 'Empty alt text. The chip is read as “13-day streak”.'],
            ['Motion', 'With reduced motion, the tick and the list appear without moving.'],
          ]}
        />
        <Rules
          head={['On purple (lightest point, purple-700)', 'Colour', 'Contrast']}
          rows={([
            ['Title', 'slate-0', '#FFFFFF', '10.8:1'],
            ['Today line, reason, day labels', 'purple-200', '#DBD0FF', '7.4:1'],
            ['Done day', 'orange-450', '#FB7C00', '4.1:1'],
            ['Streak count on its chip', 'orange-700', '#994400', '6.6:1'],
            ['Button label on white', 'purple-500', '#5E27F5', '6.8:1'],
          ] as const).map(([part, token, hex, ratio]) => [part, <span key={token} className={k.inline}><i className={k.swatch} style={{ background: `var(--gw-color-${token})` }} />{hex}</span>, ratio])}
        />
      </Section>

      <Section n="09" title="Against Gateway foundations" lead="What the dashboard screen, boards 07 and 10 and the style guide do differently, and what this spec settles.">
        <div className={k.cards3}>
          {settled.map(([t, d]) => <div key={t} className={s.note}><h3>{t}</h3><p>{d}</p></div>)}
        </div>
      </Section>

      <Section n="10" title="Tokens" lead="Component → semantic → primitive.">
        <Tokens
          groups={[{ rows: [
            ['Radius', n('--hero-radius'), '--radius-2xl', '24', '24'],
            ['Border', n('--hero-border'), '--border-subtle', '--slate-200', '#E2E8F0', 'slate-200'],
            ['Padding', n('--hero-p · -p-phone'), '--space-6 · --space-5', '24 · 20', '24 · 20'],
            ['Purple area', n('--hero-bg'), n('--bg-brand-deep'), '--purple-700 → --purple-800', '#4114AF #33108B', 'purple-700'],
            ['Title', n('--hero-title'), '--type-display-sm · --text-inverse', '32/40 · 700 · --slate-0', '#FFFFFF', 'slate-0'],
            ['Text on purple', n('--hero-text'), n('--text-on-deep-2'), '16/24 · 400 · --purple-200', '#DBD0FF', 'purple-200'],
            ['Day done', '—', n('--streak-chip-top · -bot'), '--orange-400 → --orange-500', '#FF9B5A #FB7C00', 'orange-450'],
            ['Button', '--btn-secondary-bg · -fg', '--bg-surface · --action-primary', '--slate-0 · --purple-500', '#FFFFFF #5E27F5', 'purple-500'],
            ['Show all / Hide', '—', '--action-primary', '--purple-500', '#5E27F5', 'purple-500'],
            ['Score bar', '—', '--progress-fill · --progress-track', '--teal-600 · --slate-200', '#0D9488', 'teal-600'],
            ['Task segments', '—', '--success-text · --action-primary', '--green-700 · --purple-500', '#047857 #5E27F5', 'green-700'],
          ] }]}
        />
      </Section>

      <Section n="11" title="Properties" lead="Atlassian has no hero card, so every property is ours, in Atlassian’s naming style.">
        <Props
          rows={[
            ['*status', "'notStarted' | 'inProgress' | 'complete' | 'loading' | 'error'", "'notStarted'", 'Which state to show. The texts come from the props below.'],
            ['*title', 'string', 'required', 'The next task.'],
            ['*description', 'string', '—', 'Why it was picked.'],
            ['*totalMinutes', 'number', 'required', 'The day’s total. Time left is worked out from the tasks.'],
            ['*primaryAction', '{ text, href, onClick }', 'required', 'The main button.'],
            ['*streak', '{ count, days }', '—', 'Count and seven day states. Leave out to hide the chip and week.'],
            ['*score', '{ value, target, change }', '—', 'The PRS area.'],
            ['*path', '{ name, percentComplete }', '—', 'The path area.'],
            ['*children', 'ReactNode', '—', 'The Mission list.'],
            ['*isExpanded · onToggle', 'boolean · (isExpanded) => void', 'false', 'The task list, open or closed.'],
            ['*headingLevel', "'h1' … 'h6'", "'h2'", 'Match the page outline.'],
            ['*testId', 'string', '—', 'Adds data-testid.'],
          ]}
        />
        <p className={k.foot}>Story IDs when built: <Code>gateway-domain-hero-card--guidelines</Code>, <Code>--playground</Code>. Inventory row A-D27.</p>
      </Section>

      <HeroCardSpec />
    </div>
  );
}
