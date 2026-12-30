import { useState, type ReactNode } from 'react';
import { Badge } from '../../../components/Badge';
import { SourceLinks } from '../../../components/shared/docs/SourceLinks';
import { base, c, Card, DoDont, Section, Table } from '../../../components/shared/docs/specKit';
import p from '../../LiveStudentCard/docs/LiveStudentCardGuidelines.module.css';
import { FeedTile, type FeedTileAlert, type FeedTileCamera } from '../FeedTile';
import { screenFeed, thirdEyeFeed, webcamFeed } from './samples';
import s from './FeedTileGuidelines.module.css';

/* The Video feed tile page, written from the PDF: same sections, numbers, wording and order. */

const STREAM = { webcam: webcamFeed, thirdEye: thirdEyeFeed, screen: screenFeed };
const away: FeedTileAlert = { reason: 'Looking away', count: 9, level: 'high' };
const weak: FeedTileAlert = { reason: 'Side cam weak signal', level: 'medium' };
const open = () => {};

type TileProps = Omit<React.ComponentProps<typeof FeedTile>, 'stream' | 'camera'> & { camera?: FeedTileCamera };
const Tile = ({ camera = 'webcam', ...rest }: TileProps) => <FeedTile camera={camera} stream={STREAM[camera]} size="md" {...rest} />;

const Wide = ({ children }: { children: ReactNode }) => <div className={`${s.wide} ${s.corners}`}>{children}</div>;
const Use = ({ children }: { children: ReactNode }) => <div className={`${s.use} ${s.corners}`}>{children}</div>;
const Pair = ({ children }: { children: ReactNode }) => <div className={p.pair}>{children}</div>;

const LEGEND: [string, string][] = [
  ['Frame.', 'Dark background, thin border, rounded corners. It holds the shape before the video arrives.'],
  ['Camera label.', 'Always says which camera. “LIVE ·” is added in Spotlight and full view.'],
  ['Alert tag.', 'What this camera saw, with a count. Only on the camera that saw it.'],
  ['Expand icon.', 'Shows the tile opens in full view. Not used on wall cards.'],
  ['Video.', 'Fills the frame. Never stretched.'],
];

/* Callouts around the 559 by 313 tile: number, dot position, line. */
const CALLOUTS: [number, number, number, [number, number, number]][] = [
  [1, -57, 157, [-47, 157, 47]],
  [2, -57, 25, [-47, 25, 59]],
  [3, -57, 287, [-47, 287, 59]],
  [4, 614, 25, [546, 25, 58]],
  [5, 614, 157, [400, 157, 204]],
];

