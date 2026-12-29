import { useState, type ReactNode } from 'react';
import t from '../../../patterns/Table/docs/TableDocs.module.css';
import { Card, Code, Hero, New, Props, Rules, Section, type PropRow } from '../../../patterns/Table/docs/docKit';
import { Button } from '../../../components/Button';
import { Icon, type IconName } from '../../../components/Icon';
import { AssessmentCover, coverColors, type CoverColor } from '../AssessmentCover';
import { bannerArt, coverArt } from '../art';
import artZip from '../art/skillwiz-assessment-covers.zip?url';
import { AssessmentCoverSpec } from './AssessmentCoverSpec';
import { Attempted, InProgress, SampleBanner, SampleCard } from './Samples';
import s from './AssessmentCoverGuidelines.module.css';

const name = (c: CoverColor) => c.charAt(0).toUpperCase() + c.slice(1);
/** Stand-in for a picture the admin uploaded. */
const ADMIN_IMAGE = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="320" height="148"><rect width="320" height="148" fill="#E2E8F0"/><g fill="none" stroke="#475569" stroke-width="1.8" transform="translate(150 48)"><rect x="2" y="2" width="18" height="18" rx="2"/><circle cx="8" cy="8" r="2"/><path d="m20 14-4-4L5 20"/></g><text x="160" y="96" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#475569">Admin’s image</text></svg>')}`;

const Bare = ({ color, className }: { color: CoverColor; className?: string }) => <span className={`${s.bare} ${className ?? ''}`} style={{ backgroundImage: `url("${coverArt[color]}")` }} />;

/* ---------- 02 ---------- */
const Step = ({ n, title, text, children }: { n: number; title: string; text: string; children: ReactNode }) => (
  <div className={s.step}>
    <h3><span className={t.pnumLight}>{n}</span>{title}</h3>
    <p>{text}</p>
    <div className={s.stepArt} inert>{children}</div>
  </div>
);
const cases: [string, string][] = [
  ['Two tests, same subject', 'Can have different colours. The icon and the subject’s name still show the subject.'],
  ['Once a colour is set', 'It’s saved with the test. It doesn’t change on refresh, or between the card and the details page.'],
  ['Admin changes the colour', 'The card and the banner change together.'],
  ['Admin removes the image', 'The card goes back to the test’s colour.'],
  ['Icon', 'Comes from the subject. No subject: the checklist icon.'],
  ['Practice or exam', 'Doesn’t change the cover. Only the tag changes.'],
];

/* ---------- 03 · a proposed admin field, shown on this page only ---------- */
function CoverField({ initial, uploaded, hint }: { initial: CoverColor; uploaded?: boolean; hint: string }) {
  const [color, setColor] = useState<CoverColor>(initial);
  return (
    <div className={s.field}>
      <p className={s.fieldLabel}>Cover <span>(optional)</span></p>
      <div className={s.preview}><AssessmentCover color={color} icon="code" imageUrl={uploaded ? ADMIN_IMAGE : undefined} /></div>
      <p className={s.hint}>{hint}</p>
      <p className={s.fieldSub} id={`cover-${initial}-${uploaded ? 'u' : 'c'}`}>{uploaded ? 'Colour, for the details page' : 'Colour'}</p>
      <div className={s.swatches} role="radiogroup" aria-labelledby={`cover-${initial}-${uploaded ? 'u' : 'c'}`}>
        {coverColors.map((c) => (
          <label key={c} className={s.swatchLabel}>
            <input type="radio" name={`cover-${hint}`} value={c} aria-label={name(c)} checked={color === c} onChange={() => setColor(c)} />
            <Bare color={c} />
            <span className={s.tick} aria-hidden="true"><Icon name="check" size="sm" /></span>
          </label>
        ))}
      </div>
      {uploaded ? (
        <div className={s.links}><Button variant="link" size="sm" label="Replace image" /><Button variant="link" size="sm" label="Remove image" /></div>
      ) : (
        <>
          <p className={s.fieldSub}>Or use your own image</p>
          <div className={s.uploadRow}><span>JPG, PNG or WebP · at least 740 × 440</span><Button variant="link" size="sm" label="Upload" /></div>
        </>
      )}
    </div>
  );
}

