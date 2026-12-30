import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { Badge } from '../../../components/Badge';
import { Button } from '../../../components/Button';
import { Icon } from '../../../components/Icon';
import { SourceLinks } from '../../../components/shared/docs/SourceLinks';
import { base, c, Card, DoDont, Section, Table } from '../../../components/shared/docs/specKit';
import { LiveClockContext, LiveStudentCard } from '../LiveStudentCard';
import { achintya, blank, harveer, inderjeet, kabir, krishna, neha, nisha, pratik, rohit } from './samples';
import s from './LiveStudentCardGuidelines.module.css';

/* The Proctor student card page, written from the PDF: same sections, numbers, wording and order. */

/** The moment every sample timer is frozen at. */
const NOW = 1_000_000;
const SAMPLE_WIDTH = 700;

/** Draws its content at a fixed width, then scales it down to fit. */
function Scaled({ width = SAMPLE_WIDTH, className, children }: { width?: number; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(1);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const fit = () => setZoom(Math.min(1, el.clientWidth / width));
    fit();
    const watch = new ResizeObserver(fit);
    watch.observe(el);
    return () => watch.disconnect();
  }, [width]);
  return (
    <div ref={ref} className={s.fit}>
      <div className={className} style={{ width, zoom }}>{children}</div>
    </div>
  );
}

const Sample = (props: React.ComponentProps<typeof LiveStudentCard>) => (
  <Scaled>
    <LiveStudentCard {...props} />
  </Scaled>
);

/** Two tables side by side. */
const Pair = ({ children }: { children: ReactNode }) => <div className={s.pair}>{children}</div>;

const Note = ({ title, children }: { title: string; children: ReactNode }) => (
  <p className={s.note}>
    <b>{title}</b> {children}
  </p>
);

const LEGEND: [string, string][] = [
  ['Container.', 'One student, one row. The border turns red only when risk is above 90.'],
  ['Name and ID.', 'Name in bold, ID beside it. A long name ends in “…”, with the full name on hover.'],
  ['Risk badge.', 'Icon, word and score: ▲ high, ◆ medium. No badge below 40.'],
  ['Reason badge.', 'What raised the risk, with a count: “Looking away ×9”.'],
  ['Camera tag.', 'The same reason, on the camera that saw it. Bottom left.'],
  ['Camera outline.', '2px in the risk colour, on that camera only.'],
  ['Cameras.', 'Webcam, Third eye, Screen. Always in this order, equal width.'],
  ['Actions.', 'Message, Talk, Open detail. Always the same three, same place.'],
];

/* Callouts in the figure's pixel space: number, dot position, line. */
const CALLOUTS: [number, number, number, [number, number, number, number]][] = [
  [1, 30, 185, [40, 185, 45, 1]],
  [2, 190, 20, [190, 30, 1, 58]],
  [3, 488, 20, [488, 30, 1, 54]],
  [4, 642, 20, [642, 30, 1, 54]],
  [5, 190, 362, [190, 274, 1, 78]],
  [6, 345, 362, [345, 278, 1, 74]],
  [7, 548, 362, [548, 278, 1, 74]],
  [8, 1188, 150, [1122, 150, 56, 1]],
];

