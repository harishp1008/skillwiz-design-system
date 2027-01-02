import { Fragment, type ReactNode } from 'react';
import { Icon } from '../../Icon';
import { Tabs } from '../../Tabs';
import t from '../../Toast/docs/ToastGuidelines.module.css';
import { Calendar } from '../Calendar';
import { DateTimeField, type DateTimeFieldProps } from '../DateTimeField';
import { clockOf } from '../dates';
import { TimeList } from '../TimeList';
import f from '../DateTimeField.module.css';
import s from './DateTimeFieldGuidelines.module.css';

/* The Date and time field page, written from the PDF: same sections, numbers, wording and order. */

/* The day the drawings are made on. */
const NOW = new Date('2026-11-03T10:00:00+05:30');
const OPENS = '2026-11-05T10:00+05:30';
const CLOSES = '2026-11-07T23:59+05:30';
const noop = () => {};

const Code = ({ children }: { children: ReactNode }) => <code className={t.code}>{children}</code>;
const Gateway = () => <em className={s.gateway}>GATEWAY</em>;

function Section({ n, title, lead, children }: { n: string; title: string; lead?: ReactNode; children: ReactNode }) {
  return (
    <section className={t.section}>
      <header className={t.sectionHead}>
        <span className={t.num}>{n}</span>
        <h2 className={t.h2}>{title}</h2>
        {lead ? <p className={t.sub}>{lead}</p> : null}
      </header>
      {children}
    </section>
  );
}
const Table = ({ head, rows }: { head: ReactNode[]; rows: ReactNode[][] }) => (
  <div className={`${t.tableWrap} ${t.plain} ${s.table}`}>
    <table className={t.table}>
      <thead><tr>{head.map((h, i) => <th key={i}>{h}</th>)}</tr></thead>
      <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j} className={j === 0 ? t.strong : undefined}>{c}</td>)}</tr>)}</tbody>
    </table>
  </div>
);
const Name = ({ name, children }: { name: string; children: ReactNode }) => <div className={s.name}><h3>{name}</h3><p>{children}</p></div>;

/* A drawn field: dated from the day above, with no helper unless the drawing has one. */
const Field = (p: Partial<DateTimeFieldProps> & { label: string }) => <DateTimeField now={NOW} helperText="" {...p} />;
const Opens = (p: Partial<DateTimeFieldProps>) => <Field label="Opens" defaultValue={OPENS} {...p} />;
const Closes = (p: Partial<DateTimeFieldProps>) => <Field label="Closes" defaultValue={CLOSES} {...p} />;

/* ---------- 01 Anatomy ---------- */
const parts: [string, string][] = [
  ['Label', 'What the moment means: Opens, Closes. Never just “Date”.'],
  ['Date', 'Weekday, day, month, year. The weekday comes from the date, nobody types it.'],
  ['Icon', 'A button in each box. Opens the calendar or the list of times.'],
  ['Time', '12-hour with AM or PM.'],
  ['Helper text', 'The time zone. An error takes its place.'],
];
/* Leaders, placed from the field's left edge. */
const A = (x: number) => `calc(50% - 271px + ${x}px)`;
function AnatomyFigure() {
  return (
    <div className={`${t.anatomy} ${t.dots} ${s.anatomy}`}>
      <div className={s.aField}><Field label="Opens" defaultValue={OPENS} helperText={undefined} /></div>
      {([[1, 88, -335, 0, '13/16 · 500'], [3, 146, -335, 21, '18'], [4, 146, 846, 548, 'gap 12'], [5, 204, -335, 0, '12/16']] as const).map(([n, y, pin, end, label]) => (
        <Fragment key={n}>
          <i className={t.aLeader} style={{ left: A(Math.min(pin, end)), width: Math.abs(pin - end), top: y }} />
          <i className={t.aDot} style={{ left: A(end - 3), top: y - 3 }} />
          <span className={t.aPin} style={{ left: A(pin - 11), top: y - 11 }}>{n}</span>
          <span className={t.aLabel} style={pin > 0 ? { right: `calc(50% + 271px - ${pin + 11}px)`, top: y - 30 } : { left: A(pin - 11), top: y - 30 }}>{label}</span>
        </Fragment>
      ))}
      <i className={t.aLeaderV} style={{ left: A(191), top: 28, height: 84 }} />
      <i className={t.aDot} style={{ left: A(188), top: 109 }} />
      <span className={t.aPin} style={{ left: A(180), top: 17 }}>2</span>
      <span className={t.aLabel} style={{ left: A(209), top: 21 }}>44 · r12</span>
    </div>
  );
}