/* ---------- 04 ---------- */
const parts: [string, string][] = [
  ['Background', 'The test’s colour. Art pinned to the corners.'],
  ['Icon tile', 'The subject’s icon, 72. White, 20 radius.'],
  ['Breadcrumb', 'Ends with the test’s name.'],
  ['Title and tag', 'The page’s only main heading, then the type.'],
  ['Details', 'Who made it, the subject, when.'],
  ['Facts', 'Up to three: minutes, questions, top performers.'],
  ['Action', 'One primary button, clear of the dark shape.'],
];
const Mark = ({ n, x, y }: { n: number; x: number; y: number }) => <span className={s.mark} style={{ left: x, top: y }}>{n}</span>;
const Lead = ({ x, y, w = 1, h = 1 }: { x: number; y: number; w?: number; h?: number }) => <span className={s.lead} style={{ left: x, top: y, width: w, height: h }} />;
const Dot = ({ x, y }: { x: number; y: number }) => <span className={s.dot} style={{ left: x, top: y }} />;
const Note = ({ x, y, children }: { x: number; y: number; children: ReactNode }) => <span className={s.note} style={{ left: x, top: y }}>{children}</span>;

/* ---------- 05 ---------- */
const palette: Record<CoverColor, { icon: IconName; base: [string, string, string]; accent: string; ink: string }> = {
  violet: { icon: 'code', base: ['#F6F0FE', '#EBDEFD', '#E3D3FB'], accent: '#9771E0', ink: '#5530A8' },
  indigo: { icon: 'list-checks', base: ['#E6EAFE', '#C8D1FD', '#BBC5FB'], accent: '#5165D9', ink: '#28348F' },
  blue: { icon: 'sigma', base: ['#ECF5FE', '#D5E8FD', '#C7E0FD'], accent: '#5293EB', ink: '#1B4C9C' },
  teal: { icon: 'atom', base: ['#E9FAFC', '#CFF5F8', '#BCEEF4'], accent: '#28A8C1', ink: '#0C5F70' },
  green: { icon: 'list-checks', base: ['#F2FBF6', '#E3F7EA', '#D2F1E2'], accent: '#4BB398', ink: '#11654A' },
  yellow: { icon: 'zap', base: ['#FFFAE9', '#FEF3CF', '#FEEDBD'], accent: '#E4A931', ink: '#744E00' },
  orange: { icon: 'message-circle', base: ['#FEF3EB', '#FDE5D3', '#FDDCC5'], accent: '#EA8A4F', ink: '#94400F' },
  pink: { icon: 'chart-column', base: ['#FEEFF7', '#FDDBEE', '#FCD0E6'], accent: '#E7719F', ink: '#9C1F55' },
};

/* ---------- 06 ---------- */
const State = ({ label, note, children }: { label: string; note: string; children: ReactNode }) => (
  <Card name={label} note={note} stage={s.stateStage}>{children}</Card>
);

/* ---------- 08 ---------- */
const contrast: [CoverColor, string, string, string, string][] = [
  ['violet', '12.7:1', '7.4:1', '5.4:1', '8.8:1'], ['indigo', '10.6:1', '6.2:1', '4.5:1', '10.6:1'],
  ['blue', '13.2:1', '7.6:1', '5.6:1', '8.2:1'], ['teal', '14.2:1', '8.2:1', '6.0:1', '7.3:1'],
  ['green', '14.8:1', '8.6:1', '6.3:1', '7.0:1'], ['yellow', '15.4:1', '8.9:1', '6.5:1', '7.4:1'],
  ['orange', '13.8:1', '8.0:1', '5.9:1', '7.0:1'], ['pink', '13.0:1', '7.5:1', '5.5:1', '7.7:1'],
];
const Contrast = ({ rows }: { rows: typeof contrast }) => (
  <Rules head={['Colour', 'Slate 900', 'Slate 700', 'Slate 600', 'Icon on white']} rows={rows.map(([c, ...v]) => [name(c), ...v])} />
);

