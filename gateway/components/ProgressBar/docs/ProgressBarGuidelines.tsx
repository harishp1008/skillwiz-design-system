import type { ReactNode } from 'react';
import { Button } from '../../Button';
import { Icon } from '../../Icon';
import { AlertBanner } from '../../../patterns/AlertBanner';
import t from '../../../patterns/Table/docs/TableDocs.module.css';
import { Card, Code, Hero, New, Props, Rules, Section, Tokens, type PropRow, type TokenGroup } from '../../../patterns/Table/docs/docKit';
import { ProgressBar } from '../ProgressBar';
import { ProgressBarSpec } from './ProgressBarSpec';
import s from './ProgressBarGuidelines.module.css';

const B = ({ children }: { children: ReactNode }) => <div className={s.spec}>{children}</div>;

/* ---------- 01 ---------- */
const parts: [string, string][] = [
  ['Label', 'What is being measured. 1 to 3 words.'],
  ['Value', 'The number, with its total. Never the bar alone.'],
  ['Track', 'The whole amount. Always visible, even at 0.'],
  ['Fill', 'The amount so far. Round at both ends.'],
  ['Helper', 'Optional. One line: what’s next or how much is left.'],
  ['Target', 'Optional. A line where the student needs to be.'],
];
const Mark = ({ n, x, y }: { n: number; x: number; y: number }) => <span className={s.mark} style={{ left: x, top: y }}>{n}</span>;
const Lead = ({ x, y, w = 1, h = 1 }: { x: number; y: number; w?: number; h?: number }) => <span className={s.lead} style={{ left: x, top: y, width: w, height: h }} />;
const Dot = ({ x, y }: { x: number; y: number }) => <span className={s.dot} style={{ left: x, top: y }} />;
const Note = ({ x, y, children }: { x: number; y: number; children: ReactNode }) => <span className={s.note} style={{ left: x, top: y }}>{children}</span>;

/* ---------- 02 ---------- */
const Sw = ({ c, hex }: { c: string; hex: string }) => <span className={s.nowrap}><i className={s.sw} style={{ background: `var(--gw-color-${c})` }} />{hex}</span>;
const track = <Sw c="slate-200" hex="#E2E8F0" />;
const contrast: ReactNode[][] = [
  ['Default', <Sw c="teal-600" hex="#0D9488" />, track, '3.04:1', '3.74:1', 'Purple 500, #5B47FF, teal #017E94, green #15803D'],
  ['Success', <Sw c="green-700" hex="#047857" />, track, '4.45:1', '5.48:1', 'Purple at 100%'],
  ['Neutral', <Sw c="slate-500" hex="#64748B" />, track, '3.86:1', '4.76:1', 'Purple on attempts and time left'],
  ['Warning', <Sw c="amber-700" hex="#B45309" />, track, '4.07:1', '5.02:1', 'Amber 500, which is 1.74:1 on the track'],
  ['Inverse', <Sw c="teal-300" hex="#5EEAD4" />, 'White at 18%', '6.60:1', '10.89:1 on purple 900', 'Green 300'],
];
const Kind = ({ name, note, stage = '', children }: { name: string; note: string; stage?: string; children: ReactNode }) => (
  <Card name={name} note={note} stage={stage}><B>{children}</B></Card>
);

/* ---------- 07 ---------- */
const Tile = ({ children, narrow }: { children: ReactNode; narrow?: boolean }) => <div className={`${s.tile} ${narrow ? s.stat : ''}`}>{children}</div>;

/* ---------- 09 ---------- */
const Use = ({ ok, note, children }: { ok?: boolean; note: string; children: ReactNode }) => (
  <div className={t.uCell}>
    <div className={`${t.uWell} ${s.well}`}><Tile>{children}</Tile></div>
    <div className={`${t.uRule} ${ok ? t.uDo : t.uDont}`} />
    <p className={t.note2}><b className={ok ? t.okText : t.noText}>{ok ? 'Do.' : 'Don’t.'}</b> {note}</p>
  </div>
);
const Roadmap = () => <ProgressBar label="Roadmap" value={0.22} valueText="22%" />;