/* ---------- 04 Calendar ---------- */
const legend: [string, string, string, string][] = [
  ['12', 'plain', 'Can be picked', 'Slate 900'],
  ['12', 'hover', 'Hover', 'Slate 100 behind it'],
  ['3', 'today', 'Today', 'Purple ring, as in the streak calendar'],
  ['5', 'chosen', 'Chosen', 'Solid purple, white number'],
  ['12', 'focused', 'Focused', 'Our focus ring'],
  ['2', 'off', 'Can’t be picked', 'Slate 400. Keys still reach it'],
  ['5', 'from', 'The other end', 'Light purple. Opens, while they pick Closes'],
];
const calendarRules = [
  ['Week', 'Starts on Monday, like the streak calendar.'],
  ['Rows', 'Always space for six weeks, so the panel never jumps between months.'],
  ['Other months’ days', 'Left blank. They look pickable and lead to wrong dates.'],
  ['Opens on', 'The month of the chosen day. If nothing is chosen, this month.'],
  ['Arrows', 'Turned off when there’s nothing to pick that way.'],
  ['Clear', 'A link under the month, only when the field is optional.'],
];

/* ---------- 06 Opens and closes ---------- */
const pairRules = [
  ['Opens is set first', 'Closes stays empty. Its calendar opens on the same month.'],
  ['Opens moves past Closes', 'Closes keeps its value and shows the error. We never change a date for them.'],
  ['Same day for both', 'Fine. Only the times need to be in order.'],
  ['Shorter than the test', 'An error, because nobody could finish. “The test takes 25 min. Leave at least that long.”'],
  ['Start now is chosen', 'Opens goes away. Closes stays.'],
  ['The test is already open', 'Opens becomes read-only. Closes can still change.'],
];

/* ---------- 08 On our screen ---------- */
function When({ scheduled }: { scheduled: boolean }) {
  return (
    <div className={s.when}>
      <h4>When</h4>
      <Tabs label="When" variant="segmented" value={scheduled ? 'schedule' : 'now'} onChange={noop} items={[{ id: 'now', label: 'Start now' }, { id: 'schedule', label: 'Schedule' }]} />
      {scheduled ? <Opens isRequired /> : null}
      <Closes isRequired helperText={undefined} datePickerProps={scheduled ? { rangeWith: OPENS } : undefined} />
      <p>{scheduled ? 'Students can start any time in between. Each attempt still gets 25 minutes.' : 'It opens as soon as you assign it. Each attempt still gets 25 minutes.'}</p>
    </div>
  );
}

/* ---------- 09 Phone sheets ---------- */
function Sheet({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className={`${s.phone} ${t.dots}`}>
      <div className={s.screen}>
        <div className={s.sheet}>
          <div className={s.sheetHead}><b>{title}</b><Icon name="x" size="md" /></div>
          {children}
        </div>
      </div>
    </div>
  );
}

/* ---------- 10 Usage ---------- */
function Use({ ok, note, children }: { ok: boolean; note: string; children: ReactNode }) {
  return (
    <div className={t.uCell}>
      <div className={s.well}><div className={s.useCard}>{children}</div></div>
      <div className={`${t.uRule} ${ok ? t.uDo : t.uDont}`} />
      <p className={`${s.useNote} ${t.uNote}`}><b className={ok ? t.okText : t.noText}>{ok ? 'Do.' : 'Don’t.'}</b> {note}</p>
    </div>
  );
}