function Anatomy() {
  return (
    <div className={p.anatomy}>
      <div className={p.plate}>
        <div className={s.figure}>
          <Tile size="full" alert={away} onOpen={open} />
          {CALLOUTS.map(([n, x, y, [lx, ly, w]]) => (
            <span key={n} aria-hidden="true">
              <span className={c.rule} style={{ left: lx, top: ly, width: w, height: 1 }} />
              {/* The name sits on the outer side of its number, clear of the line. */}
              <span className={`${c.figLabel} ${x < 0 ? s.before : s.after}`} style={{ left: x, top: y }}>
                <span className={c.numDark}>{n}</span>
                {LEGEND[n - 1]?.[0].replace('.', '')}
              </span>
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

/** Spotlight at one screen size, drawn to the sizes in the figure. */
function Spotlight({ label, main, side }: { label: string; main: [number, number]; side: [number, number] }) {
  return (
    <figure>
      <div className={s.spot}>
        <div style={{ width: main[0], height: main[1] }}><Tile alert={away} /></div>
        <div className={s.spotSide}>
          <div style={{ width: side[0], height: side[1] }}><Tile camera="thirdEye" /></div>
          <div style={{ width: side[0], height: side[1] }}><Tile camera="screen" /></div>
        </div>
      </div>
      <figcaption>{label}</figcaption>
    </figure>
  );
}

/** Full view: one camera big, the three at the side; a click swaps it in. */
function FullView() {
  const [big, setBig] = useState<FeedTileCamera>('webcam');
  return (
    <div className={`${s.context} ${s.fullContext}`}>
      <div><Tile camera={big} size="full" alert={big === 'webcam' ? away : undefined} /></div>
      <div>
        {(['webcam', 'thirdEye', 'screen'] as const).map((camera) => (
          <div key={camera}>
            <Tile camera={camera} alert={camera === 'webcam' ? away : undefined} current={big === camera} onOpen={() => setBig(camera)} />
          </div>
        ))}
      </div>
    </div>
  );
}

const TOKENS: [string, [string, [string, string][]][]][] = [
  ['frame', [
    ['Frame', [['bg', '→ color.surface.inverse'], ['border', '→ color.border.control'], ['border-active', '→ color.action.default'], ['ratio', '16 / 9']]],
    ['Corners', [['radius-sm', '→ radius.chip'], ['radius-md', '→ radius.tile'], ['radius-lg', '→ radius.card']]],
  ]],
  ['label', [
    ['Label and expand icon', [['label-bg', '→ color.surface.inverse'], ['label-text', '→ color.text.on-action'], ['label-size', '→ type.overline.size'], ['label-size-lg', '→ type.body.md.size'], ['inset', '→ space.4'], ['inset-lg', '→ space.12'], ['expand-size', '→ size.control.sm']]],
  ]],
  ['empty', [
    ['No video', [['empty-bg', '→ color.surface.muted'], ['empty-border', '→ color.border.strong'], ['empty-text', '→ color.status.offline.text']]],
    ['Risk outline', [['ring-width', '2px'], ['ring-high', '→ color.risk.high.solid'], ['ring-medium', '→ color.risk.watch.solid']]],
  ]],
];

const CODE = `import { FeedTile } from '@/domain';

<FeedTile
  camera="webcam"                  // webcam | thirdEye | screen
  stream={stream}
  size="lg"                        // sm | md | lg | full
  alert={{ reason: "Looking away", count: 9, level: "high" }}
  onOpen={openFullView}            // makes it a button
/>

<FeedTile camera="thirdEye" status="noSignal" />
<FeedTile camera="screen" size="md" current onOpen={swap} />`;

const prop = (name: string, type: string) => (
  <span className={p.prop}>
    <code>{name}</code>
    <span>{type}</span>
  </span>
);

export function FeedTileGuidelines() {
  return (
    <div className={base.page}>
      <header>
        <p className={base.eyebrow}>Components</p>
        <h1 className={base.title}>Live video feed tile</h1>
        <p className={base.lead}>One camera from one student: their face, their desk or their screen. It says which camera it is, and what that camera saw.</p>
      </header>

      <Section n="01" title="Anatomy" intro="The Webcam tile with every part.">
        <Anatomy />
        <Pair>
          <Table head={['Property', 'Value']} rows={[
            ['Background', 'Dark grey, also shown while the video loads'],
            ['Border', '1px · 2px in the risk colour on a flagged wall card'],
            ['Label', 'Top left · 11px bold, white on dark · 20px high'],
          ]} />
          <Table head={['Property', 'Value']} rows={[
            ['Alert tag', 'Bottom left · Badge S, solid · icon, reason, count'],
            ['Space from the edge', '4px · 12px in full view'],
            ['Expand icon', 'Top right · 28px box, 14px icon'],
          ]} />
        </Pair>
      </Section>

      <Section n="02" title="Three cameras" intro="Every student has the same three, always in this order.">
        <div className={c.cards3}>
          <Card title="Webcam" text="The student’s face, from the laptop. Alerts: looking away, second person, ID mismatch, voice."><div className={`${s.shot} ${s.corners}`}><Tile /></div></Card>
          <Card title="Third eye" text="Desk and hands, from a phone placed at the side. Alerts: phone detected, weak signal."><div className={`${s.shot} ${s.corners}`}><Tile camera="thirdEye" /></div></Card>
          <Card title="Screen" text="What is on the student’s screen. Alert: tab switch."><div className={`${s.shot} ${s.corners}`}><Tile camera="screen" /></div></Card>
        </div>
      </Section>

      <Section n="03" title="States" intro="What the proctor can see on one tile.">
        <div className={s.four}>
          <Card title="Live" text="Video is playing. Nothing to check."><Wide><Tile /></Wide></Card>
          <Card title="High alert" text="Red tag with ▲."><Wide><Tile alert={away} /></Wide></Card>
          <Card title="Medium alert" text="Amber tag with ◆."><Wide><Tile camera="thirdEye" alert={weak} /></Wide></Card>
          <Card title="Seen" text="The proctor has checked it. Grey tag, no icon."><Wide><Tile alert={away} seen /></Wide></Card>
          <Card title="No signal" text="The camera dropped. Light tile, plain words."><Wide><Tile camera="thirdEye" status="noSignal" /></Wide></Card>
          <Card title="Not joined yet" text="The student has not started."><Wide><Tile status="notJoined" /></Wide></Card>
          <Card title="Ended" text="The student has submitted."><Wide><Tile status="ended" /></Wide></Card>
          <Card title="Hover and viewing" text="Blue border. “Viewing” marks the camera shown big."><Wide><Tile current onOpen={open} /></Wide></Card>
        </div>
      </Section>

      <Section n="04" title="Sizes" intro="One tile, six places. The label and tag stay readable at every size.">
        <Table head={['Where', 'Size at 1440', 'Shape', 'Label', 'Corners', 'Opens full view']} rows={[
          ['Wall card', '179 × 100', '16:9, always', 'Webcam', '4px', 'No'],
          ['Student drawer', '136 × 95', 'Set by the drawer', 'Webcam', '4px', 'No'],
          ['Spotlight, main', '674 × 624', 'Fills the space', 'LIVE · Webcam', '8px', 'Yes'],
          ['Spotlight, side', '336 × 307', 'Fills the space', 'LIVE · Third eye', '8px', 'Yes'],
          ['Full view, main', '1000 × 714', 'Fills the space', 'LIVE · Webcam, 14px', '12px', 'Already open'],
          ['Full view, side', '248 × 140', '16:9', 'LIVE · Screen', '8px', 'Swaps the main camera'],
        ]} />
      </Section>

      <Section n="05" title="Desktop widths" intro="Spotlight at three screen sizes, drawn at one scale. The tiles grow; the label and tag stay the same size.">
        <div className={s.widths}>
          <Spotlight label="1280px screen" main={[209, 163]} side={[104, 79]} />
          <Spotlight label="1440px screen" main={[249, 231]} side={[123, 113]} />
          <Spotlight label="1920px screen" main={[368, 297]} side={[183, 146]} />
        </div>
        <Table head={['Screen', 'Spotlight, main', 'Spotlight, side', 'Full view, main', 'Wall card']} rows={[
          ['1280 × 720', '569 × 446', '285 × 219', '856 × 552', '361 × 203, one column'],
          ['1366 × 768', '627 × 494', '313 × 243', '933 × 595', '166 × 94'],
          ['1440 × 900', '676 × 626', '338 × 309', '1000 × 714', '179 × 100'],
          ['1920 × 1080', '996 × 806', '498 × 399', '1432 × 876', '259 × 146'],
        ]} />
        <Pair>
          <Table head={['Topic', 'Rule']} rows={[
            ['Widths', 'Main camera takes two thirds, side cameras one third. The student list stays 340px.'],
            ['Heights', 'Tiles share the height left on screen. A side tile is never under 160px high.'],
            ['Short window', 'Below about 600px high, the page scrolls. The tiles do not shrink more.'],
          ]} />
          <Table head={['Topic', 'Rule']} rows={[
            ['Text', 'Label and tag keep their size at every width.'],
            ['Full view', '90% of the window. The side list stays 248px and scrolls if the window is short.'],
            ['Under 1280px', 'Not designed yet.'],
          ]} />
        </Pair>
      </Section>

      <Section n="06" title="Shape and crop" intro="Large tiles are not 16:9, so the video needs a rule for the space around it.">
        <div className={c.usage}>
          <DoDont ok text="Fill the tile with people, and keep the face in the middle. Show the whole screen, with dark space above and below.">
            <div className={s.crop}>
              <div><Tile /></div>
              <div><Tile camera="screen" /></div>
            </div>
          </DoDont>
          <DoDont ok={false} text="Stretch a face to fit, or cut the sides off the screen. Cheating can be in the part you cut.">
            <div className={s.crop}>
              <div className={s.stretched}><Tile /></div>
              <div className={s.cropped}><Tile camera="screen" /></div>
            </div>
          </DoDont>
        </div>
        <Table head={['Camera', 'How it fits', 'Why']} rows={[
          ['Webcam, Third eye', 'Fill and crop, centred', 'The person matters, not the edges of the room'],
          ['Screen', 'Show all of it, never crop', 'An open tab or chat may sit at the edge'],
        ]} />
      </Section>

      <Section n="07" title="In context" intro="The same tile in Spotlight and in full view, drawn smaller than real size.">
        <div className={c.usage}>
          <Card title="Spotlight" text="Webcam is large; Third eye and Screen stack beside it. Click any tile to open it in full view.">
            <div className={s.context}>
              <div><Tile size="lg" alert={away} onOpen={open} /></div>
              <div>
                <div><Tile size="lg" camera="thirdEye" onOpen={open} /></div>
                <div><Tile size="lg" camera="screen" onOpen={open} /></div>
              </div>
            </div>
          </Card>
          <Card title="Full view" text="One camera big, all three at the side. Click a small one to swap it in."><FullView /></Card>
        </div>
      </Section>

      <Section n="08" title="Screens to align" intro="Where today’s screens differ.">
        <Table head={['Part', 'Today', 'Change to']} rows={[
          ['Alert tag', 'Cut to “Looking away …” in Spotlight, with the tile almost empty', 'Show it all. Cut only when it is wider than the tile.'],
          ['Expand icon', 'On the canvas board, missing from the latest Spotlight', 'Keep it. Without it, nothing says the tile can open.'],
          ['Screen camera', 'Cropped at both sides in the latest Spotlight', 'Show the whole screen'],
          ['Camera names', '“Laptop · main” and “Side · mobile” on the older boards', 'Webcam, Third eye, Screen everywhere'],
          ['“Webcam View”, “Recording”', 'Text baked into the sample pictures', 'Remove. The label already says it.'],
          ['Live marker', 'Red dot on the student page, words only on the wall', <>Status dot page asks for one blue live dot, on the main camera only. <b className={base.strong}>To decide.</b></>],
        ]} />
      </Section>

      <Section n="09" title="Usage guidelines" intro="Two rules for the words on a tile.">
        <div className={c.usage}>
          <DoDont ok text="One label, one tag, in opposite corners. The face stays clear."><Use><Tile alert={away} /></Use></DoDont>
          <DoDont ok={false} text="Stack every alert on the video. Show the latest here; the rest are in the log.">
            <Use>
              <Tile alert={away} />
              {/* Drawn by hand: the component holds one tag only. */}
              <span className={s.stack}>
                <Badge size="sm" emphasis="solid" tone="warning">Voice detected</Badge>
                <Badge size="sm" emphasis="solid" tone="danger">Second person</Badge>
              </span>
            </Use>
          </DoDont>
          <DoDont ok text="Say it in words when the camera drops."><Use><Tile camera="thirdEye" status="noSignal" /></Use></DoDont>
          <DoDont ok={false} text="Leave a black tile that still says LIVE. It looks like a dark room.">
            <Use><FeedTile camera="thirdEye" size="md" stream={<span />} /></Use>
          </DoDont>
        </div>
      </Section>

      <Section n="10" title="Behaviour and accessibility" intro="How the tile opens, updates and reads aloud.">
        <Pair>
          <Table head={['Topic', 'Rule']} rows={[
            ['Click', 'In Spotlight and full view, the whole tile is one button. On wall cards it does nothing.'],
            ['Closing full view', 'Esc, the × button or a click outside. Focus goes back to the tile that opened it.'],
            ['Swapping', 'A click on a small tile makes it the big one. No page change.'],
            ['Motion', 'Full view fades in over 200ms and grows from 96%. With reduced motion, it only fades.'],
            ['Button name', '“Open Webcam in full view”. In the side list: “Show Third eye big”.'],
          ]} />
          <Table head={['Topic', 'Rule']} rows={[
            ['Current camera', <><code>aria-pressed</code> plus the word “Viewing”, not only the blue border.</>],
            ['Focus', '2px blue outline, 2px offset'],
            ['Contrast', 'Label 14.7 to 1, red tag 4.83, amber tag 8.95, “No signal” 6.98.'],
            ['Not drawn yet', 'Loading, and reconnecting on the tile itself.'],
          ]} />
        </Pair>
      </Section>

      <Section n="11" title="Tokens" intro="Proposed component tokens. Each one points to a Campus token that already exists, or to a fixed size.">
        <div className={p.tokens}>
          {TOKENS.map(([key, groups]) => (
            <div key={key}>
              {groups.map(([title, rows]) => (
                <div key={title}>
                  <h3 className={p.tokenTitle}>{title}</h3>
                  {rows.map(([name, value]) => (
                    <p key={name} className={p.token}><code>--cmp-feed-{name}</code> <span>{value}</span></p>
                  ))}
                </div>
              ))}
            </div>
          ))}
        </div>
        <p className={p.after}>Reused as they are: <code>--cmp-badge-*</code> for the alert tag and “Viewing”.</p>
      </Section>

      <Section n="12" title="Spec for code" intro="Not in the library yet. This is the proposed API, built on the existing Badge.">
        <SourceLinks items={[
          { label: 'Badge source', path: 'campus/components/Badge' },
          { label: 'Status dot source', path: 'campus/components/StatusDot' },
          { label: 'Component tokens', path: 'campus/tokens/component/component.json' },
        ]} />
        <Pair>
          <pre className={p.pre}><code>{CODE}</code></pre>
          <div className={p.rules}>
            <div className={p.ruleBox}>
              <h3>Must</h3>
              <ul>
                <li>Always show the camera’s name.</li>
                <li>Fill with people, show screens whole.</li>
                <li>Say why there is no video.</li>
              </ul>
            </div>
            <div className={p.ruleBox}>
              <h3>Must not</h3>
              <ul>
                <li>Stretch the video.</li>
                <li>Show LIVE without a running stream.</li>
                <li>Stack more than one alert tag.</li>
              </ul>
            </div>
          </div>
        </Pair>
        <Pair>
          <Table head={['Prop', 'Notes']} rows={[
            [prop('camera', 'webcam | thirdEye | screen'), 'Sets the name and how the video fits.'],
            [prop('stream', 'video stream or null'), 'Null shows the dark frame.'],
            [prop('size', 'sm | md | lg | full'), 'Sets corners, label size and spacing. Default sm.'],
            [prop('status', 'live | noSignal | notJoined | ended'), 'Default live. The others show words, not video.'],
          ]} />
          <Table head={['Prop', 'Notes']} rows={[
            [prop('alert', '{ reason, count, level }'), 'Level is high or medium.'],
            [prop('seen', 'boolean'), 'Greys the alert tag.'],
            [prop('current', 'boolean'), 'Blue border and “Viewing”.'],
            [prop('onOpen', 'function'), 'Makes the tile a button and shows the expand icon.'],
          ]} />
        </Pair>
      </Section>
    </div>
  );
}