/* ---------- 12, 13 ---------- */
const tk = (name: string) => <>{name} <New /></>;
const tokens: TokenGroup[] = [{ rows: [
  ['Track', tk('--progress-bar-track'), '--progress-track', '--slate-200', '#E2E8F0', 'slate-200'],
  ['Fill · default', tk('--progress-bar-fill'), '--progress-fill', '--teal-600', '#0D9488', 'teal-600'],
  ['Fill · success', tk('--progress-bar-fill-success'), '--success-fill-strong', '--green-700', '#047857', 'green-700'],
  ['Fill · neutral, before', tk('--progress-bar-fill-neutral'), '--neutral-fill', '--slate-500', '#64748B', 'slate-500'],
  ['Fill · warning', tk('--progress-bar-fill-warning'), '--warning-fill-strong', '--amber-700', '#B45309', 'amber-700'],
  ['Fill · inverse', tk('--progress-bar-fill-inverse'), '—', '--teal-300', '#5EEAD4', 'teal-300'],
  ['Track · inverse', tk('--progress-bar-track-inverse'), '--opacity-track', 'White at 18%', '18%'],
  ['Target', tk('--progress-bar-target'), '--text-primary', '--slate-900', '#0F172A', 'slate-900'],
  ['Height · radius', tk('--progress-bar-h-sm · -md'), '--radius-pill', '6 · 8 · 999', '6·8'],
  ['Motion', '—', '--dur-slow · --ease-enter', '280ms', '280ms'],
] }];
const properties: PropRow[] = [
  ['value', 'number', '0', 'From 0 to 1.'],
  ['appearance', 'default | success | inverse', 'default', 'Gateway adds neutral and warning.'],
  ['isIndeterminate', 'boolean', 'false', 'The total isn’t known.'],
  ['ariaLabel', 'string', '—', 'The name, when no label is shown.'],
  ['testId', 'string', '—', 'For tests.'],
  ['*size', 'small | medium', 'small', '6 or 8.'],
  ['*label · valueText', 'string · string', '— · required', 'Shown above the bar. “32 / 75”, “22%”.'],
  ['*valuePlacement', 'above | beside | hidden', 'above', 'Use hidden only when the value is already on screen.'],
  ['*helperText', 'string', '—', 'One line below.'],
  ['*target', 'number', '—', 'From 0 to 1. Draws the line.'],
  ['*previousValue', 'number', '—', 'From 0 to 1. Turns on Before and after.'],
];

