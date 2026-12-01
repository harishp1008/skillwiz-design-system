import type { ReactNode } from 'react';
import { tokenMeta, tokenValues, type TokenPath } from '../../../tokens/tokens.generated';
import { DateInput } from '../DateInput';
import { TimeInput } from '../TimeInput';
import { DateRangeInput } from '../DateRangeInput';
import { DateTimeInput } from '../DateTimeInput';
import { TextInput } from '../../TextInput';
import { Chip } from '../../Chip';
import { labelIcons } from '../../shared/labelIcons';
import { SourceLinks } from '../../shared/docs/SourceLinks';
import { stopDemoLinks } from '../../shared/docs/demoLinks';
import base from '../../Button/docs/ButtonGuidelines.module.css';
import s from './DateTimeInputGuidelines.module.css';

/* Page chrome (section, table, cards, do/don't) is shared with the Button page via its CSS module. Every figure uses a fixed "today" of 19 Oct 2026, the date in the spec. */
const TODAY = '2026-10-19';
const LIMITS = { today: TODAY, min: TODAY, max: '2026-10-31' } as const;

function Tok({ path }: { path: TokenPath }) {
  const meta = tokenMeta[path];
  const ref = meta.references?.[0];
  return (
    <>
      <code>{meta.cssVar}</code>
      <span className={base.mapped}>{ref ? `→ ${ref}` : String(tokenValues[path])}</span>
    </>
  );
}
const toks = (...paths: string[]) => (
  <div className={s.toks}>
    {paths.map((p) => (
      <div key={p}>
        <Tok path={p as TokenPath} />
      </div>
    ))}
  </div>
);
const dt = (...p: string[]) => toks(...p.map((x) => `date-time-input.${x}`));

function Section({ n, title, intro, children }: { n: string; title: string; intro?: ReactNode; children: ReactNode }) {
  return (
    <section className={base.section} aria-labelledby={`dt-${n}`}>
      <h2 id={`dt-${n}`} className={base.h2}>
        <span>{n}</span>
        {title}
      </h2>
      {intro ? <p className={base.intro}>{intro}</p> : null}
      {children}
    </section>
  );
}