/* ---------- 13 Tokens ---------- */
const tokens: [string, ReactNode, string, string, string, string][] = [
  ['Field', '— uses Text field', '--field-bg · --field-border · --field-radius', '--slate-0 · --slate-500 · 12', '#64748B', 'var(--gw-textfield-border)'],
  ['Panel', '— uses Popover', '--bg-surface · --shadow-3 · --z-dropdown', '--slate-0 · 16 · 30', '#FFFFFF', 'var(--gw-datetime-panel-bg)'],
  ['Day', '--calendar-day', '--text-primary', '14/20 · 400 · --slate-900', '#0F172A', 'var(--gw-calendar-day)'],
  ['Day · hover', '--calendar-day-bg-hover', '--bg-subtle', '--slate-100', '#F1F5F9', 'var(--gw-calendar-day-bg-hover)'],
  ['Day · today', '--calendar-day-today', '--border-brand', '2 · --purple-500', '#5E27F5', 'var(--gw-calendar-day-today)'],
  ['Day · chosen', '--calendar-day-bg-selected', '--action-primary · --text-inverse', '--purple-500 · --slate-0', '#5E27F5', 'var(--gw-calendar-day-bg-selected)'],
  ['Between opens and closes', '--calendar-range-bg', '--bg-brand-wash-light', '--purple-50 · start day --violet-100', '#F5F1FF', 'var(--gw-calendar-range-bg)'],
  ['Day · can’t be picked', '--calendar-day-disabled', '--text-disabled', '--slate-400', '#94A3B8', 'var(--gw-calendar-day-disabled)'],
  ['Day size', '--calendar-day-size', '—', '36 in a 40 cell · 44 on phones', '36', ''],
  ['Focus', '—', '--focus-shadow', '--indigo-500', '#44439D', 'var(--gw-calendar-focus-ring)'],
];

/* ---------- 14 Properties ---------- */
const prop = (names: string, ours?: boolean) => <><Code>{names}</Code>{ours ? <> <Gateway /></> : null}</>;
const fieldProps: ReactNode[][] = [
  [prop('type', true), <Code>datetime | date | time</Code>, 'datetime', 'Which boxes show.'],
  [prop('label', true), <Code>string</Code>, 'required', 'Opens, Closes.'],
  [prop('value · defaultValue'), <Code>string</Code>, '—', 'ISO, with the offset: 2026-11-05T10:00+05:30.'],
  [prop('onChange'), <Code>(value) ⇒ void</Code>, '—', 'Runs when a full, real value is set.'],
  [prop('isRequired · isDisabled · isInvalid'), <Code>boolean</Code>, 'false', 'As on Text field.'],
  [prop('isReadOnly', true), <Code>boolean</Code>, 'false', 'Shows the value, can’t change it.'],
  [prop('helperText · errorMessage', true), <Code>string</Code>, '—', 'The error takes the helper’s place.'],
  [prop('timeZone', true), <Code>string</Code>, 'Asia/Kolkata', 'Shown as the helper text.'],
  [prop('spacing'), <Code>default | compact</Code>, 'default', '44 or 36 high.'],
  [prop('datePickerProps · timePickerProps'), <Code>object</Code>, '—', 'Passed on to each half.'],
];
const halfProps: ReactNode[][] = [
  [prop('minDate · maxDate'), <Code>string</Code>, 'today · —', 'Days outside can’t be picked. Atlassian’s only stops the calendar, so we also check what’s typed.'],
  [prop('disabledDateFilter'), <Code>(date) ⇒ boolean</Code>, '—', 'For other days off, such as holidays.'],
  [prop('weekStartDay'), <Code>0 to 6</Code>, '1', 'Monday. 0 is Sunday.'],
  [prop('dateFormat'), <Code>string</Code>, 'ddd, D MMM YYYY', 'How it’s shown.'],
  [prop('rangeWith', true), <Code>string</Code>, '—', 'The other end, for the light purple band.'],
  [prop('times'), <Code>string[]</Code>, 'every 30 min', 'What’s in the list, ending with 11:59 PM.'],
  [prop('timeFormat'), <Code>string</Code>, 'h:mm A', 'How it’s shown.'],
  [prop('timeIsEditable'), <Code>boolean</Code>, 'true', 'Lets them type any minute. Atlassian’s is off by default.'],
];

