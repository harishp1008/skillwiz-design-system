import type { ReactNode } from 'react';
import { Button } from '../../../components/Button';
import { Icon } from '../../../components/Icon';
import t from '../../Table/docs/TableDocs.module.css';
import { Card, Code, Hero, New, Props, Rules, Section, Tokens, type PropRow, type TokenGroup } from '../../Table/docs/docKit';
import { AlertBanner, type AlertAppearance } from '../AlertBanner';
import { AlertBannerSpec } from './AlertBannerSpec';
import s from './AlertBannerGuidelines.module.css';

const Shield = () => <Icon name="shield" size="md" />;
const Act = ({ label, busy, focus }: { label: string; busy?: boolean; focus?: boolean }) => (
  <Button size="sm" label={label} loading={busy} forceState={focus ? 'focus' : undefined} />
);
const B = (name: string, rest = '') => <><b>{name}</b><span className={s.rest}>{rest}</span></>;

/* ---------- 01 ---------- */
const parts: [string, string][] = [
  ['Container', 'Status wash, 1px status border, 14 radius, no shadow. Fills the width of what it’s about.'],
  ['Icon', '20, in the status colour. Lines up with the title.'],
  ['Title', '14/20 bold, slate 900. Says what happened, in one sentence.'],
  ['Text', 'Optional, 13/20 slate 600. What it means or what to do. Up to 2 lines.'],
  ['Action', 'Optional. One small secondary button, or one link.'],
  ['Close', 'Optional. Only when nothing is lost by hiding it.'],
];
const Mark = ({ n, x, y }: { n: number; x: number; y: number }) => <span className={s.mark} style={{ left: x, top: y }}>{n}</span>;
const Lead = ({ x, y, w = 1, h = 1 }: { x: number; y: number; w?: number; h?: number }) => <span className={s.line} style={{ left: x, top: y, width: w, height: h }} />;
const Dot = ({ x, y }: { x: number; y: number }) => <span className={s.dot} style={{ left: x, top: y }} />;
const Note = ({ x, y, children }: { x: number; y: number; children: ReactNode }) => <span className={s.note} style={{ left: x, top: y }}>{children}</span>;

/* ---------- 02 ---------- */
const today: ReactNode[][] = [
  ['Placement readiness test is live', '17c', 'Violet strip and dot', 'Neutral with a green live dot · “Go to test”. Updated on 17c'],
  ['Couldn’t enroll you', '19', 'Amber, radius 12, brown text', 'Error · “Try again”. It failed, so it’s red'],
  ['Your shield covered Wednesday', '15c', 'Blue, radius 18, blue text', 'Information, shield icon'],
  ['Your plan has been recalibrated', '12', 'A card with a list of changes', 'Information on top; the change list stays its own card'],
  ['Drafts are private to you', 'Q09', 'Blue, no icon, no border, blue text', 'Information, can be closed'],
  ['2 flagged questions still in the test', 'Q12', 'Amber, radius 16 · radius 12', 'Warning · “Review”'],
  ['Looks like a duplicate of Q-0001', 'Q02', 'Amber, radius 14', 'Warning'],
  ['1 student report', 'Q02', 'Red, radius 14', 'Error'],
  ['Tagged Hard, but most students get it right', 'Q02', 'Blue, solid purple button', 'Information · “Retag” as secondary'],
  [B('Your code didn’t compile', ' and 5 other results'), 'Q08', 'Radius 8, 12 text, no border', 'Error, warning, success or neutral while running'],
  ['All 5 gaps closed', 'Placement hub, student', 'Green text, no icon, no border', 'Success'],
];

/* ---------- 03 ---------- */
const Sw = ({ c, hex }: { c: string; hex: string }) => <span style={{ whiteSpace: 'nowrap' }}><i className={s.sw} style={{ background: `var(--gw-color-${c})` }} />{hex}</span>;
const row = (name: string, w: [string, string], b: [string, string], i: [string, string], a: string, c: string, d: string): ReactNode[] =>
  [name, <Sw c={w[0]} hex={w[1]} />, <Sw c={b[0]} hex={b[1]} />, <Sw c={i[0]} hex={i[1]} />, a, c, d];