function Anatomy() {
  return (
    <div className={s.anatomy}>
      <div className={s.plate}>
        <Scaled width={1220} className={s.figure}>
          <div className={s.figCard}>
            <div className={s.figZoom}>
              <LiveStudentCard {...achintya} />
            </div>
          </div>
          {CALLOUTS.map(([n, x, y, [lx, ly, w, h]]) => (
            <span key={n} aria-hidden="true">
              <span className={c.rule} style={{ left: lx, top: ly, width: w, height: h }} />
              <span className={`${c.numDark} ${s.dot}`} style={{ left: x, top: y }}>{n}</span>
            </span>
          ))}
        </Scaled>
      </div>
      <ol className={s.legend}>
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

const triangle = <svg viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><path d="M6 1.5 11.2 10.5H.8z" /></svg>;
const diamond = <svg viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><path d="M6 .8 11.2 6 6 11.2.8 6z" /></svg>;

const alertRows = (rows: [string, string, 'danger' | 'warning'][]) =>
  rows.map(([reason, camera, tone]) => [
    <Badge key="r" tone={tone} maxLength={Infinity}>{reason}</Badge>,
    camera,
    <Badge key="t" tone={tone} emphasis="solid" size="sm" icon={tone === 'danger' ? triangle : diamond} maxLength={Infinity}>{reason}</Badge>,
  ]);

type DemoProps = { label: string; icon: 'message-square' | 'phone' | 'external-link'; primary?: boolean; talking?: boolean };
const Demo = ({ label, icon, primary, talking }: DemoProps) => (
  <Button variant={primary ? 'primary' : 'secondary'} size="sm" className={`${s.demo} ${talking ? s.demoTalking : ''}`} label={label} icon={<Icon name={icon} size="sm" />} />
);

/** A marked camera drawn by hand, for the “Don’t” that the component itself cannot produce. */
const marked = (
  <div className={s.fakeFeed}>
    {blank.webcam as ReactNode}
    <span className={s.fakeTag}><Badge tone="danger" emphasis="solid" size="sm" icon={triangle}>Phone detected</Badge></span>
  </div>
);

const TOKENS: [string, [string, [string, string][]][]][] = [
  ['card', [
    ['Card', [['bg', '→ color.surface.default'], ['border', '→ color.border.default'], ['border-critical', '→ color.risk.high.solid'], ['radius', '→ radius.card'], ['padding', '→ space.8'], ['gap', '→ space.6'], ['camera-ratio', '16 / 9'], ['camera-min-width', '160px']]],
    ['Hand raised', [['hand-border', '→ color.action.default'], ['hand-ring', '→ color.action.tint'], ['hand-ring-width', '4px']]],
  ]],
  ['cameras', [
    ['Cameras', [['camera-bg', '→ color.surface.inverse'], ['camera-border', '→ color.border.control'], ['camera-radius', '→ radius.chip'], ['camera-ring-width', '2px'], ['camera-ring-high', '→ color.risk.high.solid'], ['camera-ring-medium', '→ color.risk.watch.solid'], ['camera-ring-seen', '→ color.border.strong'], ['camera-label-bg', '→ color.surface.inverse'], ['camera-label-text', '→ color.text.on-action'], ['camera-inset', '→ space.4']]],
  ]],
  ['header', [
    ['Header', [['header-gap', '→ space.8'], ['name-size', '→ type.heading.h4.size'], ['name-color', '→ color.text.heading'], ['id-size', '→ type.caption.size'], ['id-color', '→ color.text.muted']]],
    ['Actions', [['actions-width', '128px'], ['actions-gap', '→ space.6'], ['talking-bg', '→ feedback.success.solid'], ['talking-text', '→ color.text.on-action']]],
  ]],
];

const CODE = `import { LiveStudentCard } from '@/domain';

<LiveStudentCard
  name="Achintya Mishra"
  studentId="ACHINTYA2026"
  risk={96}              // sets level, icon and border
  alert={{ reason: "Looking away", count: 9, camera: "webcam" }}
  feeds={{ webcam, thirdEye, screen }}
  onMessage={openMessage}
  onTalk={startTalk}
  onOpenDetail={openDetail}
/>

<LiveStudentCard {...kabir} handRaisedAt={time} />  // blue border
<LiveStudentCard {...achintya} seen watching />     // grey badges`;

const prop = (name: string, type: string) => (
  <span className={s.prop}>
    <code>{name}</code>
    <span>{type}</span>
  </span>
);

export function LiveStudentCardGuidelines() {
  return (
    <LiveClockContext.Provider value={NOW}>
      <div className={base.page}>
        <header>
          <p className={base.eyebrow}>Components</p>
          <h1 className={base.title}>Live student card</h1>
          <p className={base.lead}>One student on the live wall: who they are, how risky things look, all three cameras, and the three things a proctor can do.</p>
        </header>

        <Section n="01" title="Anatomy" intro="The card at 150%.">
          <Anatomy />
          <Pair>
            <Table head={['Property', 'Value']} rows={[
              ['Card size', 'Fluid width. Height follows the cameras: 148px at 700 wide.'],
              ['Padding', '8px, plus the 1px border'],
              ['Radius', '12px card · 4px cameras, badges and tags · 6px buttons'],
              ['Header row', '24px high · 8px between items · 6px above the cameras'],
              ['Name', '16px bold'],
              ['ID', '12px regular, muted'],
            ]} />
            <Table head={['Property', 'Value']} rows={[
              ['Risk and reason', 'Badge M, subtle · 24px · 12px bold'],
              ['Cameras', 'Three equal widths · always 16:9 · at least 160 × 90 · 6px apart'],
              ['Camera name', 'Top left, 4px in · 11px bold, white on dark'],
              ['Camera tag', 'Bottom left, 4px in · Badge S, solid · 20px · 11px bold'],
              ['Actions column', '128px wide · three 28px buttons, 6px apart'],
              ['Button', 'Secondary, small · 14px icon, 14px bold label'],
            ]} />
          </Pair>
        </Section>

        <Section n="02" title="Risk levels" intro="Four looks, set by the risk score. Samples on this page are the 700px card, scaled down to fit. Every level has an icon or a word, never colour alone.">
          <div className={c.usage}>
            <Card title="High, above 90" text="▲ Red badge, red camera outline and tag. Above 90, the card border turns red too."><Sample {...achintya} /></Card>
            <Card title="High, 70 to 90" text="Same red badge and camera. The card border stays grey, so only the worst cases stand out."><Sample {...rohit(88)} /></Card>
            <Card title="Medium, 40 to 69" text="◆ Amber badge, amber camera outline and tag. Grey card border."><Sample {...inderjeet} /></Card>
            <Card title="Low, below 40" text="No badge, no tag. The card stays quiet when there is nothing to check."><Sample {...nisha} /></Card>
          </div>
          <Pair>
            <Note title="Why red borders are rare.">If every high-risk card had one, half the wall would be red. Keeping it for scores above 90 shows the proctor where to look first.</Note>
            <Note title="Why only one camera is marked.">There are 30 cameras on the wall. The outline and tag point to the one that saw the problem.</Note>
          </Pair>
        </Section>

        <Section n="03" title="States" intro="What changes as the proctor works through the wall.">
          <div className={c.usage}>
            <Card title="Seen" text="After Message, Talk or Open detail. Badges and the camera tag go grey, and “Seen just now” appears."><Sample {...achintya} seen /></Card>
            <Card title="Watching" text="On the watchlist: blue “Watching” badge, pinned near the top for this exam only."><Sample {...krishna} seen watching /></Card>
            <Card title="Hand raised" text="The student is asking for help. Blue, not red: it is a request, not a risk. Talk becomes primary."><Sample {...kabir} handRaisedAt={NOW - 24_000} /></Card>
            <Card title="Talking" text="A call is running. The Talk button turns green and shows the time."><Sample {...achintya} seen talkingSince={NOW - 13_000} /></Card>
            <Card title="Check next" text="When 6 or more high-risk students are unseen, only the top 2 get this badge."><Sample {...rohit(93)} attention="next" /></Card>
            <Card title="Quiet" text="The rest of the wall in that same moment. The reason badge goes grey; the risk score stays red."><Sample {...neha(89)} attention="quiet" /></Card>
          </div>
        </Section>

        <Section n="04" title="Card height and camera size" intro="The proctor must be able to see all three cameras clearly. So the cameras set the card height, and the height never sets the cameras.">
          <div className={c.usage}>
            <DoDont ok text="Keep all three at 16:9. When the card gets wider, it also gets taller."><Sample {...achintya} /></DoDont>
            <DoDont ok={false} text="Fix a short height. The cameras turn into thin strips and the face is cut off."><div className={`${s.full} ${s.squash}`}><Sample {...achintya} /></div></DoDont>
          </div>
          <Table head={['Screen', 'Wall', 'Card width', 'Each camera', 'Card height', 'Note']} rows={[
            ['1920px', '2 columns', '940px', '259 × 146', '194px', 'Bigger cameras, not longer strips'],
            ['1440px', '2 columns', '700px', '179 × 100', '148px', 'Main size'],
            ['1366px', '2 columns', '663px', '166 × 94', '144px', 'Close to the smallest camera allowed'],
            ['1280px', '1 column', '1248px', '361 × 203', '251px', 'Two columns would drop cameras below 160 × 90'],
          ]} />
          <Pair>
            <Note title="Smallest camera: 160 × 90.">Below that, a face or a phone is too small to judge. When two columns can’t give that (under 1328px), the wall goes to one column.</Note>
            <Note title="What stays fixed.">The header row (24px), the actions column (128px) and the gaps. Only the cameras grow or shrink, all three together. The card is never under 144px high, because the buttons need the room.</Note>
          </Pair>
        </Section>

        <Section n="05" title="Layout and order" intro="Two columns, highest priority first. 8px between cards, 12px above and below, 16px at the sides. If the screen is short, the wall scrolls. The cards never shrink to fit.">
          <div className={s.wallPlate}>
            <Scaled width={1440} className={s.wall}>
              <LiveStudentCard {...kabir} handRaisedAt={NOW - 24_000} />
              <LiveStudentCard {...achintya} />
              <LiveStudentCard {...rohit(88)} />
              <LiveStudentCard {...pratik} />
            </Scaled>
          </div>
          <Table head={['Order', 'Who', 'Why']} rows={[
            ['1', 'Raised hands, oldest first', 'Someone is waiting for an answer'],
            ['2', 'Watched students', 'The proctor chose to keep them close'],
            ['3', 'Everyone else, highest risk first', 'The Sort button switches to lowest first'],
          ]} />
        </Section>

        <Section n="06" title="Alerts and cameras" intro="Which camera gets the outline and tag, as drawn on the wall.">
          <Pair>
            <Table head={['Reason', 'Camera marked', 'Tag on the camera']} rows={alertRows([['Looking away ×9', 'Webcam', 'danger'], ['Second person', 'Webcam', 'danger'], ['ID mismatch', 'Webcam', 'danger'], ['Phone detected', 'Third eye', 'danger']])} />
            <Table head={['Reason', 'Camera marked', 'Tag on the camera']} rows={alertRows([['Tab switch ×5', 'Screen', 'danger'], ['Voice detected', 'Webcam', 'warning'], ['Side cam weak signal', 'Third eye', 'warning']])} />
          </Pair>
          <p className={s.after}>Colour follows the student’s risk level, not the type of alert. Counts start at ×2.</p>
        </Section>

        <Section n="07" title="Actions" intro="Three buttons, the same on every card, so the proctor’s hand learns where they are.">
          <div className={c.cards3}>
            <Card white title="Message" text="Opens the message drawer with pre-written lines."><Demo label="Message" icon="message-square" /></Card>
            <Card white title="Talk" text="Starts at once. No ringing, no accept. The call card opens bottom right.">
              <div className={s.row}>
                <Demo label="Talk" icon="phone" />
                <Demo label="Talk" icon="phone" primary />
                <Demo label="Talking 0:13" icon="phone" talking />
              </div>
            </Card>
            <Card white title="Open detail" text="Opens the side panel: activity log, alerts and messages."><Demo label="Open detail" icon="external-link" /></Card>
          </div>
          <Pair>
            <Table head={['State', 'What it looks like']} rows={[
              ['Default', 'White, grey border'],
              ['Hover', 'Muted grey fill. Hover pointers only.'],
              ['Pressed', 'Scales to 0.96 over 120ms. Off with reduced motion.'],
            ]} />
            <Table head={['State', 'What it looks like']} rows={[
              ['Focus', '2px blue outline, 2px offset'],
              ['Primary', 'Talk only, and only while the student’s hand is raised'],
              ['Talking', 'Green fill with a running timer'],
            ]} />
          </Pair>
        </Section>

        <Section n="08" title="Screens to align" intro="Where the wall and the library say different things today.">
          <Table head={['Part', 'On the wall today', 'Library or this spec']} rows={[
            ['Red border above 90', '2px on boards V2 · 01 to 07', '1px, with a 2px outline on the flagged camera, as in the latest card'],
            ['Card height', 'Fixed at 144px, so cameras lose their shape as the screen changes', 'Follows the cameras at 16:9. About 5px taller at 1440.'],
            ['Camera outline', 'Not on boards V2 · 01 to 07', '2px in the risk colour'],
            ['Name', '15px', '16px bold, as in the latest card'],
            ['Risk and reason badges', '22px high', 'Badge M, 24px'],
            ['Camera tag', 'Latest card cuts it to “Looking away …” with room to spare', 'Uses the full camera width, so the count stays visible'],
            ['Risk text', '“RISK 96” in capitals, subtle red', <>Badge page asks for “Risk 96” in solid red. <b className={base.strong}>To decide.</b></>],
            ['Button label', '14px', <>Small button uses 12px. <b className={base.strong}>To decide.</b></>],
            ['Talk while running', 'Green “Talking 0:13”', <>Button page asks for blue with a ring and the timer. <b className={base.strong}>To decide.</b></>],
          ]} />
        </Section>

        <Section n="09" title="Usage guidelines" intro="Two rules that keep the wall easy to scan. Camera size has its own rule in section 04.">
          <div className={c.usage}>
            <DoDont ok text="Mark only the camera that saw the problem."><Sample {...harveer} /></DoDont>
            <DoDont ok={false} text="Outline all three. The proctor has to search again.">
              <div className={`${s.full} ${s.markAll}`}><Sample {...harveer} feeds={{ webcam: marked, thirdEye: blank.thirdEye, screen: marked }} /></div>
            </DoDont>
            <DoDont ok text="Keep the count in the tag."><Sample {...neha(79)} /></DoDont>
            <DoDont ok={false} text="Cut the count. ×2 and ×9 are different problems.">
              <div className={`${s.full} ${s.cutCount}`}><Sample {...neha(79)} /></div>
            </DoDont>
          </div>
        </Section>

        <Section n="10" title="Behaviour and accessibility" intro="How the card moves, updates and reads aloud.">
          <Pair>
            <Table head={['Topic', 'Rule']} rows={[
              ['Click', 'The card itself is not clickable. Only the three buttons are.'],
              ['Reordering', 'A card moves up when its risk passes another’s. Raised hands and watched students stay pinned.'],
              ['Becoming Seen', 'Message, Talk or Open detail marks the student as seen.'],
              ['Hand lowered', 'Talk or Message lowers the hand. The card goes back to its risk position.'],
              ['Many alerts', '6 or more unseen high-risk students starts calm mode: two “Check next” badges, the rest quiet. As each is handled, the next moves up.'],
              ['Long text', 'Names and reasons end in “…”, with the full text on hover and for screen readers.'],
              ['Card name', <><code>section</code> named with the student and score: “Achintya Mishra, risk 96”.</>],
            ]} />
            <Table head={['Topic', 'Rule']} rows={[
              ['Button names', 'Include the student: “Talk to Achintya Mishra”. Thirty buttons called “Talk” or “Message” help no one.'],
              ['Raised hand', 'Announced once, politely: “Kabir Sen raised a hand”. No sound unless the proctor turned it on.'],
              ['Colour', 'Never alone. ▲ and ◆ plus words carry the level.'],
              ['Contrast', 'Text on red badges 7.18 to 1, amber 6.62, red tag 4.83, amber tag 8.95, grey 5.21. White on the green Talking button is 3.8 to 1, below the 4.5 needed.'],
              ['Reduced motion', 'The hand icon stops waving and buttons stop scaling. Nothing else changes.'],
              ['Not drawn yet', 'Camera loading, camera reconnecting, student offline, and the one-column wall.'],
            ]} />
          </Pair>
        </Section>

        <Section n="11" title="Tokens" intro="Proposed component tokens. Each one points to a Campus token that already exists, or to a fixed size.">
          <div className={s.tokens}>
            {TOKENS.map(([key, groups]) => (
              <div key={key}>
                {groups.map(([title, rows]) => (
                  <div key={title}>
                    <h3 className={s.tokenTitle}>{title}</h3>
                    {rows.map(([name, value]) => (
                      <p key={name} className={s.token}><code>--cmp-live-card-{name}</code> <span>{value}</span></p>
                    ))}
                  </div>
                ))}
              </div>
            ))}
          </div>
          <p className={s.after}>Reused as they are: <code>--cmp-badge-*</code> for every badge and camera tag, <code>--cmp-button-sm-*</code> for the three buttons.</p>
        </Section>

        <Section n="12" title="Spec for code" intro="Not in the library yet. This is the proposed API, built from the existing Badge and Button.">
          <SourceLinks items={[
            { label: 'Badge source', path: 'campus/components/Badge' },
            { label: 'Button source', path: 'campus/components/Button' },
            { label: 'Component tokens', path: 'campus/tokens/component/component.json' },
          ]} />
          <Pair>
            <pre className={s.pre}><code>{CODE}</code></pre>
            <div className={s.rules}>
              <div className={s.ruleBox}>
                <h3>Must</h3>
                <ul>
                  <li>Work out the level from the score, inside the card.</li>
                  <li>Keep every camera at 16:9 and let the card grow.</li>
                  <li>Mark one camera only.</li>
                  <li>Keep the three actions in the same order.</li>
                  <li>Put the student’s name in every button’s label.</li>
                </ul>
              </div>
              <div className={s.ruleBox}>
                <h3>Must not</h3>
                <ul>
                  <li>Make the whole card clickable.</li>
                  <li>Show a badge for low risk.</li>
                  <li>Use red for a raised hand.</li>
                  <li>Use a red border at 90 or below.</li>
                  <li>Fix the card height, or squash a camera to fit more rows.</li>
                  <li>Hide the count to save space.</li>
                </ul>
              </div>
            </div>
          </Pair>
          <Pair>
            <Table head={['Prop', 'Notes']} rows={[
              [prop('name, studentId', 'string'), 'Shown in the header. The name also labels the card and its buttons.'],
              [prop('risk', 'number, 0 to 100'), 'High from 70, medium 40 to 69, low below 40. Red border above 90.'],
              [prop('alert', '{ reason, count, camera }'), 'Camera is webcam, thirdEye or screen. Leave out when there is no alert.'],
              [prop('feeds', '{ webcam, thirdEye, screen }'), 'The three video streams.'],
              [prop('seen', 'boolean'), 'Greys the badges and the camera tag.'],
            ]} />
            <Table head={['Prop', 'Notes']} rows={[
              [prop('watching', 'boolean'), 'Blue Watching badge.'],
              [prop('handRaisedAt', 'time or null'), 'Starts the timer and makes Talk primary.'],
              [prop('talkingSince', 'time or null'), 'Turns Talk green with a running time.'],
              [prop('attention', 'normal | next | quiet'), 'Set by the wall in calm mode. Default normal.'],
              [prop('onMessage, onTalk, onOpenDetail', 'function'), 'Each one also marks the student as seen.'],
            ]} />
          </Pair>
          <h3 className={s.openTitle}>Open questions</h3>
          <ul className={s.open}>
            <li>Does the red border stay after the student is seen? Drawn as staying.</li>
            <li>Is 6 unseen high-risk students the right point for calm mode?</li>
            <li>Does a raised hand time out if nobody answers?</li>
          </ul>
        </Section>
      </div>
    </LiveClockContext.Provider>
  );
}
