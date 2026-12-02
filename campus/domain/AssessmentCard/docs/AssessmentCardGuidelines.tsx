import type { ReactNode } from 'react';
import { tokenMeta, tokenValues, type TokenPath } from '../../../tokens/tokens.generated';
import anatomy from './anatomy.png';
import { AssessmentCard, AssessmentCardSkeleton } from '../AssessmentCard';
import { Icon } from '../../../components/Icon';
import { stopDemoLinks } from '../../../components/shared/docs/demoLinks';
import base from '../../../components/Button/docs/ButtonGuidelines.module.css';
import card from '../AssessmentCard.module.css';
import s from './AssessmentCardGuidelines.module.css';

const HREF = '#assessment';
const UPLOAD =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="320" height="180"><rect width="320" height="180" fill="#373D3F"/><text x="160" y="95" fill="#fff" font-family="sans-serif" font-size="13" font-weight="700" text-anchor="middle">Uploaded image · 16:9</text></svg>');

function Tok({ path }: { path: TokenPath }) {
  const meta = tokenMeta[path];
  const ref = meta.references?.[0];
  return <code title={ref ? `→ ${ref}` : String(tokenValues[path])}>{meta.cssVar}</code>;
}
const T = (...p: string[]) => (
  <span className={s.toks}>{p.map((x) => <Tok key={x} path={x as TokenPath} />)}</span>
);

function Section({ n, title, intro, children }: { n: string; title: string; intro?: ReactNode; children: ReactNode }) {
  return (
    <section className={s.section} aria-labelledby={`ac-${n}`}>
      <h2 id={`ac-${n}`} className={s.h2}>
        <span className={s.num}>{n}</span>
        {title}
      </h2>
      {intro ? <p className={s.intro}>{intro}</p> : null}
      {children}
    </section>
  );
}