const contrast: ReactNode[][] = [
  row('Information', ['blue-50', '#EFF6FF'], ['blue-200', '#BFDBFE'], ['blue-700', '#1D4ED8'], '16.4:1', '7.0:1', '6.2:1'),
  row('Warning', ['amber-50', '#FFF2E0'], ['amber-200', '#FDD9A5'], ['amber-700', '#B45309'], '16.2:1', '6.9:1', '4.6:1'),
  row('Error', ['red-50', '#FEF2F2'], ['red-200', '#FECACA'], ['red-700', '#B91C1C'], '16.3:1', '6.9:1', '5.9:1'),
  row('Success', ['green-50', '#ECFDF5'], ['green-200', '#A7F3D0'], ['green-700', '#047857'], '16.9:1', '7.2:1', '5.2:1'),
  row('Neutral', ['slate-0', '#FFFFFF'], ['slate-300', '#CBD5E1'], ['green-700', '#047857'], '17.9:1', '7.6:1', '5.5:1'),
];
const Kind = ({ name, note, children }: { name: string; note: string; children: ReactNode }) => (
  <div>{children}<p><b>{name}.</b> {note}</p></div>
);

/* ---------- 09 ---------- */
const Use = ({ ok, note, children }: { ok?: boolean; note: string; children: ReactNode }) => (
  <div className={t.uCell}>
    <div className={`${t.uWell} ${s.well}`}>{children}</div>
    <div className={`${t.uRule} ${ok ? t.uDo : t.uDont}`} />
    <p className={t.note2}><b className={ok ? t.okText : t.noText}>{ok ? 'Do.' : 'Don’t.'}</b> {note}</p>
  </div>
);
const Bare = ({ appearance, title }: { appearance: AlertAppearance; title: string }) => <AlertBanner appearance={appearance} title={title} />;

/* ---------- 12, 13 ---------- */
const tk = (name: string) => <>{name} <New /></>;
const tokens: TokenGroup[] = [{ rows: [
  ['Radius', tk('--alert-radius'), '--radius-lg', '14', '14'],
  ['Padding / gap', tk('--alert-py · -px · -gap'), '--space-3 · --space-4 · --space-3', '12 · 16 · 12', '12 · 16 · 12'],
  ['Title', tk('--alert-title'), '--text-primary', '14/20 · 700 · --slate-900', '#0F172A', 'slate-900'],
  ['Text', tk('--alert-text'), '--text-secondary', '13/20 · 400 · --slate-600', '#475569', 'slate-600'],
  ['Information', tk('--alert-information-bg · -border · -icon'), '--info-wash · -border · -text', '--blue-50 · 200 · 700', '#EFF6FF', 'blue-50'],
  ['Warning', tk('--alert-warning-bg · -border · -icon'), '--warning-wash · -border · -text', '--amber-50 · 200 · 700', '#FFF2E0', 'amber-50'],
  ['Error', tk('--alert-error-bg · -border · -icon'), '--error-wash · -border · -text', '--red-50 · 200 · 700', '#FEF2F2', 'red-50'],
  ['Success', tk('--alert-success-bg · -border · -icon'), '--success-wash · -border · -text', '--green-50 · 200 · 700', '#ECFDF5', 'green-50'],
  ['Neutral', tk('--alert-neutral-bg · -border · -icon'), '--bg-surface · --border-default · --success-text', '--slate-0 · 300 · --green-700', '#FFFFFF', 'slate-0'],
  ['Motion in / out', '—', '--dur-base · --dur-fast', '200 · 140ms', '200 · 140ms'],
] }];
const properties: PropRow[] = [
  ['appearance', "'information' | 'warning' | 'error' | 'success' | 'neutral'", "'information'", 'What kind of message it is. Atlassian has discovery, in purple, where we have neutral.'],
  ['title', 'string', 'required', 'One sentence. Atlassian makes it optional; here every alert has one.'],
  ['children', 'ReactNode', '—', 'The text after or under the title.'],
  ['actions', 'ReactElement', '—', 'One small Button or link. Atlassian says no more than two.'],
  ['icon', 'ElementType', 'by appearance', 'Only for a more exact icon, like the shield.'],
  ['iconLabel', 'string', 'by appearance', 'The icon’s name for screen readers.'],
  ['isDismissible', 'boolean', 'false', 'Shows the close button. Not for warning, error or neutral.'],
  ['onDismiss', '() => void', '—', 'Save that it was closed, so it doesn’t come back.'],
  ['*layout', "'auto' | 'inline' | 'stacked'", "'auto'", 'Auto stacks the action when the alert is under 480 wide.'],
  ['*isLoading', 'boolean', 'false', 'Spinner instead of the icon, for work in progress.'],
  ['headingLevel', "'h2' … 'h6'", "'h2'", 'Match the page outline.'],
  ['testId', 'string', '—', 'Adds data-testid.'],
];