export function ProgressBarGuidelines() {
  return (
    <div className={t.page}>
      <Hero
        title="Progress bar"
        lead="Shows how much of something is done, or how much has been used, against a known total. The number is always written next to it. The bar only makes it quicker to read."
        meta="From boards 05, 07, 09, 12, 13, 15, 17, 32, 52 and Question Bank · 27 Dec 2026 · Proposed"
      />

      <Section n="01" title="Anatomy" lead="Only the track, the fill and the value are always there.">
        <div className={`${s.anatomy} ${t.dots}`} inert>
          <div className={s.board}>
            <div className={s.specimen}>
              <div className={s.zoom}><ProgressBar label="Placement readiness" value={39 / 75} valueText="39 / 75" target={60 / 75} helperText="Target 60 for product companies" /></div>
            </div>
            <Mark n={4} x={609} y={29} /><Note x={627} y={21}>min = height</Note><Lead x={609} y={40} h={140} /><Dot x={609} y={180} />
            <Mark n={3} x={739} y={29} /><Note x={757} y={21}>6 or 8</Note><Lead x={739} y={40} h={140} /><Dot x={739} y={180} />
            <Mark n={6} x={848} y={29} /><Note x={866} y={21}>2 wide · +4</Note><Lead x={848} y={40} h={134} /><Dot x={848} y={174} />
            <Note x={40} y={119}>14/17 · 500</Note><Mark n={1} x={51} y={150} /><Lead x={62} y={150} w={274} /><Dot x={336} y={150} />
            <Note x={1210} y={119}>13/20</Note><Mark n={2} x={1231} y={150} /><Lead x={977} y={150} w={243} /><Dot x={977} y={150} />
            <Note x={40} y={189}>13/20</Note><Mark n={5} x={51} y={220} /><Lead x={62} y={220} w={274} /><Dot x={336} y={220} />
            <p className={s.caption}>Shown at 1.6×. From Genie coach (15).</p>
          </div>
        </div>
        <ol className={`${t.legend4} ${s.three}`}>
          {parts.map(([name, text], i) => <li key={name}><span className={t.pnumLight}>{i + 1}</span><div><h3>{name}</h3><p>{text}</p></div></li>)}
        </ol>
        <Rules head={['Part', 'Comes from', 'Style']} rows={[
          ['Label', 'A-P21 Typography', 'Label medium, 14/17, 500, slate 900'],
          ['Value · Helper', 'A-P21 Typography', 'Body small, 13/20, 400, slate 600, numbers lined up'],
          ['Track · Fill · Target', 'Foundations', 'progress-track, progress-fill, radius-pill. No base component exists; this is it.'],
        ]} />
      </Section>

      <Section n="02" title="Appearance" lead="The colour says what kind of amount it is. Never pick one for looks.">
        <div className={s.five} inert>
          <Kind name="Default" note="Work in progress. Use this unless another one fits."><ProgressBar label="Week 2 of 9" value={0.22} valueText="22%" /></Kind>
          <Kind name="Success" note="Finished. Comes with a tick, so it’s not colour alone."><ProgressBar appearance="success" label="Selected" value={1} valueText="25 of 25" /></Kind>
          <Kind name="Neutral" note="An amount used or time passed. Not an achievement."><ProgressBar appearance="neutral" label="Attempts used" value={0.5} valueText="1 of 2" /></Kind>
          <Kind name="Warning" note="Not enough yet, and it matters. The value says how much is missing."><ProgressBar appearance="warning" label="Hard" value={14 / 25} valueText="14 / 25 · need 11" /></Kind>
          <Kind name="Inverse" note="On deep purple only." stage={s.deep}><ProgressBar appearance="inverse" label="Readiness" value={32 / 75} valueText="32 / 75" /></Kind>
        </div>
        <Rules head={['Appearance', 'Fill', 'Track', 'Fill against track', 'Fill against the page', 'Replaces']} rows={contrast} />
        <p className={s.after}>A fill needs 3:1 against its track. Our plain success and warning fills don’t reach it, so this bar uses their strong versions. Purple is left for the next step and the current selection, and red isn’t used: being behind isn’t an error.</p>
      </Section>

      <Section n="03" title="Sizes and layouts" lead="Two heights. The bar always fills the width it’s given, 64 at least.">
        <div className={t.cards4} inert>
          <Card name="Small · 6" note="Default. Rows, cards, tables."><B><Roadmap /></B></Card>
          <Card name="Medium · 8" note="When the bar is the main thing in its card."><B><ProgressBar size="medium" label="PRS score" value={32 / 75} valueText="32 / 75" /></B></Card>
          <Card name="Label above" note="The normal layout. 8 between text and bar."><B><ProgressBar label="Your plan" value={1 / 22} valueText="1 of 22 topics" /></B></Card>
          <Card name="Value beside" note="Tables and tight rows. The column or row title is the label."><div className={s.beside}><ProgressBar ariaLabel="Progress" value={0.64} valueText="64%" valuePlacement="beside" /></div></Card>
        </div>
      </Section>

      <Section n="04" title="Values" lead="The bar never says more than the number does.">
        <div className={s.five} inert>
          <Kind name="Nothing yet" note="Empty track, and the value still shows 0."><ProgressBar label="Progress" value={0} valueText="0%" /></Kind>
          <Kind name="Just started" note="The fill is never narrower than the bar is tall, so it can be seen."><ProgressBar label="Progress" value={0.01} valueText="1%" /></Kind>
          <Kind name="Part way" note="Whole numbers only."><ProgressBar label="Progress" value={0.43} valueText="43%" /></Kind>
          <Kind name="Almost there" note="Round down. It says 100% only when it’s all done."><ProgressBar label="Progress" value={0.99} valueText="99%" /></Kind>
          <Kind name="Done" note="Changes to Success with a tick."><ProgressBar label="Progress" value={1} valueText="100%" /></Kind>
        </div>
      </Section>

      <Section n="05" title="With a target, and before and after" lead="Two extras for scores.">
        <div className={t.cards2} inert>
          <Card name="Target" note="A 2px line, 4 above and 4 below the bar. The helper names it, so nobody has to guess.">
            <div className={s.wide}><ProgressBar label="Placement readiness" value={39 / 75} valueText="39 / 75" target={60 / 75} helperText="21 points to your target of 60" /></div>
          </Card>
          <Card name="Before and after" note="Slate is where it was, green is what was added, with a 2px gap between them. If a score goes down, show the plain bar and say so in words.">
            <div className={s.wide}><ProgressBar label="Personal readiness" previousValue={0.2} value={0.24} valueText="20% to 24%" helperText="This check added 4%" /></div>
          </Card>
        </div>
      </Section>

      <Section n="06" title="Waiting and failing" lead="For uploads and checks, where the system is doing the work.">
        <div className={t.cards3} inert>
          <Card name="Total not known" note="A short fill moves across, 1.2s a pass. Switch to a real value as soon as there is one.">
            <div className={s.mid}><ProgressBar isIndeterminate label="Checking your file" valueText="Working…" /></div>
          </Card>
          <Card name="Value still loading" note="Base Skeleton (A-P17), after 300ms. Don’t show 0% while it loads.">
            <div className={s.skeleton} aria-hidden="true"><div><i /><i /></div><i /></div>
          </Card>
          <Card name="Failed" note="The bar goes away. Alert banner (56) takes its place.">
            <div className={s.alert}><AlertBanner appearance="error" layout="inline" title="Upload stopped." actions={<Button size="sm" variant="secondary" label="Try again" />}>Check your connection.</AlertBanner></div>
          </Card>
        </div>
      </Section>

      <Section n="07" title="On our screens" lead="The same bar inside our other components.">
        <div className={t.cards3} inert>
          <Card name="Dashboard · Stat tile" note="Medium. The number above it is the value.">
            <Tile narrow><span className={s.small}>PRS score</span><p className={s.big}><b>32</b> / 75 target</p><ProgressBar size="medium" ariaLabel="PRS score" value={32 / 75} valueText="32 / 75" valuePlacement="hidden" /></Tile>
          </Card>
          <Card name="Plan · Card" note="Small, with label and value.">
            <Tile><b>Roadmap to Node.js Developer</b><ProgressBar label="Week 2 of 9" value={0.22} valueText="22%" /></Tile>
          </Card>
          <Card name="Upload · File drop zone’s row" note="Small. The text line is the value.">
            <Tile>
              <div className={s.file}>
                <span className={s.fileIcon}><Icon name="file" size="md" /></span>
                <div><span>number-series-set-3.xlsx</span><span className={s.small}>Uploading · 64%</span><ProgressBar ariaLabel="Uploading number-series-set-3.xlsx" value={0.64} valueText="Uploading · 64%" valuePlacement="hidden" /></div>
                <span>Cancel</span>
              </div>
            </Tile>
          </Card>
          <Card name="Table · Progress cell" note="Value beside. The column title is the label.">
            <Tile>
              <table className={s.mini}>
                <thead><tr><th>Topic</th><th>Progress</th></tr></thead>
                <tbody>
                  <tr><td>Number Series</td><td><ProgressBar ariaLabel="Number Series progress" value={0.64} valueText="64%" valuePlacement="beside" /></td></tr>
                  <tr><td>Percentages</td><td><ProgressBar ariaLabel="Percentages progress" value={0.28} valueText="28%" valuePlacement="beside" /></td></tr>
                </tbody>
              </table>
            </Tile>
          </Card>
          <Card name="Assessments · attempts" note="Neutral. Using an attempt isn’t progress.">
            <Tile><b>Aptitude Practice 3</b><ProgressBar appearance="neutral" label="Attempts used" value={0.5} valueText="1 of 2" helperText="Best so far 4 of 6" /></Tile>
          </Card>
          <Card name="Assessments · live now" note="Neutral. Time passing isn’t progress either.">
            <Tile><b>Placement readiness test</b><ProgressBar appearance="neutral" label="Time gone" value={0.72} valueText="Closes in 1 h 12 min" helperText="Ends at 4:30 pm" /></Tile>
          </Card>
        </div>
      </Section>

      <Section n="08" title="Progress bar or something else?" lead="Look at what is being counted.">
        <Rules head={['Use', 'When', 'Example']} rows={[
          ['Progress bar', 'One amount against one total', '22% of the roadmap, 32 / 75'],
          ['Segmented progress (A-P14)', '8 or fewer steps, and it matters which ones are done', '3 of today’s 5 tasks'],
          ['Stepper (A-T15)', 'The steps have names and the person moves through them', 'System check, Instructions, Photo'],
          ['Distribution chart (A-T21)', 'Comparing parts or people. Nothing is being completed', 'Questions by subject, Top performers, Easy / Medium / Hard'],
          ['Countdown (A-P20)', 'The exact time left matters', 'Time left in a test'],
          ['Skeleton (A-P17)', 'A page or list is loading', 'Opening the dashboard'],
        ]} />
      </Section>

      <Section n="09" title="Usage guidelines" lead="Three pairs.">
        <div className={t.cards3} inert>
          <Use ok note="Write the number next to the bar."><Roadmap /></Use>
          <Use ok note="Behind plan? Keep the colour, and say it kindly in words."><Roadmap /></Use>
          <Use ok note="Neutral for things that get used up."><ProgressBar appearance="neutral" label="Attempts used" value={0.5} valueText="1 of 2" /></Use>
          <Use note="A bar alone. Nobody can tell 22% from 26%."><ProgressBar ariaLabel="Roadmap" value={0.22} valueText="22%" valuePlacement="hidden" /></Use>
          <Use note="Red for being behind. Red means something is broken."><div className={s.wrongRed}><Roadmap /></div></Use>
          <Use note="Green, as if using attempts were a win."><div className={s.wrongGreen}><ProgressBar label="Attempts used" value={0.5} valueText="1 of 2" /></div></Use>
        </div>
      </Section>

      <Section n="10" title="Behaviour and accessibility" lead="It’s only for reading. No hover, no focus, no tap.">
        <Rules head={['Topic', 'Rule']} rows={[
          ['Filling up', 'Fills once when it appears, and moves when the value changes: 280ms, ease-enter. Slide the fill inside the track with transform, so its round end isn’t stretched.'],
          ['Reduced motion', 'Jumps to the value. While the total isn’t known, the bar stays still and the text says “Working…”.'],
          ['Role', <><Code>progressbar</Code> with <Code>aria-valuenow</Code>, <Code>aria-valuemin</Code> and <Code>aria-valuemax</Code>. Neutral uses <Code>meter</Code>, because nothing is being completed. No <Code>aria-valuenow</Code> while the total isn’t known.</>],
          ['What’s read', <>Set <Code>aria-valuetext</Code> to the words on screen, like “32 of 75, target 60”.</>],
          ['Name', <>Point <Code>aria-labelledby</Code> at the label. If the label isn’t shown, use <Code>aria-label</Code>.</>],
          ['Updates', 'Uploads announce the start, the end and any failure, not every percent.'],
          ['Small spaces', 'The label wraps to 2 lines; the value never wraps. At 200% text size the bar keeps its height.'],
        ]} />
      </Section>

      <Section n="11" title="What we have today" lead="The same bar is drawn many ways across our boards. This is what each becomes.">
        <Rules head={['Where', 'Drawn as', 'Becomes']} rows={[
          ['07 · Dashboard', 'Teal #017E94, 8 and 6', 'Default, medium and small'],
          ['12 · Plan', 'Green #15803D at 9% and 20%', 'Default. Green is only for done'],
          ['13 · PRS details', 'Slate + green, 10 high', 'Before and after, medium'],
          ['15 · Genie coach', '#5B47FF on #E9E7FB, 10 high', 'Default, medium, with Target'],
          ['17, 17d · Assessments', 'Purple 500 on purple 100, 6', 'Attempts: Neutral. Questions answered: Default'],
          ['17c · Live now', '#5B47FF on purple 100, 6', 'Neutral'],
          ['52 · Table cell', 'Purple 500 on violet, 6', 'Default, value beside'],
          ['Question Bank · Drafts, Upload', 'Purple 500 on slate 200, 6 and 8', 'Default. At 100%, Success'],
          ['05 · App shell', 'Green 300 on white 18%, 8', 'Inverse, medium'],
          ['09, 32 · Streak', 'Amber 500 on slate 200, 8 and 6', 'Stays amber for now. See below'],
        ]} />
        <div className={t.cards3}>
          <div className={t.warn}><h3>To confirm · streak</h3><p>The streak bar is amber 500, 1.74:1 on its track. The days are always written beside it, so it can be read. Keep the streak colour, or move it to Default?</p></div>
          <div className={t.warn}><h3>To confirm · sizes</h3><p>The older design system file has 4, 6 and 8. The style guide has 6 and 8, and this spec follows it. The older file should be updated.</p></div>
          <div className={t.warn}><h3>Proposed here</h3><p>Neutral, Target, Before and after, and the move from purple to teal on Assessments and Question Bank.</p></div>
        </div>
      </Section>

      <Section n="12" title="Tokens" lead="Component → semantic → primitive.">
        <Tokens groups={tokens} />
      </Section>

      <Section n="13" title="Properties" lead="Names follow Atlassian’s Progress bar. GATEWAY marks what we add.">
        <Props rows={properties} />
        <p className={t.foot}>Story IDs when built: <Code>gateway-components-progress-bar--guidelines</Code>, <Code>--playground</Code>. Inventory row A-P13.</p>
      </Section>

      <Section n="14" title="Spec for code" lead="Machine-readable version of this page. Engineers and code assistants read this first: where the source is, copy-paste code, and every prop.">
        <ProgressBarSpec />
      </Section>
    </div>
  );
}
