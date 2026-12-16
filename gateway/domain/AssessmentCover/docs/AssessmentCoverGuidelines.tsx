import type { ReactNode } from 'react';
import { AssessmentCover, HeaderBanner, type CoverColor } from '../AssessmentCover';
import { SampleBanner, SampleCard } from './Samples';
import s from './AssessmentCoverGuidelines.module.css';
import { AssessmentCoverSpec } from './AssessmentCoverSpec';

/* The Assessment cover and header banner page, written from the PDF: same sections, numbers, wording and order. */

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
const Stage = ({ children, cls }: { children: ReactNode; cls?: string }) => <div className={`${s.stage} ${s.dots} ${cls ?? ''}`}>{children}</div>;
const Table = ({ head, children, card }: { head: string[]; children: ReactNode; card?: boolean }) => (
  <div className={`${s.tableWrap} ${card ? s.tableCard : s.plain}`}>
    <table className={s.table}>
      <thead><tr>{head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
      <tbody>{children}</tbody>
    </table>
  </div>
);
const Usage = ({ ok, title, note, children }: { ok: boolean; title: string; note: string; children: ReactNode }) => (
  <div className={s.uCell}>
    <div className={s.uWell}>{children}</div>
    <div className={`${s.uRule} ${ok ? s.uDo : s.uDont}`} />
    <p className={`${s.foot} ${s.uNote}`}><b className={ok ? s.okText : s.noText}>{ok ? 'Do' : 'Don’t'} · {title}.</b> {note}</p>
  </div>
);

/* A banner at about a third of its size, for the usage wells. */
const Mini = ({ color }: { color: CoverColor }) => <div className={s.mini}><SampleBanner color={color} /></div>;

/* ---------- 02 Anatomy ---------- */
const layers: [string, string, string, string][] = [
  ['1', 'Base', '3-stop gradient, 135°', 'Same gradient, fills the whole banner'],
  ['2', 'Leaves (back, front, curl)', 'Top-left, 1×', 'Top-left, 0.6×, sits behind the icon tile'],
  ['3', 'Hill', 'Bottom, white 75→35%', 'Bottom-right, 1.25×, left of the blob'],
  ['4', 'Blob and edge', 'Bottom-right, 1×', 'Bottom-right corner, 1.25×'],
  ['5', 'Sparkle', 'Top-right', 'Top-right, 140px from the edge'],
  ['6', 'Dots', 'Bottom-left and right', 'Bottom-left 18px in; small dot top-right'],
  ['7', 'Paper grain', 'Noise, 50%, overlay', 'Same'],
  ['8', 'Subject icon tile', '64px white, 20px radius, centred', '72px white, 20px radius, top-left of the content'],
  ['9', 'Content', 'Type tag at 12px inset', 'Breadcrumb, title, tags, author, stats, action'],
];

/* ---------- 03 Colours ---------- */
type Row = { color: CoverColor; stops: [string, string, string]; accent: string; ink: string };
const palette: Row[] = [
  { color: 'violet', stops: ['#F6F0FE', '#EBDEFD', '#E3D3FB'], accent: '#9771E0', ink: '#5530A8' },
  { color: 'indigo', stops: ['#E6EAFE', '#C8D1FD', '#BBC5FB'], accent: '#5165D9', ink: '#28348F' },
  { color: 'blue', stops: ['#ECF5FE', '#D5E8FD', '#C7E0FD'], accent: '#5293EB', ink: '#1B4C9C' },
  { color: 'teal', stops: ['#E9FAFC', '#CFF5F8', '#BCEEF4'], accent: '#28A8C1', ink: '#0C5F70' },
  { color: 'green', stops: ['#F2FBF6', '#E3F7EA', '#D2F1E2'], accent: '#4BB398', ink: '#11654A' },
  { color: 'yellow', stops: ['#FFFAE9', '#FEF3CF', '#FEEDBD'], accent: '#E4A931', ink: '#744E00' },
  { color: 'orange', stops: ['#FEF3EB', '#FDE5D3', '#FDDCC5'], accent: '#EA8A4F', ink: '#94400F' },
  { color: 'pink', stops: ['#FEEFF7', '#FDDBEE', '#FCD0E6'], accent: '#E7719F', ink: '#9C1F55' },
];
const Chip = ({ color }: { color: string }) => <i className={s.chip} style={{ background: color }} />;

/* ---------- 04 Sizes ---------- */
const sizes: [string, string, string][] = [
  ['Ratio and size', '16:9. Master 320 × 180, scales with the card width', 'Fluid width, height from content (about 220px at desktop)'],
  ['Radius', '16px top corners (inside a 16px card)', '16px; 16px 16px 0 0 when a card is joined underneath'],
  ['Padding', '—', '28px top and bottom, 32px sides'],
  ['Fit', 'object-fit cover, centred', 'Base fills; leaves pinned top-left, hill and blob bottom-right, never stretched'],
  ['Icon tile', '64px, icon 28px', '72px, icon 30px, 24px gap to the text'],
  ['Title', '16/20 bold, under the cover', '32/40 extra-bold, slate-900'],
  ['Below 768px', 'Card goes full width; cover keeps 16:9', 'Stats wrap under the title; action moves below the content'],
  ['Export', 'cover-{colour}.svg and @2x PNG (640 × 360)', 'header-banner-{colour}.svg, 1200 × 240, and @2x PNG (2400 × 480)'],
];

/* ---------- 05 Content on top ---------- */
const contrast: [CoverColor, string, string, string, string][] = [
  ['violet', '12.7:1', '7.4:1', '5.4:1', '8.8:1'],
  ['indigo', '10.6:1', '6.2:1', '4.5:1 ✕', '10.6:1'],
  ['blue', '13.2:1', '7.6:1', '5.6:1', '8.2:1'],
  ['teal', '14.2:1', '8.2:1', '6.0:1', '7.3:1'],
  ['green', '14.8:1', '8.6:1', '6.3:1', '7.0:1'],
  ['yellow', '15.4:1', '8.9:1', '6.5:1', '7.4:1'],
  ['orange', '13.8:1', '8.0:1', '5.9:1', '7.0:1'],
  ['pink', '13.0:1', '7.5:1', '5.5:1', '7.7:1'],
];

/* ---------- 07 Accessibility ---------- */
const a11y: [string, ReactNode][] = [
  ['Decorative art', <>Background SVGs and images carry <Code>aria-hidden=&quot;true&quot;</Code> or an empty <Code>alt=&quot;&quot;</Code>. The subject icon tile is decorative too; the subject name is in the text.</>],
  ['Text contrast', 'Slate-900 titles 10.6:1 or better, slate-700 text 6.8:1 or better on every colour (see 05).'],
  ['Colour alone', 'The colour never carries meaning by itself: the subject is always written on the card and the banner.'],
  ['Forced colours', 'The banner keeps a 1px border (slate-900 at 6%) so it still has an edge when backgrounds are removed.'],
  ['Motion', 'None. The sparkle and shapes are static.'],
  ['Heading', 'The banner holds the page’s only h1, the assessment name.'],
];

export function AssessmentCoverGuidelines() {
  return (
    <div className={s.page}>
      <header className={s.hero}>
        <div className={s.pills}>
          <span className={s.pill}>Gateway</span>
          <span className={s.pill}>Illustration · Component</span>
          <span className={`${s.pill} ${s.pillOk}`}>Ready for handoff</span>
        </div>
        <h1 className={s.title}>Assessment cover and header banner</h1>
        <div className={s.heroRow}>
          <p className={s.lead}>One illustration in two shapes. The cover sits at the top of every assessment card; the header banner opens the assessment detail page in the same colour, so a student recognises the test they clicked. Eight colours, one visual style.</p>
        </div>
      </header>

      <Section n="01" title="Overview" lead="The card and its detail page share a colour. Only the shape and the content on top change.">
        <div className={s.overview}>
          <div className={s.ovCol}>
            <p className={s.ovLabel}>Card cover · in the assessment list</p>
            <Stage cls={s.ovStage}><SampleCard color="indigo" /></Stage>
          </div>
          <span className={s.ovArrow} aria-hidden="true">→</span>
          <div className={s.ovWide}>
            <p className={s.ovLabel}>Header banner · on the detail page</p>
            <Stage cls={s.ovStage}><div className={s.bannerBox}><SampleBanner color="indigo" /></div></Stage>
          </div>
        </div>
      </Section>

      <Section n="02" title="Anatomy" lead="Layers 1–7 are the illustration and come from the cover file unchanged. Layers 8–9 are the content placed on top.">
        <div className={`${s.figure} ${s.dots}`}>
          <div className={s.figBanner}><SampleBanner color="violet" /></div>
          <div className={s.figBanner}>
            <HeaderBanner color="violet"><div className={s.figArt} /></HeaderBanner>
          </div>
          <p className={s.figCaption}>Top: with content. Bottom: the illustration alone.</p>
        </div>
        <Table head={['#', 'Layer', 'Card cover', 'Header banner']} card>
          {layers.map((l) => (
            <tr key={l[0]}><td>{l[0]}</td><td className={s.strong}>{l[1]}</td><td>{l[2]}</td><td>{l[3]}</td></tr>
          ))}
        </Table>
      </Section>

      <Section n="03" title="Colours" lead="Eight variants. Each assessment gets one by subject and keeps it everywhere: card, banner and any related chip.">
        <Table head={['Colour', 'Preview', 'Base gradient', 'Accent', 'Ink (text and icons)', 'Asset']} card>
          {palette.map((p) => (
            <tr key={p.color}>
              <td className={s.strong}>{p.color.charAt(0).toUpperCase() + p.color.slice(1)}</td>
              <td><i className={s.prev} style={{ background: `linear-gradient(135deg, ${p.stops[0]}, ${p.stops[1]} 50%, ${p.stops[2]})` }} /></td>
              <td className={s.mono}>{p.stops.join(' → ')}</td>
              <td><span className={s.mono}><Chip color={p.accent} />{p.accent}</span></td>
              <td><span className={s.mono}><Chip color={p.ink} />{p.ink}</span></td>
              <td className={s.mono}>header-banner-{p.color}</td>
            </tr>
          ))}
        </Table>
        <div className={`${s.note} ${s.warn}`}>
          <span className={s.decision}>DECISION</span>
          <h3>Assigning a colour</h3>
          <p>Map each subject to one colour once and store it with the subject. Never pick a colour at random per card, or the same subject shows in different colours across the list and the detail page.</p>
        </div>
      </Section>

      <Section n="04" title="Sizes and layout" lead="The cover keeps a fixed ratio. The banner is fluid and keeps its shapes pinned to the corners.">
        <Table head={['Property', 'Card cover', 'Header banner']} card>
          {sizes.map((r) => <tr key={r[0]}><td className={s.strong}>{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td></tr>)}
        </Table>
      </Section>

      <Section n="05" title="Content on top" lead="Measured on the darkest stop of each base gradient, the worst case for text. Text never sits on the leaves, hill or blob.">
        <Table head={['Colour', 'Title slate-900', 'Text slate-700', 'Slate-600 (don’t)', 'Ink on white tile']} card>
          {contrast.map((c) => (
            <tr key={c[0]}>
              <td className={s.strong}>{c[0].charAt(0).toUpperCase() + c[0].slice(1)}</td>
              <td className={s.mono}>{c[1]}</td><td className={s.mono}>{c[2]}</td>
              <td className={`${s.mono} ${c[3].includes('✕') ? s.bad : ''}`}>{c[3]}</td>
              <td className={s.mono}>{c[4]}</td>
            </tr>
          ))}
        </Table>
        <div className={s.cards3}>
          <div className={s.note}><h3>Text colours</h3><p>Title and numbers slate-900. Meta, labels and breadcrumb text slate-700. Links, the author initials and icons take the colour’s ink.</p></div>
          <div className={s.note}><h3>Safe area</h3><p>Content starts after the 72px icon tile, which covers the leaves. Keep the right 360px clear of text; only a button may sit over the blob.</p></div>
          <div className={`${s.note} ${s.warn}`}><span className={s.decision}>DECISION</span><h3>Never</h3><p>White text on the banner, slate-600 for text (fails on indigo at 4.5:1), or a scrim on top of the illustration.</p></div>
        </div>
      </Section>

      <Section n="06" title="Usage" lead="The illustration is a recognition cue, not decoration to vary.">
        <div className={s.usageGrid3}>
          <Usage ok title="Same colour, card to page" note="The detail banner uses the colour of the card the student clicked.">
            <div className={s.pair}><div className={s.uCover}><AssessmentCover color="teal" /></div><span>→</span><Mini color="teal" /></div>
          </Usage>
          <Usage ok title="One tile, one icon" note="A white tile with the subject icon in the colour’s ink.">
            <div className={s.uCover}><AssessmentCover color="green" /></div>
          </Usage>
          <Usage ok title="Text on the plain middle" note="Keep content in the calm centre of the banner.">
            <p className={s.uText}>See the header banner in 01</p>
          </Usage>
          <Usage ok={false} title="Change colour between screens" note="A teal card opening an orange page breaks the link between the two.">
            <div className={s.pair}><div className={s.uCover}><AssessmentCover color="teal" /></div><span>→</span><Mini color="orange" /></div>
          </Usage>
          <Usage ok={false} title="Stretch the card cover" note="Use the header banner file for wide areas; the card art distorts.">
            <div className={s.stretch}><div className={s.stretched}><AssessmentCover color="teal" /></div></div>
          </Usage>
          <Usage ok={false} title="Recolour or redraw shapes" note="Use the eight files as they are. Ask for a ninth colour rather than tinting one.">
            <p className={s.uText}>No custom tints or extra shapes</p>
          </Usage>
        </div>
      </Section>

      <Section n="07" title="Accessibility" lead="The illustration is decoration; the meaning lives in the text.">
        <Table head={['Requirement', 'How']} card>
          {a11y.map(([t, r]) => <tr key={t}><td className={s.strong}>{t}</td><td>{r}</td></tr>)}
        </Table>
      </Section>

      <Section n="08" title="Tokens" lead={<><New /> Three tokens per colour; the shapes themselves stay in the asset files.</>}>
        <Table head={['Base token', 'Stops', 'Accent token', 'Value', 'Ink token', 'Value']} card>
          {palette.map((p) => (
            <tr key={p.color}>
              <td className={s.mono}>--gw-cover-{p.color}-base</td>
              <td className={s.mono}>{p.stops.join(' → ')}</td>
              <td className={s.mono}>--gw-cover-{p.color}-accent</td>
              <td className={s.mono}>{p.accent}</td>
              <td className={s.mono}>--gw-cover-{p.color}-ink</td>
              <td className={s.mono}>{p.ink}</td>
            </tr>
          ))}
        </Table>
        <Table head={['Group', 'Tokens']} card>
          {[
            ['Shared', '--gw-cover-radius 16px · --gw-cover-ratio 16 / 9 · --gw-banner-pad 28px 32px'],
            ['Scale', '--gw-banner-leaf-scale 0.6 · --gw-banner-corner-scale 1.25'],
            ['Text', '--gw-text-primary slate-900 · --gw-text-secondary-on-cover slate-700'],
          ].map(([g, t]) => <tr key={g}><td className={s.strong}>{g}</td><td className={s.mono}>{t}</td></tr>)}
        </Table>
        <p className={s.foot}>Story IDs when built: <Code>gateway-domain-assessment-cover-and-header-banner--guidelines</Code>, <Code>--playground</Code>. In code the per-colour base is three tokens, <Code>-base-start</Code>, <Code>-base-mid</Code> and <Code>-base-end</Code>; the banner padding is <Code>--gw-banner-pad-y</Code> and <Code>--gw-banner-pad-x</Code>.</p>
      </Section>

      <Section n="09" title="Spec for code" lead="Machine-readable version of this page. Engineers and code assistants read this first: where the source is, copy-paste code, and every prop."><AssessmentCoverSpec /></Section>
    </div>
  );
}