export function AlertBannerGuidelines() {
  return (
    <div className={t.page}>
      <Hero
        title="Alert banner"
        lead="A coloured strip in the page that tells the person about something they need to know here and now. It pushes content down instead of covering it, and it stays until the situation changes."
        meta="From boards 12, 15, 17c, 19, Q02–Q12 · 24 Dec 2026 · Proposed"
      />

      <Section n="01" title="Anatomy" lead="Six parts. Only the container, icon and title are always there.">
        <div className={`${s.anatomy} ${t.dots}`} inert>
          <div className={s.board}>
            <div className={s.specimen}>
              <AlertBanner appearance="warning" layout="inline" title="2 flagged questions still in the test"
                actions={<span className={s.pair}><Act label="Review" /><span className={s.closeStill}><Icon name="x" size="md" /></span></span>}>
                <p>Q2 possible duplicate · Q4 difficulty mismatch. You can publish anyway.</p>
              </AlertBanner>
            </div>
            <Note x={42} y={100}>radius 14 · pad 12 16</Note><Mark n={1} x={53} y={131} /><Lead x={64} y={131} w={183} /><Dot x={247} y={131} />
            <Note x={132} y={22}>20 · status colour</Note><Mark n={2} x={274} y={30} /><Lead x={274} y={41} h={69} /><Dot x={274} y={109} />
            <Mark n={3} x={416} y={30} /><Note x={436} y={22}>14/20 · 700</Note><Lead x={416} y={41} h={70} /><Dot x={416} y={111} />
            <Mark n={4} x={719} y={30} /><Note x={738} y={22}>13/20 · 400</Note><Lead x={719} y={41} h={95} /><Dot x={719} y={136} />
            <Mark n={5} x={1022} y={30} /><Note x={1040} y={22}>36 · secondary</Note><Lead x={1022} y={41} h={72} /><Dot x={1022} y={113} />
            <Note x={1205} y={100}>32 · optional</Note><Mark n={6} x={1283} y={131} /><Lead x={1103} y={131} w={169} /><Dot x={1103} y={131} />
            <p className={s.caption}>From Q12, Create assessment. The close button is shown to number it; this alert wouldn’t have one.</p>
          </div>
        </div>
        <ol className={`${t.legend4} ${s.three}`}>
          {parts.map(([name, text], i) => <li key={name}><span className={t.pnumLight}>{i + 1}</span><div><h3>{name}</h3><p>{text}</p></div></li>)}
        </ol>
      </Section>

      <Section n="02" title="Where we use it today" lead="Built by hand each time: six corner radii (0 to 18), with and without borders and icons, and text that’s sometimes coloured. The last column is what each becomes.">
        <Rules head={['Alert', 'Screen', 'Today', 'With this spec']} rows={today} />
      </Section>

      <Section n="03" title="Appearance" lead="Five, named by what the message is. Four have a colour because they carry a status. Neutral has none. Text stays dark in all of them.">
        <div className={s.list} inert>
          <Kind name="Information" note="Good to know. Nothing is wrong and nothing has to be done.">
            <AlertBanner icon={Shield} title="Your shield covered Wednesday.">Your 12-day streak is safe. 1 shield left; you earn another at 14 days.</AlertBanner>
          </Kind>
          <Kind name="Warning" note="Something may cause a problem. The person can still go ahead.">
            <AlertBanner appearance="warning" title="2 selected questions are flagged.">You can review them in the next step.</AlertBanner>
          </Kind>
          <Kind name="Error" note="Something failed or is blocked. Always says what to do next.">
            <AlertBanner appearance="error" title="Couldn’t enroll you." actions={<Act label="Try again" />}>Check your connection and try again. Nothing was changed.</AlertBanner>
          </Kind>
          <Kind name="Success" note="A result that matters on this page after a reload. A quick “Saved” is a toast.">
            <AlertBanner appearance="success" title="All 5 gaps closed.">Every step has an evaluated result. Your QA / SDET goal is complete.</AlertBanner>
          </Kind>
          <Kind name="Neutral" note="Happening right now: a live test, or work in progress. White with a slate border, so it stands out from the page without alarming anyone. The green live dot is the only colour; for work in progress it’s a grey spinner.">
            <AlertBanner appearance="neutral" title="Placement readiness test is live." actions={<a href="#test">Go to test</a>}>Start before 3:50 pm to get the full 40 minutes.</AlertBanner>
          </Kind>
        </div>
        <div className={s.mt}><Rules head={['Appearance', 'Wash', 'Border', 'Icon', 'Title on wash', 'Text on wash', 'Icon on wash']} rows={contrast} /></div>
      </Section>

      <Section n="04" title="Layouts" lead="Picked by how much there is to say and how wide the space is.">
        <div className={t.cards2} inert>
          <Card name="One line" note="Title and text run together at 14. The first choice.">
            <AlertBanner title="Drafts are private to you." isDismissible>Students and other trainers can’t see them.</AlertBanner>
          </Card>
          <Card name="With detail" note="Text goes under the title at 13 when it needs its own sentence.">
            <AlertBanner appearance="warning" title="Test case 4 took longer than 2 s"><p>Your code may be correct but too slow for large inputs. Look for nested loops.</p></AlertBanner>
          </Card>
          <Card name="With action" note="The action sits on the right, centred.">
            <AlertBanner appearance="error" title="Your code didn’t compile" actions={<Act label="Go to line 8" />}><p>1 error · no test cases were run</p></AlertBanner>
          </Card>
          <Card name="Narrow" note="In side panels and under 480 wide, the action moves below the text.">
            <div className={s.narrow}>
              <AlertBanner appearance="warning" title="2 questions need a look" actions={<Act label="Review" />}><p>Q2 may duplicate Q-0019 in Sequences. Q4 is tagged Hard but 82% of students get it right.</p></AlertBanner>
            </div>
          </Card>
        </div>
      </Section>

      <Section n="05" title="Placement" lead="As close as possible to what it’s about.">
        <Rules head={['Level', 'Where it goes', 'Width', 'Example']} rows={[
          ['Page', 'Below the page title, above the first section. 24 below it', 'The content column', 'Placement readiness test is live'],
          ['Section', 'Inside the card, right above the thing it’s about. 16 around it', 'The card, minus padding', '2 flagged questions still in the test'],
          ['Panel or dialog', 'First item in the body or slot', 'The panel, minus padding', 'Looks like a duplicate of Q-0001'],
        ]} />
        <div className={s.mt}><Rules head={['Rule', 'Detail']} rows={[
          ['How many', 'One at page level. If two apply, show the more serious one: error, warning, neutral, information, success.'],
          ['Two in a section', 'At most two, 8 apart. Three or more become one alert with a count: “3 things to fix”.'],
          ['Scrolling', 'It scrolls away with the page. It’s never sticky and never floats.'],
        ]} /></div>
      </Section>

      <Section n="06" title="Alert or something else?" lead="Alerts stay in the page. Use them for things that are still true.">
        <Rules head={['Use', 'When', 'From our screens']} rows={[
          ['Alert banner', 'It’s still true, and it belongs to this page or section', 'Test is live · 2 flagged questions'],
          ['Toast (48)', 'It just happened and needs no answer', 'Check passed · +4 PRS'],
          ['Snackbar (49)', 'The person did it and can undo it', 'Tags added to 5 questions · Undo'],
          ['Field error', 'One field is wrong', 'Enter a name for the assessment'],
          ['Confirmation dialog (54)', 'They must decide before going on', 'Leave this test?'],
          ['Status pill (39)', 'The state of one item in a list', 'Live · Closed'],
        ]} />
      </Section>

      <Section n="07" title="States and behaviour" lead="What happens from the moment it appears.">
        <div className={t.cards3} inert>
          <Card name="Working" note="A spinner replaces the icon. The same alert turns into the result.">
            <AlertBanner appearance="neutral" isLoading title="Running test cases…">2 of 6 done</AlertBanner>
          </Card>
          <Card name="Action working" note="The alert stays until the retry finishes, then goes or updates its text.">
            <AlertBanner appearance="error" layout="inline" title="Couldn’t enroll you." actions={<Act label="Trying…" busy />} />
          </Card>
          <Card name="Focus" note="The action and close take focus. The alert itself doesn’t.">
            <AlertBanner appearance="warning" layout="inline" title="2 flagged questions" actions={<Act label="Review" focus />} />
          </Card>
        </div>
        <div className={s.mt}><Rules head={['Moment', 'What happens']} rows={[
          ['Appears', 'Fades in over 200ms while the content below moves down. Already there on page load: no motion.'],
          ['Solved', 'Goes by itself as soon as it’s no longer true. Never leave an old error on the page.'],
          ['Closed by the person', 'Fades out in 140ms. Stays closed for that person until something new happens.'],
          ['Time', 'No timer, ever. If it should go by itself after a few seconds, it’s a toast.'],
        ]} /></div>
      </Section>

      <Section n="08" title="Action and close" lead="What each appearance can have.">
        <Rules head={['Appearance', 'Action', 'Close button']} rows={[
          ['Information', 'Optional', 'Yes, if it’s a tip'],
          ['Warning', 'Expected when it can be fixed here: “Review”', 'No, it goes when it’s fixed'],
          ['Error', 'Expected: “Try again”, “Go to line 8”', 'No'],
          ['Success', 'Optional', 'Yes'],
          ['Neutral', 'One link to the live thing: “Go to test”', 'No, it goes when it ends'],
        ]} />
        <p className={s.after}><b>Button or link?</b> A small secondary button when it does something here (Try again, Review). A link when it only takes the person somewhere (Go to test). Never a primary button: the page already has one.</p>
      </Section>

      <Section n="09" title="Usage guidelines" lead="Three pairs: do on top, don’t below.">
        <div className={t.cards3} inert>
          <Use ok note="Say what happened, then what to do."><AlertBanner appearance="error" title="Couldn’t enroll you.">Check your connection and try again.</AlertBanner></Use>
          <Use ok note="Dark text on the wash. The icon carries the colour."><AlertBanner appearance="success" title="All 5 gaps closed.">Your QA / SDET goal is complete.</AlertBanner></Use>
          <Use ok note="One alert that covers both problems."><AlertBanner appearance="warning" layout="inline" title="2 flagged questions" actions={<Act label="Review" />} /></Use>
          <Use note="A code and no way forward."><AlertBanner appearance="error" title="Error 503">Something went wrong.</AlertBanner></Use>
          <Use note="Coloured text and no icon, so colour alone says what it is."><div className={s.coloured}><b>All 5 gaps closed.</b> Your QA / SDET goal is complete.</div></Use>
          <Use note="A stack of alerts. People skip all of them.">
            <div className={s.stack}><Bare appearance="warning" title="Q2 may be a duplicate" /><Bare appearance="information" title="Q4 difficulty mismatch" /><Bare appearance="error" title="1 student report" /></div>
          </Use>
        </div>
      </Section>

      <Section n="10" title="Accessibility" lead="Keyboard and screen reader.">
        <Rules head={['Topic', 'Rule']} rows={[
          ['Role', <>Errors that appear after an action use <Code>role="alert"</Code>. Everything else that appears later uses <Code>role="status"</Code>. If it’s there on page load, no role.</>],
          ['Icon', 'Has a text name: “Error”, “Warning”, “Success”, “Information”, “Live”. So the type isn’t told by colour alone.'],
          ['Focus', 'Never moves to the alert by itself. After closing, it goes to the next thing on the page.'],
          ['Close', <><Code>aria-label="Close"</Code> plus the title. 32 with a 44 hit area.</>],
          ['Progress', '“2 of 6 done” isn’t announced on every step, only the final result.'],
          ['Zoom', 'At 200% it switches to the narrow layout. Text wraps and is never cut off.'],
        ]} />
      </Section>

      <Section n="11" title="Against Gateway foundations" lead="What the boards and the style guide do differently, and what this spec settles.">
        <div className={t.cards4}>
          <div className={t.warn}><h3>Failed enroll in amber</h3><p>Board 19 shows “Couldn’t enroll you” in amber. Amber means you can still go ahead; this failed, so it becomes red.</p></div>
          <div className={t.warn}><h3>Live isn’t a colour</h3><p>The live strip was violet, the same as buttons, the active nav item and selected cards, so it was lost and heavy at once. Now neutral with a green dot. Red stays for errors.</p></div>
          <div className={t.warn}><h3>Corner radius</h3><p>Boards used 0, 8, 12, 14, 16 and 18. The style guide says radius-lg, 14.</p></div>
          <div className={t.warn}><h3>Weight 600</h3><p>The style guide and board 17c use 600 for titles and links. By the three-weight rule: 700 for titles, 500 for actions.</p></div>
        </div>
      </Section>

      <Section n="12" title="Tokens" lead="Component → semantic → primitive.">
        <Tokens groups={tokens} />
      </Section>

      <Section n="13" title="Properties" lead="Named after Atlassian’s Section message. GATEWAY marks our additions, in the same naming style.">
        <Props rows={properties} />
        <p className={t.foot}>Story IDs when built: <Code>gateway-patterns-alert-banner--guidelines</Code>, <Code>--playground</Code>. Inventory row A-T19.</p>
      </Section>

      <Section n="14" title="Spec for code" lead="Machine-readable version of this page. Engineers and code assistants read this first: where the source is, copy-paste code, and every prop.">
        <AlertBannerSpec />
      </Section>
    </div>
  );
}
