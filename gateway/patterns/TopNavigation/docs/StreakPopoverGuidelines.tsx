import { StreakButton } from '../TopNavigation';
import { StreakPopover } from '../StreakPopover';
import { mascotSrc } from '../assets';
import { TopNavigationLive } from '../demo';
import { mascotStates, streakScenarios, type MascotState } from '../streakScenarios';
import { Cards, Code, Legend, Note, Page, Pinned, Section, Table } from './docsKit';
import s from './TopNavigationDocs.module.css';

/* The Streak popover page, laid out like the PDF: six numbered sections and the mascot states (02b). The figures are the real components. */

const alert = streakScenarios.find((x) => x.id === 'alert')!;
const tone = { alert: s.tAlert, safe: s.tSafe, urgent: s.tUrgent, shield: s.tShield, neutral: s.tNeutral } as const;
const nameTone = (t: MascotState['tone']) => (t === 'milestone' || t === 'ember' ? s.tAlert : tone[t]);

function MascotCard({ m }: { m: MascotState }) {
  return (
    <div className={s.mcard}>
      <div className={s.mhead}>
        <span className={nameTone(m.tone)}>{m.name}</span>
        <code>Emotion={m.mood.charAt(0).toUpperCase() + m.mood.slice(1)}</code>
      </div>
      <div className={s.mart}><img src={mascotSrc[m.mood]} alt="" draggable={false} /></div>
      <p className={s.mwhen}><b>When:</b> {m.when}</p>
      <div>
        <p className={s.mlabel}>Bar chip</p>
        <div className={s.chipRow}><StreakButton streak={m.chip} /></div>
      </div>
      <div>
        <p className={s.mlabel}>Popover header</p>
        <div className={s.mhd}>
          <b>{m.header.title}</b>
          <span className={tone[m.header.tone]}>{m.header.status}</span>
        </div>
      </div>
      <p className={s.mnote}>{m.note}</p>
    </div>
  );
}

export function StreakPopoverGuidelines() {
  return (
    <Page
      title="Streak popover"
      lead="Opens from the streak badge. A full card: today’s status, the shortest task that keeps the streak, the month, the student’s records and progress to the next mark. Built on 29 · Popover."
      meta="Popover · Rich card · 9 Dec 2026"
    >
      <Section n="01" title="In context" lead="Open from the top navigation (board 28). Shell, placement, motion and closing follow board 29 · Popover.">
        <div className={s.frame}>
          <TopNavigationLive fixed open="streak" locationLabel="default_location" counts={{ chat: 2, messages: 2, notifications: 1 }} />
          <div className={s.frameBody} style={{ height: 800 }} />
        </div>
      </Section>

      <Section n="02" title="Anatomy">
        <Pinned pins={[31, 118, 216, 365, 480, 525, 600, 687]}>
          <StreakPopover {...alert.popover} />
        </Pinned>
        <Legend
          items={[
            { title: 'Header', body: 'Mascot 40, “12-day streak” 18/24 bold, status line 12/16 medium, close button.' },
            { title: 'Task card', body: 'Amber-100 card: “20 min keeps day 13”, the task with type and length, Start button. Hidden once today counts.' },
            { title: 'Month', body: '“October 2026” with previous and next buttons (32px slate-100 circles).' },
            { title: 'Calendar', body: 'Full day: amber-500 fill. Kept: amber-100 fill, amber-500 ring. Today: violet-500 ring. Other months: slate-300.' },
            { title: 'Legend', body: 'Full day · Kept · 20 min · Today, 12/16 slate-600.' },
            { title: 'Stats', body: 'Best run, Full days, Shields. Shields uses blue-100 with blue-700 text.' },
            { title: 'Next mark', body: 'Label, days to go in amber-700, 6px amber-500 bar on slate-200, what reaching it earns.' },
            { title: 'Footer notice', body: 'Pause notice when exams or holidays fall this month, and “How streaks work”.' },
          ]}
        />
      </Section>

      <Section n="02b" title="Mascot states" lead="Eight emotions from the production mascot set. One at a time; the bar chip and the popover header always show the same one.">
        <div className={s.mascots}>
          {mascotStates.map((m) => <MascotCard key={m.mood} m={m} />)}
        </div>
      </Section>

      <Section n="03" title="States">
        <div className={s.statesGrid}>
          {streakScenarios.map((sc) => (
            <div key={sc.id} className={s.state}>
              <h3>{sc.name}</h3>
              {sc.note ? <p>{sc.note}</p> : null}
              <StreakPopover {...sc.popover} />
            </div>
          ))}
        </div>
      </Section>

      <Section n="04" title="Content rules">
        <Cards cols={3}>
          <Note title="One task only">The single shortest task that would count today. Never a list.</Note>
          <Note title="Status line">Not counted: amber. Counted: green with minutes. After 8 pm: red with hours left.</Note>
          <Note title="Kept days">A shield kept the streak but the day isn’t full; it never counts toward Full days.</Note>
          <Note title="Pauses">Exam and holiday pauses show in the footer and don’t break the streak.</Note>
          <Note title="Numbers">Tabular figures so counts don’t jump.</Note>
          <Note title="Badge on the bar">Matches the header number; a dot appears on the badge after 8 pm if today isn’t counted.</Note>
        </Cards>
      </Section>

      <Section n="05" title="Behaviour" lead="Only what differs from or adds to board 29.">
        <Table
          head={['Topic', 'Rule']}
          rows={[
            ['Start', 'Opens the task and closes the popover.'],
            ['Months', 'Previous and next change the calendar only; the stats stay for the current streak.'],
            ['Close', 'Close button, Esc or a click outside.'],
          ]}
        />
      </Section>

      <Section n="06" title="Accessibility" lead="WCAG 2.2 AA.">
        <Table
          head={['Requirement', 'How']}
          rows={[
            ['Dialog', <><Code>role=&quot;dialog&quot;</Code> labelled by the header; focus lands on the heading.</>],
            ['Calendar', 'Grid of gridcells labelled with date and status, e.g. “5 October, kept with a shield”.'],
            ['Progress', <><Code>role=&quot;progressbar&quot;</Code> with value 12 of 14.</>],
            ['Colour', 'Each calendar state also differs in fill or ring, not hue alone.'],
            ['Mascot', 'Decorative (alt=""); the state is always in the status text, so the mascot never carries meaning alone.'],
            ['Motion', 'Hop and milestone reaction are off with reduced motion; the mascot simply stands.'],
          ]}
        />
      </Section>
    </Page>
  );
}