/* ---------- 09 ---------- */
const Use = ({ ok, note, children }: { ok?: boolean; note: string; children: ReactNode }) => (
  <div className={t.uCell}>
    <div className={`${t.uWell} ${s.well}`} inert>{children}</div>
    <div className={`${t.uRule} ${ok ? t.uDo : t.uDont}`} />
    <p className={t.note2}><b className={ok ? t.okText : t.noText}>{ok ? 'Do.' : 'Don’t.'}</b> {note}</p>
  </div>
);
const Small = ({ color, icon, className }: { color: CoverColor; icon?: IconName; className?: string }) => (
  <div className={`${s.small} ${className ?? ''}`}><AssessmentCover color={color} icon={icon} /></div>
);
const Wide = ({ color }: { color: CoverColor }) => <span className={s.wideBare} style={{ backgroundImage: `url("${bannerArt[color]}")` }} />;
const Mini = ({ className }: { className?: string }) => <div className={`${s.mini} ${className ?? ''}`}><div className={s.miniZoom}><SampleBanner /></div></div>;

/* ---------- 11, 12 ---------- */
const Sw = ({ hex }: { hex: string }) => <span className={t.mono}><i className={t.swatch} style={{ background: hex }} />{hex}</span>;
const tk = (v: string) => <><span className={t.mono}>{v}</span> <New /></>;
const coverProps: PropRow[] = [
  ['*imageUrl', 'string', '—', 'The admin’s image. When it’s set, color and icon aren’t used.'],
  ['*color', 'violet | indigo | blue | teal | green | yellow | orange | pink', 'required', 'The admin’s choice, or the system’s. Saved with the test.'],
  ['*icon', 'IconName', 'list-checks', 'From the subject.'],
  ['*tag', 'string', '—', '“Practice” or “Exam · proctored”.'],
  ['*status', 'ReactNode', '—', 'A Status pill, after the tag.'],
  ['*size', 'grid | ongoing', 'grid', '148 high, or 280 wide.'],
];
const bannerProps: PropRow[] = [
  ['*color · icon', 'same as above', 'required · list-checks', 'The same as the card’s, also when the card shows an uploaded image.'],
  ['*action', 'ReactNode', '—', 'One primary button.'],
  ['*joined', 'boolean', 'false', 'Rounds only the top corners when a card sits below.'],
  ['*children', 'ReactNode', 'required', 'Breadcrumb, title, details and facts.'],
];