function Table({ head, rows, cols }: { head: ReactNode[]; rows: ReactNode[][]; cols?: string }) {
  return (
    <div className={base.tableWrap}>
      <table className={base.table} style={cols ? { tableLayout: 'fixed' } : undefined}>
        {cols ? <colgroup>{cols.split(' ').map((w, i) => <col key={i} style={{ width: w }} />)}</colgroup> : null}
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

const Slot = ({ children, title, note }: { children: ReactNode; title: string; note: string }) => (
  <figure className={s.slot}>
    <div className={s.slotCard}>{children}</div>
    <figcaption>
      <b className={s.capTitle}>{title}</b>
      <span className={s.capText}>{note}</span>
    </figcaption>
  </figure>
);

/** A deliberately wrong card for the don't examples. Uses the card's own styles so only the mistake differs. */
function Bad({ kind }: { kind: 'plural' | 'buttons' | 'text' }) {
  return (
    <div className={`${card.root} ${s.bad}`}>
      <div className={card.cover}>
        <img className={card.art} src={'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="320" height="180"><rect width="320" height="180" fill="#E2E8F0"/></svg>')} alt="" />
        <span className={card.tag}>Practice</span>
        {kind === 'text' ? <span className={s.onCover}>CODING TEST</span> : <span className={card.chip} data-tone="violet"><Icon name="list-checks" size="lg" /></span>}
      </div>
      <div className={card.body}>
        <h3 className={card.title}>{kind === 'plural' ? 'path finder game' : 'Coding Practice Test'}</h3>
        <p className={card.subject}>{kind === 'plural' ? 'Core Programming + 1 more' : 'Data Structure'}</p>
        <ul className={card.meta}>
          <li className={card.row}>
            <span><Icon name="list-checks" size="sm" />{kind === 'plural' ? '1 questions' : '6 questions'}</span>
            <span><Icon name="clock" size="sm" />{kind === 'plural' ? '30 minutes' : '30 min'}</span>
          </li>
        </ul>
      </div>
      {kind === 'plural' ? <div className={s.tinted}>VIEW DETAILS</div> : null}
      {kind === 'buttons' ? <div className={s.two}><span className={s.fill}>Start</span><span className={s.ghost}>Details</span></div> : null}
      {kind === 'text' ? <div className={card.footer}><span className={card.action}>View details</span></div> : null}
    </div>
  );
}

function DoDont({ ok, text, children }: { ok: boolean; text: ReactNode; children: ReactNode }) {
  return (
    <div className={`${s.dd} ${ok ? s.ddOk : s.ddBad}`}>
      <div className={s.ddStage}><div className={s.ddCard}>{children}</div></div>
      <div className={s.ddFoot}>
        <b className={s.ddTag}>{ok ? '✓ DO' : '✕ DON’T'}</b>
        <span>{text}</span>
      </div>
    </div>
  );
}

const parts: [string, string][] = [
  ['Container', 'Surface, radius 12, 1px border-subtle ring + shadow-sm. No visible border; the ring keeps an edge in forced-colours mode.'],
  ['Type tag', 'Practice (surface), Exam · proctored (dark), Attempted (success), Closed (muted). 12px in from the cover corner.'],
  ['Cover', 'cover-{tone}.svg, 112 high, object-position 12%. Tone = hash(id) % 8. Decoration only.'],
  ['Icon chip', '56px frosted chip, one Lucide icon 28 / 2.25 in paper-{tone}-800, from the primary subject.'],
  ['Title', '16 / 21 bold, max 2 lines then …, full name in a tooltip.'],
  ['Subject', 'Primary subject + “+ N more”, one line, secondary colour.'],
  ['Meta', 'Icon + value pairs, pinned to the bottom so rows line up across the grid.'],
  ['Action', 'One button, accent outline, full width. The whole card is the link.'],
];

export function AssessmentCardGuidelines() {
  return (
    <div className={s.page} onClickCapture={stopDemoLinks}>
      <header>
        <p className={s.crumb}>SkillWiz design system · Student · Components</p>
        <h1 className={s.title}>Assessment card</h1>
        <p className={s.lead}>One assessment in the Assessments grid: cover, type, title, subject, size and one action. A variant of Card / panel, used on the Assessments home.</p>
      </header>

      <Section n="01" title="Anatomy" intro="Eight parts, top to bottom.">
        <img className={s.anatomyImg} src={anatomy} alt="The Assessment card with its eight parts labelled: type tag, cover, title, subject, container, icon chip, meta and action." />
        <div className={s.anaCols}>
          <ol className={s.parts}>
            {parts.map(([k, v], i) => (
              <li key={k}>
                <span className={s.pn}>{i + 1}</span>
                <span><b className={s.strong}>{k}</b> — {v}</span>
              </li>
            ))}
          </ol>
          <Table
            head={['Part', 'Value', 'Token']}
            cols="22% 36% 42%"
            rows={[
              ['Card', 'min 260 · radius 12', T('assessment-card.radius', 'assessment-card.shadow')],
              ['Cover', 'full width × 112', T('assessment-card.cover-height')],
              ['Body padding', '14 16 0 · gap 4', T('assessment-card.body-padding-x', 'assessment-card.body-gap')],
              ['Title', '16 / 21 bold', T('assessment-card.title-size', 'assessment-card.title-color')],
              ['Subject', '14 / 21', T('assessment-card.subject-color')],
              ['Meta', '14, icons 16 secondary, gap 14', T('assessment-card.meta-color')],
              ['Footer', 'padding 14 16 16 · button 36', T('assessment-card.action-color', 'assessment-card.action-height')],
            ]}
          />
        </div>
      </Section>

      <Section n="02" title="Variants" intro="By type and by where the student is with it.">
        <div className={s.grid4}>
          <Slot title="Practice" note="Default. Tag on surface."><AssessmentCard id="as_13der" title="Coding Practice Test" subjects={['Data Structure']} iconKey="code" questions={6} minutes={30} href={HREF} /></Slot>
          <Slot title="Exam · proctored" note="Dark tag with shield; “Opens {date}” in meta."><AssessmentCard id="ex_mid1" type="exam" proctored title="Mid-term · Basic Electrical" subjects={['Basic Electrical']} questions={25} minutes={60} opensAt="2026-12-05" href={HREF} /></Slot>
          <Slot title="Attempted" note="Success tag, attempts used; action becomes View result."><AssessmentCard id="as_13dex" status="attempted" title="coding test_13der" subjects={['Data Structure']} iconKey="code" questions={6} minutes={30} attempts={{ used: 1, allowed: 2 }} href={HREF} /></Slot>
          <Slot title="Uploaded cover" note="Admin image replaces the art; icon chip hidden."><AssessmentCard id="up_acc" title="Placement drive · Accenture mock" subjects={['Aptitude', 'Verbal', 'Logical']} questions={40} minutes={60} coverImageUrl={UPLOAD} href={HREF} /></Slot>
          <Slot title="Closed" note="Grey cover, muted tag, ghost button."><AssessmentCard id="cl_calc" status="closed" title="Calculus I · Practice set 2" subjects={['Calculus I']} questions={20} minutes={40} endedAt="2026-11-28" href={HREF} /></Slot>
          <Slot title="Scheduled" note="Muted tag; open date in meta; details still open."><AssessmentCard id="sc_ai2" title="AI fundamentals · Unit test 2" subjects={['Artificial Intelligence']} questions={30} minutes={45} opensAt="2026-12-09T10:00" href={HREF} /></Slot>
          <Slot title="All attempts used" note="Muted tag; action becomes View result."><AssessmentCard id="us_sql" title="SQL basics · Practice" subjects={['Database']} questions={12} minutes={20} attempts={{ used: 2, allowed: 2 }} href={HREF} /></Slot>
          <Slot title="Loading" note="Skeleton at the card’s own size, aria-busy."><AssessmentCardSkeleton /></Slot>
        </div>
      </Section>

      <Section n="03" title="States" intro="The card reacts as one link.">
        <div className={s.grid4}>
          <Slot title="Default" note="Ring border-subtle + shadow-sm."><AssessmentCard id="st_path" title="path finder game" subjects={['Core Programming', 'Logic']} iconKey="code" questions={1} minutes={30} href={HREF} /></Slot>
          <Slot title="Hover" note="Ring border-strong + shadow-md, 150ms. Hover pointers only."><AssessmentCard id="st_path" forceState="hover" title="path finder game" subjects={['Core Programming', 'Logic']} iconKey="code" questions={1} minutes={30} href={HREF} /></Slot>
          <Slot title="Focus" note="3px focus ring, offset 2, on the whole card link."><AssessmentCard id="st_path" forceState="focus" title="path finder game" subjects={['Core Programming', 'Logic']} iconKey="code" questions={1} minutes={30} href={HREF} /></Slot>
          <Slot title="Long title" note="2 lines then …; tooltip with the full title."><AssessmentCard id="st_long" title="Verbal ability Assessment set-2 for final year placement drive 2026 · Section B · Reading" subjects={['Verbal Ability']} questions={15} minutes={20} href={HREF} /></Slot>
        </div>
        <p className={s.intro}>Pressed: the button scales to 0.96 over 150ms (off under reduced motion). The cover never animates.</p>
      </Section>

      <Section n="04" title="Grid & sizes" intro="Fluid columns, min 260.">
        <div className={s.grid4}>
          {[['4', 'columns · ≥ 1200'], ['3', 'columns · 960–1199'], ['2', 'columns · 640–959'], ['1', 'column · < 640']].map(([n, t]) => (
            <div key={n} className={s.stat}><b>{n}</b><span>{t}</span></div>
          ))}
        </div>
        <p className={s.intro}><code className={s.code}>grid-template-columns: repeat(auto-fill, minmax(260px, 1fr))</code> · gap 20. Cards in a row share a height; meta and action sit at the bottom.</p>
      </Section>

      <Section n="05" title="Behaviour" intro="What clicking, counting and ordering do.">
        <Table
          head={['Topic', 'Rule']}
          cols="22% 78%"
          rows={[
            ['Click', 'The whole card is one link to Assessment details. The button is part of that link (a styled span), so there is one tab stop per card.'],
            ['Action label', 'View details · View result (attempted or closed). Never Start or Re-attempt on the grid — those live on the details page.'],
            ['Cover & icon', <>Tone from <code className={s.code}>hash(id) % 8</code>, icon from the primary subject.</>],
            ['Counts', '“1 question”, “6 questions”. Time as “30 min”, never “30 minut…”.'],
            ['Subjects', 'Show the primary subject, then “+ N more”; the full list is on the details page.'],
            ['Order', 'Newest first by default; Attempted cards move to the Attempted section, not the grid.'],
            ['Empty', 'No cards match → empty state with “Clear filters”, never a blank grid.'],
          ]}
        />
      </Section>

      <Section n="06" title="Do / don’t" intro="Taken from the live Assessment page.">
        <div className={s.grid2}>
          <DoDont ok text="One accent-outline action, real plural, icon from the subject."><AssessmentCard id="st_path" title="path finder game" subjects={['Core Programming', 'Logic']} iconKey="code" questions={1} minutes={30} href={HREF} /></DoDont>
          <DoDont ok={false} text="Same illustration on every card, all-caps tinted footer bar, “1 questions”."><Bad kind="plural" /></DoDont>
          <DoDont ok text="One action; the card itself opens details."><AssessmentCard id="as_13der" title="Coding Practice Test" subjects={['Data Structure']} iconKey="code" questions={6} minutes={30} href={HREF} /></DoDont>
          <DoDont ok={false} text="Two buttons per card — a grid of filled Start buttons becomes a blue wall."><Bad kind="buttons" /></DoDont>
          <DoDont ok text="Icon chip in the calm centre of the art."><AssessmentCard id="as_13der" title="Coding Practice Test" subjects={['Data Structure']} iconKey="code" questions={6} minutes={30} href={HREF} /></DoDont>
          <DoDont ok={false} text="Text on the cover art: it fights the shapes and fails contrast."><Bad kind="text" /></DoDont>
        </div>
      </Section>

      <Section n="07" title="Screens to align" intro="Where the card is used today.">
        <Table
          head={['Screen', 'Today', 'Change to']}
          cols="26% 40% 34%"
          rows={[
            ['Assessment (live, med.skillifyai.in)', 'Same desk illustration on every card; PRACTICE label in a black box', 'Cover tone from ID + subject icon; Practice tag'],
            ['Same', '“VIEW DETAILS” all-caps on a tinted footer bar', 'Accent outline button, sentence case'],
            ['Same', '“1 questions”, “30 minut” cut off at the edge', 'Plural rule; grid instead of a horizontal scroller'],
            ['Same', 'Title cut with … and no way to read it', '2 lines, tooltip with the full title'],
            ['Assessments-v2 (student page)', 'Built to this spec', '—'],
          ]}
        />
      </Section>

      <Section n="08" title="Accessibility & API" intro="Structure and props.">
        <div className={s.apiCols}>
          <ol className={s.parts}>
            {[
              ['One link', 'An anchor wraps the card; its name is the title. The meta is read after it.'],
              ['Decoration', 'Cover, chip and icons are aria-hidden.'],
              ['Tags', 'Exam · proctored and Attempted are text, not colour only.'],
              ['Grid', 'A list of cards with a count heading (“Available to you, 24”).'],
              ['Loading', 'aria-busy on the grid, one announcement when cards arrive.'],
            ].map(([k, v], i) => (
              <li key={k}>
                <span className={s.pn}>{i + 1}</span>
                <span><b className={s.strong}>{k}</b> — {v}</span>
              </li>
            ))}
          </ol>
          <pre className={s.pre}>{`<AssessmentCard
  id="as_13der"
  title="Coding Practice Test"
  subjects={["Data Structure"]}  // first = primary
  iconKey="code"                 // from primary subject
  type="practice"                // "practice" | "exam"
  proctored={false}
  status="available"             // available | attempted | closed
  questions={6}
  minutes={30}
  opensAt={null}
  attempts={{ used: 0, allowed: 2 }}
  coverImageUrl={null}           // admin upload
  href="/assessment/as_13der"
/>`}</pre>
        </div>
      </Section>

      <Section n="09" title="Tokens" intro="The PDF’s names map to Campus tokens. Hover a token to see what it points to.">
        <Table
          head={['PDF token', 'Campus token', 'Used for']}
          cols="26% 44% 30%"
          rows={[
            ['--color-bg-surface', T('assessment-card.surface', 'assessment-card.tag-bg'), 'Card, Practice tag'],
            ['--color-border-subtle · --color-border-strong', T('assessment-card.ring', 'assessment-card.ring-hover'), 'Ring default · hover'],
            ['--shadow-sm · --shadow-md', T('assessment-card.shadow', 'assessment-card.shadow-hover'), 'Elevation default · hover'],
            ['--radius-xl', T('assessment-card.radius', 'assessment-card.chip-radius'), 'Card, icon chip'],
            ['--color-paper-{tone}-800', <code key="a">--cmp-color-avatar-{'{tone}'}-text</code>, 'Icon'],
            ['--color-grey-950', T('assessment-card.tag-exam-bg'), 'Exam tag'],
            ['--color-status-success-subtle / -text', T('assessment-card.tag-attempted-bg', 'assessment-card.tag-attempted-text'), 'Attempted tag'],
            ['--color-action-primary · --color-text-link', T('assessment-card.action-color', 'assessment-card.action-hover-bg'), 'Accent outline button'],
            ['--color-border-focus', T('assessment-card.focus-ring'), 'Focus ring'],
          ]}
        />
      </Section>
    </div>
  );
}
