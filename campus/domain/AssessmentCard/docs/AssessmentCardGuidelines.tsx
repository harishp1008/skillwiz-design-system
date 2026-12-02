import type { ReactNode } from 'react';
import { tokenMeta, tokenValues, type TokenPath } from '../../../tokens/tokens.generated';
import { AssessmentCard, AssessmentCardSkeleton, AssessmentGrid } from '../AssessmentCard';
import { stopDemoLinks } from '../../../components/shared/docs/demoLinks';
import base from '../../../components/Button/docs/ButtonGuidelines.module.css';
import s from './AssessmentCardGuidelines.module.css';

function Tok({ path }: { path: TokenPath }) {
  const meta = tokenMeta[path];
  const ref = meta.references?.[0];
  return (
    <div>
      <code>{meta.cssVar}</code>
      <span className={base.mapped}>{ref ? `→ ${ref}` : String(tokenValues[path])}</span>
    </div>
  );
}

function Section({ n, title, intro, children }: { n: string; title: string; intro?: ReactNode; children: ReactNode }) {
  return (
    <section className={base.section} aria-labelledby={`ac-${n}`}>
      <h2 id={`ac-${n}`} className={base.h2}>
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

const Slot = ({ children, note }: { children: ReactNode; note: string }) => (
  <figure className={s.slot}>
    <div className={s.cardW}>{children}</div>
    <figcaption className={base.cardText}>{note}</figcaption>
  </figure>
);

const HREF = '#assessment';

export function AssessmentCardGuidelines() {
  return (
    <div className={base.page} onClickCapture={stopDemoLinks}>
      <header>
        <p className={base.eyebrow}>Domain</p>
        <h1 className={base.title}>Assessment card</h1>
        <p className={base.lead}>One assessment in the Assessments grid: cover, type, title, subject, size and one action. A variant of Card / panel, used on the Assessments home.</p>
      </header>

      <Section n="01" title="Anatomy" intro="Eight parts, top to bottom.">
        <div className={s.ana}>
          <div className={s.cardW}>
            <AssessmentCard id="as_13der" title="Coding Practice Test" subjects={['Data Structure']} iconKey="code" questions={6} minutes={30} href={HREF} />
          </div>
          <ol className={s.legend}>
            <li><b className={base.strong}>Container.</b> Surface, card radius, a thin ring in the subtle border colour plus a small shadow. No visible border; the ring keeps an edge in forced-colours mode.</li>
            <li><b className={base.strong}>Type tag.</b> Practice (surface), Exam · proctored (dark), Attempted (success), Closed (muted). Inset from the cover corner.</li>
            <li><b className={base.strong}>Cover.</b> Art from the tone, full width. The tone is picked from the ID. Decoration only.</li>
            <li><b className={base.strong}>Icon chip.</b> A chip with one line icon from the primary subject, in the tone’s dark colour.</li>
            <li><b className={base.strong}>Title.</b> Bold, two lines then an ellipsis, full name in a tooltip.</li>
            <li><b className={base.strong}>Subject.</b> Primary subject plus “+ N more”, one line, secondary colour.</li>
            <li><b className={base.strong}>Meta.</b> Icon and value pairs, pinned to the bottom so rows line up across the grid.</li>
            <li><b className={base.strong}>Action.</b> One button, accent outline, full width. The whole card is the link.</li>
          </ol>
        </div>
      </Section>

      <Section n="02" title="Variants" intro="By type and by where the student is with it.">
        <div className={s.grid4}>
          <Slot note="Practice. Default. Tag on surface."><AssessmentCard id="as_13der" title="Coding Practice Test" subjects={['Data Structure']} iconKey="code" questions={6} minutes={30} href={HREF} /></Slot>
          <Slot note="Exam · proctored. Dark tag with shield; “Opens {date}” in meta."><AssessmentCard id="ex_mid1" type="exam" proctored title="Mid-term · Basic Electrical" subjects={['Basic Electrical']} questions={25} minutes={60} opensAt="2026-12-05" href={HREF} /></Slot>
          <Slot note="Attempted. Success tag, attempts used; action becomes View result."><AssessmentCard id="as_13dex" status="attempted" title="coding test_13der" subjects={['Data Structure']} iconKey="code" questions={6} minutes={30} attempts={{ used: 1, allowed: 2 }} href={HREF} /></Slot>
          <Slot note="Uploaded cover. Admin image replaces the art."><AssessmentCard id="up_acc" title="Placement drive · Accenture mock" subjects={['Aptitude', 'Verbal', 'Logical']} questions={40} minutes={60} coverImageUrl={'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="320" height="180"><rect width="320" height="180" fill="%23d5e8fd"/></svg>'} href={HREF} /></Slot>
          <Slot note="Closed. Grey cover, muted tag, ghost button."><AssessmentCard id="cl_calc" status="closed" title="Calculus I · Practice set 2" subjects={['Calculus I']} questions={20} minutes={40} endedAt="2026-11-28" href={HREF} /></Slot>
          <Slot note="Scheduled. Muted tag; open date in meta; details still open."><AssessmentCard id="sc_ai2" title="AI fundamentals · Unit test 2" subjects={['Artificial Intelligence']} questions={30} minutes={45} opensAt="2026-12-09T10:00" href={HREF} /></Slot>
          <Slot note="All attempts used. Muted tag; action becomes View result."><AssessmentCard id="us_sql" title="SQL basics · Practice" subjects={['Database']} questions={12} minutes={20} attempts={{ used: 2, allowed: 2 }} href={HREF} /></Slot>
          <Slot note="Loading. Skeleton at the card’s own size, the grid is aria-busy."><AssessmentCardSkeleton /></Slot>
        </div>
      </Section>

      <Section n="03" title="States" intro="The card reacts as one link. Hover a card, or tab to it.">
        <div className={s.grid4}>
          <Slot note="Default. Ring in the subtle border colour and a small shadow."><AssessmentCard id="st_path" title="path finder game" subjects={['Core Programming', 'Logic']} questions={1} minutes={30} href={HREF} /></Slot>
          <Slot note="Hover. Ring in the strong border colour and a larger shadow. Hover pointers only."><AssessmentCard id="st_path" title="path finder game" subjects={['Core Programming', 'Logic']} questions={1} minutes={30} href={HREF} /></Slot>
          <Slot note="Focus. A focus ring with an offset on the whole card link."><AssessmentCard id="st_path" title="path finder game" subjects={['Core Programming', 'Logic']} questions={1} minutes={30} href={HREF} /></Slot>
          <Slot note="Long title. Two lines then an ellipsis; the tooltip has the full title."><AssessmentCard id="st_long" title="Verbal ability Assessment set-2 for final year placement drive 2026 · Section B · Reading" subjects={['Verbal Ability']} questions={15} minutes={20} href={HREF} /></Slot>
        </div>
        <p className={base.intro}>Pressed: the action scales down briefly, off under reduced motion. The cover never animates.</p>
      </Section>

      <Section n="04" title="Grid and sizes" intro="Fluid columns, with a minimum card width.">
        <Table
          head={['Width', 'Columns']}
          rows={[
            ['1200 and wider', '4'],
            ['960 to 1199', '3'],
            ['640 to 959', '2'],
            ['Under 640', '1'],
          ]}
        />
        <p className={base.intro}>Columns fill the width at the minimum card width, with a fixed gap. Cards in a row share a height; meta and action sit at the bottom.</p>
        <AssessmentGrid label="Available to you, 3">
          {[
            <AssessmentCard key="a" id="g_a" title="Aptitude basics" subjects={['Quant']} questions={20} minutes={30} href={HREF} />,
            <AssessmentCard key="b" id="g_b" title="Verbal ability assessment set 2 for the final year placement drive" subjects={['Verbal', 'Logic']} questions={15} minutes={20} href={HREF} />,
            <AssessmentCard key="c" id="g_c" title="Reasoning" subjects={['Logic']} questions={1} minutes={10} href={HREF} />,
          ]}
        </AssessmentGrid>
      </Section>

      <Section n="05" title="Behaviour" intro="What clicking, counting and ordering do.">
        <Table
          head={['Topic', 'Rule']}
          rows={[
            ['Click', 'The whole card is one link to Assessment details. The button is part of that link (a styled span), so there is one tab stop per card.'],
            ['Action label', 'View details, or View result (attempted, closed or all attempts used). Never Start or Re-attempt on the grid; those live on the details page.'],
            ['Cover and icon', 'Tone from the ID, icon from the primary subject.'],
            ['Counts', '“1 question”, “6 questions”. Time as “30 min”.'],
            ['Subjects', 'Show the primary subject, then “+ N more”; the full list is on the details page.'],
            ['Order', 'Newest first by default; Attempted cards move to the Attempted section, not the grid.'],
            ['Empty', 'No cards match: an empty state with “Clear filters”, never a blank grid.'],
          ]}
        />
      </Section>

      <Section n="06" title="Accessibility and API" intro="Structure and props.">
        <Table
          head={['Topic', 'Rule']}
          rows={[
            ['One link', 'An anchor wraps the card; its name is the title. The meta is read after it.'],
            ['Decoration', 'Cover, chip and icons are hidden from screen readers.'],
            ['Tags', 'Exam · proctored and Attempted are text, not colour only.'],
            ['Grid', 'A list of cards with a count heading (“Available to you, 24”).'],
            ['Loading', 'The grid is aria-busy; announce once when the cards arrive.'],
          ]}
        />
        <pre className={s.code}>{`<AssessmentCard
  id="as_13der"
  title="Coding Practice Test"
  subjects={['Data Structure']}  // first = primary
  iconKey="code"                 // from primary subject
  type="practice"                // 'practice' | 'exam'
  proctored={false}
  status="available"             // available | attempted | closed
  questions={6}
  minutes={30}
  opensAt={null}
  attempts={{ used: 0, allowed: 2 }}
  coverImageUrl={null}           // admin upload
  href="/assessment/as_13der"
/>`}</pre>
      </Section>

      <Section n="07" title="Tokens" intro="Component tokens map to semantic tokens, which map to primitives.">
        <div className={s.toks}>
          {(['min-width', 'radius', 'surface', 'ring-width', 'ring', 'ring-hover', 'shadow', 'shadow-hover', 'cover-height', 'cover-position', 'tag-offset', 'tag-radius', 'tag-bg', 'tag-text', 'tag-exam-bg', 'tag-exam-text', 'tag-attempted-bg', 'tag-attempted-text', 'tag-muted-bg', 'tag-muted-text', 'chip-size', 'chip-radius', 'chip-bg', 'icon-size', 'icon-stroke', 'body-padding-top', 'body-padding-x', 'body-gap', 'footer-padding-top', 'footer-padding-bottom', 'title-size', 'title-line-height', 'title-weight', 'title-color', 'title-lines', 'subject-size', 'subject-line-height', 'subject-color', 'meta-size', 'meta-color', 'meta-icon-color', 'meta-icon-size', 'meta-gap', 'meta-icon-gap', 'action-height', 'action-radius', 'action-border-width', 'action-color', 'action-hover-bg', 'action-ghost-color', 'action-ghost-border', 'action-size', 'action-weight', 'cover-muted-filter', 'focus-ring', 'focus-width', 'focus-offset', 'hover-duration', 'hover-easing', 'pressed-scale', 'grid-gap', 'skeleton-bg'] as const).map((k) => (
            <Tok key={k} path={`assessment-card.${k}` as TokenPath} />
          ))}
        </div>
      </Section>
    </div>
  );
}