function Table({ head, rows }: { head: ReactNode[]; rows: ReactNode[][] }) {
  return (
    <div className={base.tableWrap}>
      <table className={base.table}>
        <thead>
          <tr>{head.map((h, i) => <th key={i}>{h}</th>)}</tr>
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

function Card({ title, children, text, white, tall }: { title?: ReactNode; children: ReactNode; text: ReactNode; white?: boolean; tall?: boolean }) {
  return (
    <div className={`${base.card} ${s.live}`}>
      <div className={`${s.stage} ${white ? s.stageWhite : ''} ${tall ? s.calStage : ''}`}>{children}</div>
      <div className={base.cardBody}>
        {title ? <h3 className={base.cardTitle}>{title}</h3> : null}
        <p className={base.cardText}>{text}</p>
      </div>
    </div>
  );
}

function DoDont({ ok, text, children }: { ok: boolean; text: ReactNode; children: ReactNode }) {
  return (
    <div className={`${base.dd} ${s.live}`}>
      <div className={`${base.ddStage} ${s.ddStage}`}>{children}</div>
      <div className={`${base.ddFoot} ${ok ? '' : base.ddFootBad}`}>
        <span className={`${base.ddIcon} ${ok ? '' : base.ddIconBad}`} aria-hidden="true">
          {ok ? labelIcons.checkCircle : labelIcons.close}
        </span>
        <span>
          <b className={base.strong}>{ok ? 'Do.' : 'Don’t.'}</b> {text}
        </span>
      </div>
    </div>
  );
}

const W = ({ children }: { children: ReactNode }) => <div style={{ width: '100%', maxWidth: 280 }}>{children}</div>;

const legend: [string, string][] = [
  ['Label', 'Above the field, like every input.'],
  ['Field · typed value', 'People can type the date (“21/10”, “21 oct”) or pick it. It shows the full value back in one format.'],
  ['Calendar button', 'Opens the calendar. Clicking in the field puts the cursor in for typing.'],
  ['Format hint', 'Shows the format; for times it shows the time zone.'],
  ['Month + prev / next', 'Month and year with previous and next. The month can’t go past the allowed range.'],
  ['Weekdays · Mon first', 'Monday first, two letters.'],
  ['Disabled · before today', 'Outside the allowed range (here, before today). Visible but greyed out.'],
  ['Today · outline', 'Outlined so people can find it, even when another day is selected.'],
  ['Selected · filled', 'Filled blue.'],
  ['Today · Clear', '“Today” jumps to and picks today; “Clear” empties an optional field.'],
  ['Selected time · check', 'Blue text and a check, like a select.'],
  ['Past time · disabled', 'Disabled when the date is today and the time has passed.'],
];

export function DateTimeInputGuidelines() {
  return (
    <div className={base.page} onClickCapture={stopDemoLinks}>
      <header>
        <p className={base.eyebrow}>Components</p>
        <h1 className={base.title}>Date &amp; time input</h1>
        <p className={base.lead}>A text field you can type a date or time into, with a calendar or time list to pick from. Used to schedule and reschedule tests, and to filter by date.</p>
      </header>

      <Section n="01" title="Anatomy" intro="Date field open on its calendar (left) and time field open on its list (right).">
        <div className={s.anaFig}>
          <div className={`${s.open}`}>
            <div className={s.fieldSlot}>
              <DateInput {...LIMITS} label="New date" defaultValue="2026-10-25" forceOpen showFocusRing={false} />
            </div>
          </div>
          <div className={`${s.open} ${s.openTime}`}>
            <div className={s.timeSlot}>
              <TimeInput label="Start time" zone="IST (UTC+5:30)" from="09:00" to="20:00" disabledBefore="09:30" defaultValue="10:00" forceOpen />
            </div>
          </div>
        </div>
        <div className={base.card}>
          <ol className={`${s.legend} ${s.legend2} ${s.legendBox}`}>
            {legend.map(([t, d], i) => (
              <li key={t}>
                <span className={s.numDark}>{i + 1}</span>
                <span><b className={base.strong}>{t}.</b> {d}</span>
              </li>
            ))}
          </ol>
        </div>
        <Table
          head={['Property', 'Value']}
          rows={[
            ['Field', 'The Text input box: S 28 · M 36 · L 44, 1px border, radius 6, side padding 8 / 12 / 16'],
            ['Trailing button', '16px calendar or clock icon in a 24px button, muted; blue while open'],
            ['Value', 'Date 21 Oct 2026 (DD MMM YYYY) · time 10:00 AM (12-hour) · tabular numbers'],
            ['Calendar', '7 × 36 days + 12 padding each side = 276 wide · white · subtle border · radius 8 · overlay shadow · 4 below the field'],
            ['Header', 'Month 14 bold, centred · previous and next 28px buttons'],
            ['Weekdays', '12 / 18 bold muted · Monday first'],
            ['Day', '36 × 36 · 14 body text · radius 6 · hover muted fill'],
            ['Today', '1px focus-colour outline inside the cell · link-blue bold text'],
            ['Selected', 'Action fill · white bold text'],
            ['Range', 'Ends filled, days between tinted selected, inner corners square'],
            ['Disabled day', 'Disabled text, not clickable, still in the grid'],
            ['Time list', 'Select panel · 144 wide · 36px options · 15-minute steps · 8 visible, then it scrolls · selected check'],
            ['Layer', 'Dropdown layer, z-index 200'],
          ]}
        />
      </Section>

      <Section n="02" title="Variants" intro="Date, time, both, or a range.">
        <div className={s.cols2}>
          <Card white title="Date" text="A single day: exam date, date of birth, due date.">
            <W><DateInput {...LIMITS} label="Exam date" defaultValue="2026-10-21" /></W>
          </Card>
          <Card white title="Time" text="A time of day in 15-minute steps, with the time zone in the helper.">
            <W><TimeInput label="Start time" zone="IST (UTC+5:30)" defaultValue="10:00" /></W>
          </Card>
          <Card white title="Date + time" text="Two fields side by side when both are needed (Reschedule). A summary line under them shows the result.">
            <div style={{ width: '100%', maxWidth: 480 }}>
              <DateTimeInput {...LIMITS} now="09:40" zone="IST (UTC+5:30)" durationMinutes={180} defaultValue={{ date: '2026-10-21', time: '10:00' }} />
            </div>
          </Card>
          <Card white title="Date range" text="Two dates in one field, picked in one calendar: first click sets the start, second sets the end. Reports and log filters.">
            <W><DateRangeInput today={TODAY} label="Report period" defaultValue={{ from: '2026-10-19', to: '2026-10-25' }} /></W>
          </Card>
        </div>
      </Section>

      <Section n="03" title="Which input?" intro="Pick by what people already know.">
        <div className={s.states4}>
          <Card white title="A specific day → Date" text="People know the day; the calendar helps them see the weekday.">
            <W><DateInput {...LIMITS} label="Exam date" defaultValue="2026-10-21" /></W>
          </Card>
          <Card white title="A time → Time" text="15-minute steps cover exams; type for anything else.">
            <W><TimeInput label="Start time" defaultValue="10:00" /></W>
          </Card>
          <Card white title="Common periods → Presets" text="For filters (“Last 7 days”), offer presets before a range picker.">
            <div className={s.chips}>
              <Chip label="Today" size="sm" selected />
              <Chip label="Last 7 days" size="sm" />
              <Chip label="This month" size="sm" />
            </div>
          </Card>
          <Card white title="Far past → Type it" text="Typing is faster than paging back years; the calendar opens on the typed year.">
            <W><DateInput today={TODAY} label="Date of birth" defaultValue="1998-03-14" /></W>
          </Card>
        </div>
      </Section>

      <Section n="04" title="States" intro="Field states match Text input; the calendar has its own.">
        <div className={s.states4}>
          <Card white title="Empty" text="Format as the placeholder; the format also stays in the helper.">
            <W><DateInput {...LIMITS} label="Exam date" /></W>
          </Card>
          <Card white title="Hover" text="Darker border.">
            <W><DateInput {...LIMITS} label="Exam date" defaultValue="2026-10-21" forceState="hover" /></W>
          </Card>
          <Card white title="Focus / open" text="Focus border + ring; the icon turns blue.">
            <W><DateInput {...LIMITS} label="Exam date" defaultValue="2026-10-21" forceState="focus" /></W>
          </Card>
          <Card white title="Filled" text="Full date back in one format, whatever was typed.">
            <W><DateInput {...LIMITS} label="Exam date" defaultValue="2026-10-21" /></W>
          </Card>
          <Card white title="Error · invalid" text="Keeps what was typed and says how to fix it.">
            <W><DateInput {...LIMITS} label="Exam date" initialText="31/02/2026" error="That date doesn’t exist. Use DD MMM YYYY." /></W>
          </Card>
          <Card white title="Error · out of range" text="Names the allowed range.">
            <W><DateInput {...LIMITS} label="New date" initialText="17 Oct 2026" error="Pick a date from 19 Oct 2026 to 31 Oct 2026." /></W>
          </Card>
          <Card white title="Disabled" text="Muted; the helper says why.">
            <W><DateInput {...LIMITS} label="Original date" defaultValue="2026-10-19" disabled helper="Set when the test was created." /></W>
          </Card>
          <Card white title="Read-only" text="No button; text can be copied.">
            <W><DateInput {...LIMITS} label="Created on" defaultValue="2026-10-19" readOnly helper="" /></W>
          </Card>
        </div>
        <h3 className={base.cardTitle}>Calendar</h3>
        <div className={s.cards3}>
          <Card tall title="Keyboard focus" text="Arrow keys move a 2px focus ring; Enter picks.">
            <div className={s.open}><div className={s.fieldSlot}><DateInput {...LIMITS} label="New date" defaultValue="2026-10-21" forceOpen showFocusRing forceFocusDay="2026-10-23" /></div></div>
          </Card>
          <Card tall title="Range" text="Ends filled, days between tinted.">
            <div className={s.open}><div className={s.fieldSlot}><DateRangeInput today={TODAY} max="2026-10-31" label="Report period" defaultValue={{ from: '2026-10-19', to: '2026-10-25' }} forceOpen /></div></div>
          </Card>
          <Card tall title="Other month" text="No selection or today in view; “Today” jumps back.">
            <div className={s.open}><div className={s.fieldSlot}><DateInput today={TODAY} label="New date" defaultValue="2026-10-21" forceOpen forceFocusDay="2026-11-15" clearable /></div></div>
          </Card>
        </div>
      </Section>

      <Section n="05" title="Behaviour" intro="Typing, keys, limits and time zone.">
        <Table
          head={['Rule', 'Behaviour']}
          rows={[
            ['Typing', 'Accepts 21/10/2026, 21-10, 21 oct, “tomorrow”. On blur it reformats to 21 Oct 2026. Time accepts 10, 10:15, 1015, 2pm.'],
            ['Open', 'The button or Alt + ↓ opens the calendar on the selected month (or the current month). Focus moves to the selected day, else today.'],
            ['Move', '← → a day, ↑ ↓ a week, Home / End start or end of the week, PgUp / PgDn a month, Shift + PgUp / PgDn a year.'],
            ['Choose', 'Click or Enter picks the day and closes. A range stays open after the first click.'],
            ['Close', 'Esc or a click outside closes without change; focus returns to the field.'],
            ['Limits', 'min / max come from the data (reschedule: from today to the test’s end date). Days outside stay visible, disabled.'],
            ['Time', 'Opens on the selected time, scrolled into view. Past times are disabled when the date is today.'],
            ['Time zone', 'Times are in the proctor’s zone, shown in the helper (IST). If the student is in another zone, the summary line shows both.'],
            ['Position', 'Opens below, 4px gap; flips above when there isn’t room. Left edge lines up with the field.'],
          ]}
        />
      </Section>

      <Section n="06" title="Usage guidelines" intro="Four rules for dates and times.">
        <div className={s.usage}>
          <DoDont ok text="Show the month as a word. 21 Oct can’t be misread."><W><DateInput {...LIMITS} label="Exam date" defaultValue="2026-10-21" /></W></DoDont>
          <DoDont ok={false} text="Use numbers only. 10/11 is 10 Nov or 11 Oct depending on who reads it."><W><TextInput label="Exam date" defaultValue="10/11/2026" /></W></DoDont>
          <DoDont ok text="Say the time zone for anything scheduled."><W><TimeInput label="Start time" zone="IST (UTC+5:30)" defaultValue="10:00" /></W></DoDont>
          <DoDont ok={false} text="Leave the zone out when students sit the test in different places."><W><TimeInput label="Start time" defaultValue="10:00" /></W></DoDont>
          <DoDont ok text="Say the allowed range before they pick."><W><DateInput {...LIMITS} label="New date" defaultValue="2026-10-21" helper="From today, 19 Oct, to 31 Oct" /></W></DoDont>
          <DoDont ok={false} text="Let people pick any day and then reject it."><W><DateInput today={TODAY} label="New date" defaultValue="2026-10-21" /></W></DoDont>
          <DoDont ok text="Let people type far dates."><W><DateInput today={TODAY} label="Date of birth" defaultValue="1998-03-14" /></W></DoDont>
          <DoDont ok={false} text="Make people page back month by month to a far date. 336 clicks on ‹ to reach March 1998."><W><DateInput today={TODAY} label="Date of birth" /></W></DoDont>
        </div>
      </Section>

      <Section n="07" title="Accessibility" intro="A field first, a picker second.">
        <Table
          head={['Topic', 'Rule']}
          rows={[
            ['Field', <>A real <code>input</code> with its label; the format is in the helper and in <code>aria-describedby</code>. Never only in the placeholder.</>],
            ['Button', <><code>aria-label=&quot;Choose date, 21 October 2026&quot;</code>, <code>aria-haspopup=&quot;dialog&quot;</code>, <code>aria-expanded</code>.</>],
            ['Calendar', <><code>role=&quot;dialog&quot;</code> with a <code>role=&quot;grid&quot;</code> labelled by the month. Each day is a button named in full: “Wednesday, 21 October 2026”, with <code>aria-selected</code> (on its grid cell) and <code>aria-disabled</code>.</>],
            ['Month change', 'The month heading is a polite live region, so “November 2026” is read when paging.'],
            ['Time list', <>Same as Select: <code>role=&quot;listbox&quot;</code>, <code>role=&quot;option&quot;</code>, <code>aria-selected</code>.</>],
            ['Not colour alone', 'Selected is filled + bold; today is outlined + bold; disabled days are greyed and skipped.'],
            ['Targets', 'Days and options are 36px.'],
            ['Mobile', 'On phones, use the native date and time pickers.'],
          ]}
        />
      </Section>

      <Section n="08" title="Screens to align" intro="Where dates and times are entered today.">
        <Table
          head={['Screen', 'Today', 'Change']}
          rows={[
            ['Reschedule (6c-h)', 'Plain text boxes for “New date” and “Start time”', 'Date + time fields with calendar and time list; helper shows the range and IST'],
            ['Extend time (6c-g)', 'Shows the new end time as text', 'Keep as text; it is the result, not an input'],
            ['Logs and report filters', 'No date filter yet', 'Date range with presets when one is added'],
          ]}
        />
      </Section>

      <Section n="09" title="Tokens" intro="Nothing in the primitive or semantic layers changed. The PDF's token names map to existing Campus tokens (first table); the component group below only points at them.">
        <Table
          head={['PDF token', 'Campus token']}
          rows={[
            ['--size-control-sm / md / lg', 'size.control.sm / md / lg'],
            ['--color-border-default (field)', 'color.border.input'],
            ['--color-border-strong (hover)', 'color.text.muted: the same as Text input'],
            ['--color-border-focus', 'color.focus.outline'],
            ['--radius-md · --radius-lg', 'radius.control · radius.tile'],
            ['--color-bg-surface · --color-border-subtle', 'color.surface.default · color.border.default'],
            ['--shadow-md · --z-index-dropdown', 'shadow.overlay · layer.dropdown'],
            ['--spacing-12', 'space.control-padding-sm'],
            ['--font-size-14 · --color-text-body', 'type.body.md.size · color.text.body'],
            ['--font-size-12 · --line-height-18', 'type.helper.size · type.helper.line-height'],
            ['--font-weight-bold', 'type.heading.h5.weight'],
            ['--color-text-secondary · --color-text-disabled', 'color.text.muted · color.text.disabled'],
            ['--color-text-link', 'color.action.text'],
            ['--color-action-primary · --color-text-inverse', 'color.action.default · color.text.on-action'],
            ['--color-bg-muted · --color-bg-selected', 'color.surface.muted · color.surface.selected'],
          ]}
        />
        <Table
          head={['Element', 'Tokens']}
          rows={[
            ['Field', toks('text-input.height-sm', 'text-input.height-md', 'text-input.height-lg', 'text-input.border', 'text-input.radius', 'text-input.focus-color')],
            ['Trailing button', dt('trigger-size', 'trigger-radius', 'trigger-icon-size', 'trigger-icon-color', 'trigger-icon-color-open', 'trigger-bg-hover')],
            ['Panel', dt('panel-bg', 'panel-border', 'panel-border-width', 'panel-radius', 'panel-shadow', 'panel-padding', 'panel-offset', 'panel-z-index')],
            ['Header', dt('header-height', 'header-text', 'header-font-size', 'header-line-height', 'header-weight', 'nav-size', 'nav-radius', 'nav-icon-size', 'nav-icon-color', 'nav-bg-hover', 'nav-disabled')],
            ['Weekdays', dt('weekday-text', 'weekday-font-size', 'weekday-line-height', 'weekday-weight')],
            ['Day', dt('day-size', 'day-radius', 'day-font-size', 'day-line-height', 'day-text', 'day-bg-hover', 'day-disabled-text')],
            ['Today', dt('today-ring', 'today-ring-width', 'today-text', 'today-weight')],
            ['Selected · range', dt('selected-bg', 'selected-text', 'selected-weight', 'range-bg')],
            ['Keyboard focus', dt('focus-color', 'focus-ring-width')],
            ['Footer', dt('footer-height', 'footer-border', 'footer-border-width', 'footer-text', 'footer-quiet-text', 'footer-font-size', 'footer-weight', 'footer-radius', 'footer-bg-hover')],
            ['Time list', dt('time-padding', 'time-option-height', 'time-option-padding-x', 'time-option-gap', 'time-option-radius', 'time-option-font-size', 'time-option-line-height', 'time-option-text', 'time-option-hover-bg', 'time-selected-text', 'time-selected-bg', 'time-selected-weight', 'time-disabled-text', 'time-check-size', 'time-check-color')],
            ['Motion', dt('duration', 'easing')],
          ]}
        />
        <p className={s.type}>Calendar width is the day size × 7 plus the panel padding on both sides; the time list is the option height × 4. Both are calculated in the component, not stored as tokens.</p>
      </Section>

      <Section n="10" title="Spec for code">
        <SourceLinks items={[{ label: 'Date & time input source', path: 'campus/components/DateTimeInput' }, { label: 'Component tokens', path: 'campus/tokens/component/component.json' }]} />
        <pre className={s.pre}>{`import { DateInput, TimeInput, DateRangeInput, DateTimeInput } from '@/components';

// Dates travel as 'YYYY-MM-DD', times as 'HH:mm' (24 hour). The field shows 21 Oct 2026 and 10:00 AM.
<DateInput label="Exam date" min={today} max={testEnd} value={date} onChange={setDate} />
<TimeInput label="Start time" zone="IST (UTC+5:30)" value={time} onChange={setTime} />
<DateTimeInput min={today} max={testEnd} zone="IST (UTC+5:30)" durationMinutes={180} value={slot} onChange={setSlot} />
<DateRangeInput label="Report period" max={today} value={range} onChange={setRange} clearable /> // one field, “19 Oct 2026 – 25 Oct 2026”`}</pre>
        <Table
          head={['Prop', 'Type', 'Notes']}
          rows={[
            [<code key="a">value, defaultValue, onChange</code>, 'string | null, (value) => void', 'DateInput: “YYYY-MM-DD”. TimeInput: “HH:mm”. Typing that can’t be read gives null and an error.'],
            [<code key="b">min, max</code>, 'YYYY-MM-DD', 'Days outside stay visible, greyed out. Typing one gives the out-of-range message.'],
            [<code key="c">disabledBefore</code>, 'HH:mm', 'TimeInput. Earlier times are greyed out: the time that has passed when the date is today.'],
            [<code key="d">step, from, to</code>, 'number, HH:mm', 'TimeInput list. 15 minutes by default; people can still type any time.'],
            [<code key="e">zone</code>, 'string', 'TimeInput helper, “IST (UTC+5:30)”.'],
            [<code key="f">durationMinutes, summary</code>, 'number, ReactNode', 'DateTimeInput summary line: “Ends 21 Oct, 1:00 PM · 3h”.'],
            [<code key="g">clearable</code>, 'boolean', 'Adds Clear to the calendar footer, for optional fields.'],
            [<code key="h">label, optional, helper, error, size</code>, 'as Text input', 'The same as the Text input. The helper defaults to the format.'],
            [<code key="i">today, now</code>, 'YYYY-MM-DD, HH:mm', 'Leave out to use this computer’s clock. Set them in tests.'],
          ]}
        />
      </Section>
    </div>
  );
}