export function AssessmentCoverGuidelines() {
  return (
    <div className={t.page}>
      <Hero
        title="Assessment cover and header banner"
        lead="One illustration in two shapes and eight colours. The cover sits on the assessment card. The banner opens its details page in the same colour, so the student can see it’s the test they clicked."
        meta="From Paper · 1b Assessments · artwork from board 23 · 29 Dec 2026 · Proposed"
      />

      <Section n="01" title="Overview" lead="Same test, same colour, on both screens.">
        <div className={`${s.overview} ${t.dots}`} inert>
          <div className={s.ovCard}><SampleCard /></div>
          <span className={s.arrow}><Icon name="chevron-right" size="md" /></span>
          <div className={s.ovBanner}><SampleBanner /></div>
        </div>
        <div className={s.ovCaptions}><p><b>Card cover.</b> In the assessments list.</p><p><b>Header banner.</b> On the details page.</p></div>
      </Section>

      <Section n="02" title="Which cover shows" lead="The admin can choose. If they don’t, the system does. No colour belongs to a subject.">
        <div className={t.cards3}>
          <Step n={1} title="Did the admin upload an image?" text="Yes: the card shows that image. The details page still uses the drawn banner in the test’s colour, so its text stays easy to read.">
            <div className={s.rounded}><AssessmentCover color="indigo" tag="Practice" imageUrl={ADMIN_IMAGE} /></div>
          </Step>
          <Step n={2} title="Did the admin pick a colour?" text="Yes: the test uses it. All eight are open for any test.">
            <div className={s.eight}>{coverColors.map((c) => <Bare key={c} color={c} className={c === 'teal' ? s.picked : undefined} />)}</div>
          </Step>
          <Step n={3} title="Neither? The system picks" text="It takes one of the eight when the test is created and keeps it. It takes the one used least so far, so the page stays mixed.">
            <div className={s.rounded}><AssessmentCover color="pink" icon="chart-column" tag="Practice" /></div>
          </Step>
        </div>
        <Rules head={['Case', 'What happens']} rows={cases} />
      </Section>

      <Section n="03" title="How the admin sets it" lead="One optional field when creating or editing a test. Skip it and the test still gets a cover.">
        <div className={t.cards3}>
          <Card name="Picked by the system" note="All eight are there, with the current one selected." stage={s.fieldStage}><CoverField initial="pink" hint="We picked a colour. You can change it." /></Card>
          <Card name="Colour chosen" note="One click. The preview changes right away." stage={s.fieldStage}><CoverField initial="teal" hint="This is what students will see." /></Card>
          <Card name="Image uploaded" note="The colour still matters: it’s the banner’s." stage={s.fieldStage}><CoverField initial="teal" uploaded hint="This is how the card crops it." /></Card>
        </div>
        <p className={t.foot}>The eight colours are one radio group, each with its name for screen readers. Upload uses A-P29 File drop zone rules: if a file can’t be used, say why under the field (“Too small. Use at least 740 × 440.”) and keep the old cover. This field is a proposal; it isn’t in the admin designs yet.</p>
      </Section>

      <Section n="04" title="Banner anatomy" lead="The art stays in the corners. Everything you read sits on the plain middle.">
        <div className={`${s.anatomy} ${t.dots}`} inert>
          <div className={s.board}>
            <div className={s.specimen}><SampleBanner /></div>
            <Note x={1172} y={101}>16 · pad 28 32</Note><Mark n={1} x={1231} y={127} /><Lead x={1157} y={127} w={74} /><Dot x={1157} y={127} />
            <Note x={40} y={125}>72</Note><Mark n={2} x={50} y={152} /><Lead x={62} y={152} w={127} /><Dot x={189} y={152} />
            <Mark n={3} x={345} y={29} /><Note x={363} y={21}>13/20</Note><Lead x={345} y={40} h={76} /><Dot x={345} y={116} />
            <Mark n={4} x={535} y={29} /><Note x={553} y={21}>32/40 · 700</Note><Lead x={535} y={40} h={108} /><Dot x={535} y={148} />
            <Mark n={5} x={683} y={29} /><Note x={701} y={21}>14/21</Note><Lead x={683} y={40} h={156} /><Dot x={683} y={196} />
            <Note x={40} y={234}>40 tile · 18/24</Note><Mark n={6} x={50} y={258} /><Lead x={62} y={258} w={223} /><Dot x={285} y={258} />
            <Mark n={7} x={940} y={29} /><Note x={958} y={21}>40 · 160 from right</Note><Lead x={940} y={40} h={141} /><Dot x={940} y={181} />
            <p className={s.caption}>Header banner, 1000 wide.</p>
          </div>
        </div>
        <ol className={t.legend4}>
          {parts.map(([part, text], i) => <li key={part}><span className={t.pnumLight}>{i + 1}</span><div><h3>{part}</h3><p>{text}</p></div></li>)}
        </ol>
        <Rules head={['Part', 'Base component', 'Used as']} rows={[
          ['Breadcrumb', 'A-P27 Breadcrumb', 'Trail, medium. Slate 700 on covers'],
          ['Type', 'A-P26 Tag', 'Neutral, 24. Exam · proctored adds the shield icon'],
          ['Status, on the card', 'A-P06 Status pill', 'Attempted, In progress. Subtle'],
          ['Author', 'A-P04 Avatar', 'Small 32'],
          ['Action', 'A-P01 Button', 'Primary, medium. On the card: Secondary, small'],
          ['Title · facts · details', 'A-P21 Typography', 'Display small 32/40 · Heading 3 18/24 · Body medium 14/21'],
          ['Only here', 'None', 'The artwork and the white icon tile'],
        ]} />
      </Section>

      <Section n="05" title="Colours" lead="Eight, all from the same drawing. Swatches: three background steps, the shapes, the icon.">
        <div className={t.cards4}>
          {coverColors.map((c) => (
            <div key={c}>
              <div className={s.rounded} inert><AssessmentCover color={c} icon={palette[c].icon} /></div>
              <div className={s.swatchRow}><b>{name(c)}</b><span>{[...palette[c].base, palette[c].accent, palette[c].ink].map((hex) => <i key={hex} style={{ background: hex }} />)}</span></div>
            </div>
          ))}
        </div>
      </Section>

      <Section n="06" title="Card cover" lead="The tag says what it is. The status pill beside it says where the student is.">
        <div className={t.cards4} inert>
          <State label="Not attempted" note="Type tag only."><AssessmentCover color="green" icon="code" tag="Practice" /></State>
          <State label="In progress" note="Status pill, 8 after the tag."><AssessmentCover color="green" icon="code" tag="Practice" status={<InProgress />} /></State>
          <State label="Attempted" note="Same place, green pill."><AssessmentCover color="green" icon="code" tag="Practice" status={<Attempted />} /></State>
          <State label="Exam" note="White tag with a shield. No dark fill."><AssessmentCover color="orange" icon="zap" tag="Exam · proctored" /></State>
          <State label="Uploaded image" note="Cropped from the centre. No icon tile."><AssessmentCover color="indigo" tag="Practice" imageUrl={ADMIN_IMAGE} /></State>
          <State label="Image didn’t load" note="Shows the test’s colour instead."><AssessmentCover color="teal" icon="atom" tag="Practice" imageUrl="data:image/png;base64,AAAA" /></State>
          <State label="Loading" note="Base Skeleton (A-P17)."><div className={s.skeleton} /></State>
          <State label="Ongoing exam card" note="280 wide. The tag sits in the text."><div className={s.ongoing}><AssessmentCover color="indigo" icon="building" size="ongoing" /></div></State>
        </div>
        <Rules head={['Property', 'Grid card', 'Ongoing exam card']} rows={[
          ['Size', 'Card width × 148', '280 × card height, about 220'],
          ['Art', 'Fills the cover, centred', 'Fills the cover, kept to the right so the star and dark shape stay whole'],
          ['Icon tile', '64, icon 28, 20 radius', '72, icon 26, 20 radius'],
          ['Tag and pill', '12 from the top and left, 24 high, 8 between', 'Not on the cover'],
          ['Corners', 'Top two, 16, from the card', 'Left two, 16, from the card'],
        ]} />
      </Section>

      <Section n="07" title="Banner layouts" lead="The corners stay put and the middle stretches.">
        <div className={s.layouts}>
          <Card name="768 and up" note="The action sits 160 from the right edge, centred top to bottom." stage={s.layoutStage}><div className={s.full} inert><SampleBanner color="teal" icon="atom" title="Chemical binding test" subject="Chemical binding" /></div></Card>
          <Card name="Under 768" note="Icon first, action last. Smaller corner art, 20 padding." stage={s.layoutStage}><div className={s.phone} inert><SampleBanner color="teal" icon="atom" title="Binding test" subject="Chemical binding" published={false} count={2} /></div></Card>
        </div>
        <Rules head={['Property', 'Header banner']} rows={[
          ['Size', 'As wide as the page area. Height comes from the content, about 220'],
          ['Radius', '16. Top corners only when a card is joined below'],
          ['Padding', '28 top and bottom, 32 sides'],
          ['Icon tile', '72, icon 30, 24 to the text'],
          ['Art', 'Leaves at 0.6 top left. Hill and blob at 1.25 bottom right. Never stretched'],
        ]} />
      </Section>

      <Section n="08" title="Text on the banner" lead="Slate 900 for the title and facts, slate 700 for the rest. Measured on the darkest background step. Text needs 4.5:1. On indigo, slate 600 is right at the limit and the paper grain can push it under, so we use slate 700 on all eight.">
        <div className={t.cards2}><Contrast rows={contrast.slice(0, 4)} /><Contrast rows={contrast.slice(4)} /></div>
      </Section>

      <Section n="09" title="Usage guidelines" lead="Three pairs.">
        <div className={t.cards3}>
          <Use ok note="Any of the eight, on any test."><Small color="green" icon="code" /><Small color="violet" icon="code" /></Use>
          <Use ok note="The page opens in the card’s colour."><Small color="orange" icon="message-circle" /><Icon name="chevron-right" size="md" /><Wide color="orange" /></Use>
          <Use ok note="Button on the plain area."><Mini /></Use>
          <Use note="A colour outside the eight. Its text contrast isn’t checked."><Small color="green" icon="code" /><Small color="green" icon="code" className={s.offPalette} /></Use>
          <Use note="A different colour after the click."><Small color="orange" icon="message-circle" /><Icon name="chevron-right" size="md" /><Wide color="teal" /></Use>
          <Use note="Button on the dark shape. Its edge gets lost."><Mini className={s.onShape} /></Use>
        </div>
      </Section>

      <Section n="10" title="Accessibility" lead="The art is only decoration.">
        <Rules head={['Topic', 'Rule']} rows={[
          ['Art and icons', <><Code>aria-hidden</Code>. The subject is always written in words too.</>],
          ['Uploaded image', <>Empty <Code>alt</Code>. The card’s title already names the test.</>],
          ['Heading', <>The test’s name is the page’s only <Code>&lt;h1&gt;</Code>.</>],
          ['Colour', 'Means nothing on its own. The title, tag and subject’s name say it in words.'],
          ['High contrast mode', 'The banner keeps its thin border, so it still has an edge.'],
          ['Motion', 'None.'],
        ]} />
        <div className={t.cards3}>
          <div className={t.warn}><h3>To confirm · image rules</h3><p>Suggested: JPG, PNG or WebP, at least 740 × 440, twice the largest card. The largest file size isn’t decided.</p></div>
          <div className={t.warn}><h3>Changed in the banner</h3><p>The breadcrumb ends with the test’s name, not “Details”. The button moves off the dark shape. The title is 700, not 800, by the three-weight rule.</p></div>
          <div className={t.warn}><h3>To confirm · how the system picks</h3><p>Suggested: the colour used least so far. Random works too, as long as the choice is saved with the test.</p></div>
        </div>
      </Section>

      <Section n="11" title="Tokens" lead="Three per colour. The shapes stay in the artwork files.">
        <Rules head={['Colour', 'Background', 'Values', 'Shapes', 'Value', 'Icon', 'Value']} rows={coverColors.map((c) => [
          name(c), <span className={t.mono}>--cover-{c}-base</span>, <span className={t.mono}>{palette[c].base.join(' ')}</span>,
          <span className={t.mono}>--cover-{c}-accent</span>, <Sw hex={palette[c].accent} />, <span className={t.mono}>--cover-{c}-ink</span>, <Sw hex={palette[c].ink} />,
        ])} />
        <Rules head={['Property', 'Token', 'Value']} rows={[
          ['Card cover height · ongoing width', <>{tk('--cover-height')} · {tk('--cover-ongoing-width')}</>, '148 · 280'],
          ['Radius', <span className={t.mono}>--cover-radius</span>, '16'],
          ['Banner padding', <span className={t.mono}>--banner-pad</span>, '28 · 32'],
          ['Text on a cover', <span className={t.mono}>--text-primary · --text-on-cover</span>, 'slate 900 · slate 700'],
          ['Action, from the right', tk('--banner-action-inset'), '160'],
        ]} />
      </Section>

      <Section n="12" title="Properties" lead="Atlassian has no cover like this, so every property is ours.">
        <Props first="AssessmentCover" rows={coverProps} />
        <Props first="HeaderBanner" rows={bannerProps} />
        <p className={t.foot}>Story IDs: <Code>gateway-domain-assessment-cover-and-header-banner--guidelines</Code>, <Code>--playground</Code>. Inventory row A-T08.</p>
      </Section>

      <Section n="13" title="Downloads" lead="The artwork files. They hold only the background: the white icon tile, tags and text are added on top.">
        <p><a className={s.zip} href={artZip} download="skillwiz-assessment-covers.zip"><Icon name="download" size="md" />Download all (.zip, 16 MB)</a></p>
        <p className={t.foot}>SVG and PNG for both shapes, plus covers.css and a read-me.</p>
        <div className={t.cards4}>
          {coverColors.map((c) => (
            <div key={c}>
              <Bare color={c} className={s.thumb} />
              <div className={s.files}>
                <b>{name(c)}</b>
                <a href={coverArt[c]} download={`cover-${c}.svg`}>Cover SVG</a>
                <a href={bannerArt[c]} download={`header-banner-${c}.svg`}>Banner SVG</a>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section n="14" title="Spec for code" lead="Machine-readable version of this page. Engineers and code assistants read this first: where the source is, copy-paste code, and every prop.">
        <AssessmentCoverSpec />
      </Section>
    </div>
  );
}