export function DateTimeFieldGuidelines() {
  const sheetTimes = Array.from({ length: 6 }, (_, i) => ({ value: clockOf(570 + i * 30), label: ['9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM', '12:00 PM'][i] ?? '' }));
  return (
    <div className={t.page}>
      <header className={t.hero}>
        <p className={t.eyebrow}>Design system v1.1 · 02 Components · Gateway</p>
        <h1 className={t.title}>Date and time field</h1>
        <div className={t.heroRow}>
          <p className={t.lead}>Lets people set a day, a time, or both. They can type it or pick it. Made for the Schedule step, where a test opens and closes.</p>
          <p className={t.meta}>From Question Bank, Create assessment · 2 Jan 2027 · Proposed</p>
        </div>
      </header>

      <Section n="01" title="Anatomy" lead="Two fields side by side that act as one: the day, then the time.">
        <AnatomyFigure />
        <ol className={s.legend}>
          {parts.map(([title, body], i) => <li key={title}><span className={t.pnumLight}>{i + 1}</span><div><h3>{title}</h3><p>{body}</p></div></li>)}
        </ol>
        <Table
          head={['Part', 'Base component', 'Used as']}
          rows={[
            ['Both boxes, label, helper, error', 'A-P22 Text field', 'Same heights, border, radius 12, focus and error look'],
            ['Calendar', 'A-T16 Calendar', 'The month from the streak popover, without the streak colours. Same round arrows, Monday first, today ringed'],
            ['Calendar and time panels', 'A-T04 Popover', '8 below the field. A bottom sheet on phones'],
            ['Time list', 'A-P11 Select', 'Same rows, 36 high, tick on the chosen one'],
          ]}
        />
      </Section>

      <Section n="02" title="Types" lead="Pick the smallest one that answers the question.">
        <div className={t.cards3x}>
          <div><div className={`${s.stage} ${t.dots}`}><div className={s.w342}><Opens /></div></div><Name name="Date and time">The default. When the exact moment matters.</Name></div>
          <div><div className={`${s.stage} ${t.dots}`}><div className={s.w220}><Field type="date" label="Ready by" defaultValue="2026-11-20" /></div></div><Name name="Date only">When any time that day is fine.</Name></div>
          <div><div className={`${s.stage} ${t.dots}`}><div className={s.w160}><Field type="time" label="Daily reminder" defaultValue="19:30" /></div></div><Name name="Time only">When it repeats, or the day is already known.</Name></div>
        </div>
      </Section>

      <Section n="03" title="States" lead="The same as our Text field. Date and time change on their own.">
        <div className={t.cards3x}>
          {([
            ['Empty', 'Says what to do. Not a made-up date.', <Field key="e" label="Opens" />],
            ['Hover', 'The border gets darker.', <Opens key="h" forceState="hover" />],
            ['Typing', 'Becomes “Thu, 5 Nov 2026” when they leave the field.', <Field key="t" label="Opens" forceState="focus-date" drawText={{ date: '5 nov' }} />],
            ['Error', 'Only the box that needs fixing turns red. What they typed stays.', <Field key="x" label="Opens" defaultValue="2026-11-05" errorMessage="Add a time" timePickerProps={{ isInvalid: true }} />],
            ['Disabled', 'Can’t be set yet. Say why next to it.', <Field key="d" label="Opens" isDisabled />],
            ['Read-only', 'Can be read and copied, not changed.', <Opens key="r" isReadOnly helperText="Already open, so this can’t change" />],
          ] as const).map(([name, body, field]) => (
            <div key={name}><div className={`${s.stage} ${t.dots}`}><div className={s.w358}>{field}</div></div><Name name={name}>{body}</Name></div>
          ))}
        </div>
      </Section>

      <Section n="04" title="Calendar" lead="One month at a time. Picking a day closes it.">
        <div className={s.calendarCols}>
          <div className={`${s.open} ${s.openCalendar} ${t.dots}`}><div className={s.w342}><Opens defaultOpen="date" isRequired /></div></div>
          <div>
            <ul className={s.keys}>
              {legend.map(([n, kind, name, body]) => (
                <li key={name}><span className={s.key} data-kind={kind} aria-hidden="true">{n}</span><div><h3>{name}</h3><p>{body}</p></div></li>
              ))}
            </ul>
            <Table head={['Part', 'Rule']} rows={calendarRules} />
          </div>
        </div>
      </Section>

      <Section n="05" title="Time list" lead="Every 30 minutes. Any other minute can be typed.">
        <div className={t.cards3x}>
          <div>
            <div className={`${s.open} ${s.openTime} ${t.dots}`}><div className={s.w180}><Field type="time" label="Time" defaultValue="10:00" defaultOpen="time" drawActiveTime="10:30" timePickerProps={{ times: ['09:00', '09:30', '10:00', '10:30', '11:00'] }} /></div></div>
            <Name name="Open">Scrolls to the chosen time. Shows about 7 rows, then scrolls.</Name>
          </div>
          <div>
            <div className={`${s.open} ${s.openTime} ${t.dots}`}><div className={s.w180}><Field type="time" label="Time" defaultValue="23:59" defaultOpen="time" drawActiveTime={null} timePickerProps={{ times: ['22:00', '22:30', '23:00', '23:30', '23:59'] }} /></div></div>
            <Name name="End of day">11:59 PM is the last choice, so “closes on the 7th” means the whole day.</Name>
          </div>
          <div>
            <div className={`${s.open} ${s.openTime} ${t.dots}`}><div className={`${s.w180} ${s.timeOnly}`}><Field label="Time" defaultValue="2026-11-03" now={new Date('2026-11-03T14:40:00+05:30')} defaultOpen="time" drawActiveTime={null} timePickerProps={{ times: ['14:00', '14:30', '15:00', '15:30', '16:00'] }} /></div></div>
            <Name name="Today, at 2:40 PM">Times that have passed can’t be picked. The list starts near now.</Name>
          </div>
        </div>
      </Section>

      <Section n="06" title="Opens and closes" lead="Two fields that check each other.">
        <div className={s.two}>
          <div>
            <div className={`${s.open} ${s.openPair} ${t.dots}`}><div className={s.w342}><Closes defaultOpen="date" isRequired datePickerProps={{ rangeWith: OPENS }} /></div></div>
            <Name name="Picking Closes">Opens stays marked in light purple, with a lighter band up to Closes. Days before it can’t be picked.</Name>
          </div>
          <div>
            <Table head={['When this happens', 'We do this']} rows={pairRules} />
            <div className={`${s.stage} ${t.dots}`}>
              <div className={`${s.w342} ${s.pair}`}>
                <Opens defaultValue="2026-11-09T10:00+05:30" />
                <Closes datePickerProps={{ rangeWith: '2026-11-09T10:00+05:30' }} />
              </div>
            </div>
            <Name name="Closes is too early">The error is always on Closes, whichever one they changed, and it names the other.</Name>
          </div>
        </div>
      </Section>

      <Section n="07" title="What people can type" lead="Be relaxed about what goes in. Show it one way.">
        <div className={s.two}>
          <Table
            head={['They type', 'We show', 'Why']}
            rows={[
              ['5 nov, 5 November, nov 5', 'Thu, 5 Nov 2026', 'No year means the next one coming up'],
              ['5/11/2026, 5-11-26', 'Thu, 5 Nov 2026', 'Day first, as in India. Never 11 May'],
              ['10, 10am, 1000', '10:00 AM', '7 to 11 is morning, 12 to 6 is afternoon'],
              ['22:15, 10.15 pm', '10:15 PM', '24-hour works, but we show 12-hour'],
              ['soon', 'As typed, with an error', 'We don’t guess'],
            ].map(([a, b, c]) => [<span className={s.plain}>{a}</span>, b, c])}
          />
          <Table
            head={['Problem', 'Message']}
            rows={[
              ['Can’t read it', 'Type a date like 5 Nov 2026  ·  Type a time like 10:00 AM'],
              ['The day doesn’t exist', 'November has 30 days'],
              ['In the past', 'Choose a day from today on  ·  Choose a time after 2:40 PM'],
              ['Only half filled in', 'Add a time  ·  Add a date'],
              ['Closes before it opens', 'Must be after it opens, 5 Nov, 10:00 AM'],
            ]}
          />
        </div>
      </Section>

      <Section n="08" title="On our screen" lead="Create assessment, step 3.">
        <div className={s.two}>
          <div><div className={s.screenTile}><When scheduled /></div><Name name="Schedule">The time zone shows once, under the last field.</Name></div>
          <div><div className={s.screenTile}><When scheduled={false} /></div><Name name="Start now">Only Closes is left to set.</Name></div>
        </div>
        <p className={s.line}>In one line, such as the footer or Review: <b>Opens Thu, 5 Nov, 10:00 AM · Closes Sat, 7 Nov, 11:59 PM</b>. Leave the year out only when it’s this year.</p>
      </Section>

      <Section n="09" title="Sizes and small screens" lead="Medium, 44 high, in forms. Date is at least 174 wide and time at least 120.">
        <div className={s.four}>
          <div>
            <div className={`${s.stage} ${s.sizeStage} ${t.dots}`}><div className={`${s.z80} ${s.w300}`}><Opens spacing="compact" /></div></div>
            <Name name="Small · 36">Admin tables and filters only.</Name>
            <div className={`${s.stage} ${s.underStage} ${t.dots}`}><div className={`${s.z80} ${s.w220}`}><Opens /></div></div>
            <Name name="Under 360 wide">Time moves under the date.</Name>
          </div>
          <div>
            <div className={`${s.tall} ${t.dots}`}>
              <div className={s.mini}><Opens /><Closes helperText={undefined} /></div>
            </div>
            <Name name="Phone · the fields">Side by side from 360 up. Shown at 0.8×, like the others here.</Name>
          </div>
          <div>
            <Sheet title="Opens">
              <div className={s.sheetCalendar}>
                <Calendar month="2026-11-05" focus="2026-11-05" selected="2026-11-05" today="2026-11-03" blocked={(d) => (d < '2026-11-03' ? 'in the past' : null)} canPrevious={false} canNext onMonth={noop} onFocusDay={noop} onPick={noop} />
              </div>
            </Sheet>
            <Name name="Phone · date">A bottom sheet under 768. Days take taps in 44.</Name>
          </div>
          <div>
            <Sheet title="Opens, time">
              <div className={`${f.times} ${s.sheetTimes}`}><TimeList options={sheetTimes} value="10:00" label="Opens, time" onPick={noop} drawActive={null} /></div>
            </Sheet>
            <Name name="Phone · time">Rows grow to 44.</Name>
          </div>
        </div>
      </Section>

      <Section n="10" title="Usage guidelines" lead="Three pairs.">
        <div className={t.cards3x}>
          <Use ok note="The weekday helps them catch a wrong date."><Opens /></Use>
          <Use ok note="Say what’s wrong and what it’s compared with."><Closes errorMessage="Must be after it opens, 9 Nov" datePickerProps={{ isInvalid: true }} /></Use>
          <Use ok note="Empty until they choose."><Field label="Opens" /></Use>
          <Use ok={false} note="5 November or 11 May? Morning or night?"><Opens datePickerProps={{ dateFormat: 'DD/MM/YYYY' }} timePickerProps={{ timeFormat: 'HH:mm' }} /></Use>
          <Use ok={false} note="The date is fine. The order isn’t."><Closes errorMessage="Invalid date" datePickerProps={{ isInvalid: true }} /></Use>
          <Use ok={false} note="A default nobody chose. It’s easy to miss, and the test opens at the wrong time."><Opens defaultValue="2026-11-03T00:00+05:30" /></Use>
        </div>
        <p className={s.line}>Don’t use it for how long a test lasts (Number field, A-P23), for a choice like “This week” (Select, A-P11), or for the time left in a test (Countdown, A-P20).</p>
      </Section>

      <Section n="11" title="Behaviour and accessibility" lead="Everything works by typing. The calendar is a shortcut.">
        <Table
          head={['Topic', 'Rule']}
          rows={[
            ['Opening it', 'A click on the field or its icon, or Alt and Down arrow. Tabbing into the field doesn’t open it.'],
            ['Keys in the calendar', 'Arrows move a day or a week. Home and End go to Monday and Sunday. Page Up and Page Down change month, with Shift they change year. Enter picks and goes back to the field. Esc closes and changes nothing.'],
            ['Keys in the time list', 'Up and Down move, typing jumps to a time, Enter picks, Esc closes.'],
            ['When we check', 'When they leave the field, not on each key. The pair is checked once both are filled.'],
            ['Names', 'The two boxes are a group named “Opens”. Inside it they’re read as “Date” and “Time”, so the two Time boxes don’t sound the same.'],
            ['Icon buttons', '“Choose date, Thursday 5 November 2026 chosen” and “Choose time, 10:00 AM chosen”.'],
            ['Calendar', <span>A dialog with a <Code>grid</Code> inside. Each day is read in full: “Thursday 5 November 2026, chosen”. The new month is announced.</span>],
            ['Days that can’t be picked', <span><Code>aria-disabled</Code>, still reachable, with the reason: “before it opens”.</span>],
            ['Time zone', 'Part of the field’s description, so it’s read with it. Saved with the value.'],
          ]}
        />
      </Section>

      <Section n="12" title="What we have today" lead="Drawn once, in the Question Bank.">
        <Table
          head={['Where', 'Today', 'Becomes']}
          rows={[
            ['Create assessment · Schedule', 'Four boxes, 40 high, labels 600. Nothing opens', 'Two pairs, 44 high, labels 500, with calendar and time list'],
            ['Same screen · the dates', '“Wed, 5 Nov 2026” and “Fri, 7 Nov 2026”', 'Thu and Sat. Those are the real weekdays in 2026'],
            ['Same screen · time zone', 'Not shown', 'Under the last field'],
            ['Streak popover · calendar', 'Weekday letters 11, days 30 wide', 'Letters 12 here. The streak one can follow when A-T16 gets its own spec'],
          ]}
        />
        <div className={t.cards3x}>
          {[
            ['To confirm · time zone', 'Is every college in India? If yes, one fixed zone is enough. If not, the field needs the college’s own zone.'],
            ['To confirm · late starters', 'If someone starts 10 minutes before it closes, do they still get 25 minutes, or only 10? The helper text depends on it.'],
            ['To confirm · after it opens', 'This spec locks Opens once the test is open and lets Closes change. Check that with the team.'],
          ].map(([title, body]) => <div key={title} className={`${t.note} ${t.warn} ${s.amber}`}><h3>{title}</h3><p>{body}</p></div>)}
        </div>
      </Section>

      <Section n="13" title="Tokens" lead="Component → semantic → primitive.">
        <div className={`${t.tableWrap} ${t.tableCard}`}>
          <table className={t.table}>
            <thead><tr>{['Property', 'Component token', 'Semantic token', 'Primitive', 'Value'].map((h) => <th key={h}>{h}</th>)}</tr></thead>
            <tbody>
              {tokens.map(([property, component, semantic, primitive, value, swatch]) => (
                <tr key={property}>
                  <td>{property}</td>
                  <td><span className={t.mono}>{component}</span>{typeof component === 'string' && component.startsWith('--') ? <> <em className={t.new}>NEW</em></> : null}</td>
                  <td><span className={t.mono}>{semantic}</span></td>
                  <td><span className={t.mono}>{primitive}</span></td>
                  <td>{swatch ? <i className={t.swatch} style={{ background: swatch }} /> : null}<span className={t.mono}>{value}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section n="14" title="Properties" lead={<>Names follow Atlassian’s DateTimePicker. <Gateway /> marks what we add.</>}>
        <Table head={['DateTimeField', 'Type', 'Default', 'Description']} rows={fieldProps} />
        <Table head={['Date and time halves', 'Type', 'Default', 'Description']} rows={halfProps} />
        <p className={t.foot}>Story IDs when built: <Code>gateway-components-date-time-field--guidelines</Code>, <Code>--playground</Code>. Inventory row A-P28.</p>
      </Section>
    </div>
  );
}
