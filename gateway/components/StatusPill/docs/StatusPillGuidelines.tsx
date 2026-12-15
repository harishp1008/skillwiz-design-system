import { Fragment, type ReactNode } from 'react';
import { StatusPill, Tag, type StatusPillSize, type StatusTone } from '../StatusPill';
import s from './StatusPillGuidelines.module.css';
import { StatusPillSpec } from './StatusPillSpec';

/* The Status pill page, written from the PDF: same sections, numbers, wording and order. */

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
const P = ({ tone, label, size }: { tone: StatusTone; label: string; size?: StatusPillSize }) => <StatusPill tone={tone} label={label} size={size} />;

/* ---------- 01 Anatomy ---------- */
const parts: { title: string; body: string }[] = [
  { title: 'Background', body: 'The tone’s 50 tint. Fixed by the tone; never chosen per screen. It is the cue the student learns.' },
  { title: 'Border', body: '1px of the tone’s 200. Keeps light tints from melting into a white card or a tinted row.' },
  { title: 'Indicator', body: 'A shape per tone: ring, dot, pulse, clock, check, alert, lock. Fixed by the tone, so the meaning survives without colour.' },
  { title: 'Label', body: '12/16 medium in the tone’s 700–800. The only part that changes with context: one to three words, sentence case.' },
];
function AnatomyFigure() {
  return (
    <div className={`${s.anatomy} ${s.dots}`}>
      <div className={s.aPill}><div className={s.zoom}><P tone="success" label="Attempted" /></div></div>
      {[
        { n: 3, y: 118, dx: 12, label: 'shape per tone · fixed' },
        { n: 2, y: 150, dx: 0, label: '1px tone 200 · fixed' },
        { n: 1, y: 182, dx: 12, label: 'tone 50 · fixed' },
      ].map((p) => (
        <Fragment key={p.n}>
          <i className={s.aLeader} style={{ left: 82, top: p.y, right: `calc(50% + ${199 - p.dx}px)` }} />
          <i className={s.aDot} style={{ left: `calc(50% - ${199 - p.dx + 3}px)`, top: p.y - 3 }} />
          <span className={s.aPin} style={{ left: 58, top: p.y - 12 }}>{p.n}</span>
          <span className={s.aLabel} style={{ left: 91, top: p.y - 20 }}>{p.label}</span>
        </Fragment>
      ))}
      <i className={s.aLeader} style={{ left: 'calc(50% + 199px)', top: 150, right: 82 }} />
      <i className={s.aDot} style={{ left: 'calc(50% + 196px)', top: 147 }} />
      <span className={s.aPin} style={{ right: 58, top: 138 }}>4</span>
      <span className={s.aLabel} style={{ right: 91, top: 130 }}>12/16 · 500 · from context</span>
      <p className={s.aCaption}>Shown at 4× · Done tone, md. Purple = parts. Fixed by the tone: 1, 2, 3. Changes with context: 4.</p>
    </div>
  );
}

/* ---------- 02 Tones ---------- */
const tones: { tone: StatusTone; name: string; body: string; can: string; labels: string[]; spec: string }[] = [
  { tone: 'neutral', name: 'Neutral', body: 'Nothing has happened yet. A plain fact, no action implied.', can: 'Can start whenever they like', labels: ['Not enrolled', 'Not attempted', 'Not measured yet', 'No attempts yet'], spec: 'bg #F1F5F9 · text #475569 · 6.92:1' },
  { tone: 'brand', name: 'Yours', body: 'It belongs to the student: chosen, assigned or part of their plan.', can: 'Has it; nothing urgent', labels: ['Enrolled', 'Active', 'Required by your college', 'In your plan'], spec: 'bg #F5F1FF · text #3A23B3 · 9.13:1' },
  { tone: 'live', name: 'Live', body: 'Happening right now and time-bound. The only solid pill.', can: 'Act now, or miss it', labels: ['Live now', 'Join open now', 'Ends in 38 min', 'Started'], spec: 'bg #5E27F5 · text #FFFFFF · 6.81:1' },
  { tone: 'progress', name: 'In progress', body: 'Started or waiting on something; not finished yet.', can: 'Come back to it', labels: ['In progress', 'Result pending', 'Opens today, 2:00 pm', 'Resume'], spec: 'bg #FFFBEB · text #92400E · 6.84:1' },
  { tone: 'success', name: 'Done', body: 'Finished, passed or on track.', can: 'Nothing to do; can revisit', labels: ['Completed', 'Attempted', 'On track', 'Placement-ready'], spec: 'bg #ECFDF5 · text #047857 · 5.21:1' },
  { tone: 'danger', name: 'Needs attention', body: 'Something is missing, missed or blocking progress.', can: 'Fix it to move on', labels: ['Missing', 'Missed', 'Overdue', 'System check failed'], spec: 'bg #FEF2F2 · text #B91C1C · 5.91:1' },
  { tone: 'ended', name: 'Closed', body: 'No longer available. Read-only from here.', can: 'Can look, can’t take', labels: ['Closed', 'Ended', 'No attempts left', 'Expired'], spec: 'bg #E2E8F0 · text #334155 · 8.40:1' },
];
const Swatch = ({ tone }: { tone: StatusTone }) => <i className={s.swatch} data-tone={tone} />;

/* ---------- 03 Same tone, different words ---------- */
const words: { situation: string; tone: StatusTone; name: string; cells: [string, string][] }[] = [
  { situation: 'Finished an assessment', tone: 'success', name: 'Done', cells: [['Attempted', 'Assessments list card'], ['Completed', 'Assessment detail header'], ['Finished', 'Attempted row, no attempts left']] },
  { situation: 'Waiting for something', tone: 'progress', name: 'In progress', cells: [['Opens today, 2:00 pm', 'Proctored exam, before the window'], ['Result pending', 'Submitted, being marked'], ['In progress', 'Left mid-test']] },
  { situation: 'Happening now', tone: 'live', name: 'Live', cells: [['Live now', 'College assessment'], ['Join open now', 'Proctored exam window'], ['Ends in 38 min', 'Detail page while open']] },
  { situation: 'Belongs to the student', tone: 'brand', name: 'Yours', cells: [['Enrolled', 'Detail, after enrolling'], ['Required by your college', 'College-set test'], ['Active', 'Plan phase']] },
  { situation: 'Blocking progress', tone: 'danger', name: 'Needs attention', cells: [['Missing', 'Career match step'], ['Missed', 'Live test not taken'], ['System check failed', 'Proctor check']] },
];

/* ---------- 04 Sizes & variants ---------- */
const sizes: { size: StatusPillSize; name: string; label: string; indicator: string; padding: string; use: string }[] = [
  { size: 'sm', name: 'SM · 20', label: '11/16 · 500', indicator: '6px dot · 10px icon', padding: '0 8', use: 'Dense rows, table cells, popover items' },
  { size: 'md', name: 'MD · 24', label: '12/16 · 500', indicator: '6px dot · 12px icon', padding: '0 10', use: 'Default: cards, list rows, step headers' },
  { size: 'lg', name: 'LG · 28', label: '13/16 · 500', indicator: '8px dot · 14px icon', padding: '0 12', use: 'Page and detail headers, the state legend' },
];
const preview: [StatusTone, string][] = [['neutral', 'Not enrolled'], ['live', 'Live now'], ['success', 'Completed'], ['danger', 'Missing']];

/* ---------- 05 Choosing a tone ---------- */
const questions: { q: string; yes: boolean; tone: StatusTone; label: string }[] = [
  { q: 'Is it happening right now, and will it end?', yes: true, tone: 'live', label: 'Live' },
  { q: 'Is something missing, missed or blocking?', yes: true, tone: 'danger', label: 'Needs attention' },
  { q: 'Is it no longer available?', yes: true, tone: 'ended', label: 'Closed' },
  { q: 'Has it started, or is it waiting on something?', yes: true, tone: 'progress', label: 'In progress' },
  { q: 'Is it finished, passed or on track?', yes: true, tone: 'success', label: 'Done' },
  { q: 'Is it the student’s: chosen, assigned, in their plan?', yes: true, tone: 'brand', label: 'Yours' },
  { q: 'None of these: just a fact', yes: false, tone: 'neutral', label: 'Neutral' },
];

/* ---------- 06 In context ---------- */
const Card = ({ top, title, meta }: { top: ReactNode; title: string; meta: string }) => (
  <div className={s.mCard}>
    <div className={s.mTop}>{top}</div>
    <h3 className={s.mTitle}>{title}</h3>
    <p className={s.mMeta}>{meta}</p>
  </div>
);
const Ctx = ({ title, body, children }: { title: string; body: string; children: ReactNode }) => (
  <div className={s.ctx}>
    <Stage cls={s.ctxStage}>{children}</Stage>
    <h3 className={s.ctxTitle}>{title}</h3>
    <p className={s.ctxBody}>{body}</p>
  </div>
);

/* ---------- 07 Usage ---------- */
const Usage = ({ ok, note, children }: { ok: boolean; note: ReactNode; children: ReactNode }) => (
  <div className={s.uCell}>
    <div className={s.uWell}>{children}</div>
    <div className={`${s.uRule} ${ok ? s.uDo : s.uDont}`} />
    <p className={`${s.foot} ${s.uNote}`}><b className={ok ? s.okText : s.noText}>{ok ? 'Do.' : 'Don’t.'}</b> {note}</p>
  </div>
);

/* ---------- 08 Accessibility ---------- */
const a11y: [string, ReactNode][] = [
  ['Element', <>A <Code>&lt;span&gt;</Code>, not a button: pills don’t do anything. If tapping a status should open something, the card or row is the link.</>],
  ['Name', <>The label is read as is. Where the tone adds meaning the words don’t (“Opens today”), add a hidden prefix: <Code>&lt;span class=&quot;sr-only&quot;&gt;Status: &lt;/span&gt;</Code>.</>],
  ['Not colour alone', 'Every tone has its own indicator shape (ring, dot, pulse, clock, check, alert, lock), and every label is words. Greyscale still reads.'],
  ['Contrast', 'Label on tint: Neutral 6.92, Yours 9.13, Live 6.81, In progress 6.84, Done 5.21, Needs attention 5.91, Closed 8.40 (all ≥ 4.5). Indicators ≥ 3:1 on their tint.'],
  ['Live updates', <>When a pill changes on screen (Opens → Live now), announce it once with <Code>aria-live=&quot;polite&quot;</Code> on the card, not on every pill.</>],
  ['Motion', 'The Live pulse breathes at 2s, without reduced motion only. Nothing else moves.'],
  ['Truncation', 'Never. Labels are short by rule; if a translation runs long, the pill wraps to its own line, not an ellipsis.'],
];

/* ---------- 09 Against Gateway foundations ---------- */
type Old = { cls: string; label: string; dot?: boolean };
const against: { label: string; boards: string; old: Old; to: ReactNode; note: string }[] = [
  { label: 'Attempted · Finished · Completed · Placement-ready', boards: '17, 17a, 17c, 19', old: { cls: 'oGreen', label: 'Attempted' }, to: <P tone="success" label="Done" />, note: 'Already the Done tone. Weight 600 → 500, add the check.' },
  { label: 'Finished (no attempts left)', boards: '17a', old: { cls: 'oGrey', label: 'Finished' }, to: <P tone="success" label="Done" />, note: 'Grey here, green on 17c. Same meaning → Done tone.' },
  { label: 'Exam · proctored', boards: '17–17c', old: { cls: 'oBlack', label: 'Exam · proctored' }, to: <Tag label="Tag" />, note: 'A type, not a status → Tag. No dark fill needed.' },
  { label: 'Closed', boards: '19', old: { cls: 'oBlack', label: 'Closed' }, to: <P tone="ended" label="Closed" />, note: 'Same fill as the exam type today → Closed tone with a lock.' },
  { label: 'Live now · Join open now', boards: '17b, 17c', old: { cls: 'oLive', label: 'Live now', dot: true }, to: <P tone="live" label="Live" />, note: 'Already solid with a pulse; #5B47FF → purple 500.' },
  { label: 'Required', boards: '17c', old: { cls: 'oLav', label: 'Required' }, to: <P tone="brand" label="Yours" />, note: 'Already the Yours tone; add the dot.' },
  { label: 'Enrolled', boards: '19', old: { cls: 'oLav', label: 'Enrolled', dot: true }, to: <P tone="brand" label="Yours" />, note: 'Matches; text 4114AF → violet 800.' },
  { label: 'Active (plan)', boards: '07', old: { cls: 'oBlue', label: 'Active' }, to: <P tone="brand" label="Yours" />, note: '#D4DAFF isn’t on the ramp → Yours tint.' },
  { label: 'In progress', boards: '14, 19', old: { cls: 'oOrange', label: 'In progress', dot: true }, to: <P tone="progress" label="In progress" />, note: 'Board 14 has it violet and uppercase, board 19 orange. One tone: amber.' },
  { label: 'Opens today, 2:00 pm', boards: '17b', old: { cls: 'oAmber', label: 'Opens today, 2:00 pm' }, to: <P tone="progress" label="In progress" />, note: 'Matches; text B45309 (4.73) → 92400E (6.84), add the clock.' },
  { label: 'Not enrolled · Not attempted', boards: '19, 20', old: { cls: 'oWhite', label: 'Not attempted' }, to: <P tone="neutral" label="Neutral" />, note: 'White on 20 and slate on 19 → Neutral tone with a ring.' },
  { label: 'Missing', boards: 'Placements step 1', old: { cls: 'oRed', label: 'Missing' }, to: <P tone="danger" label="Needs attention" />, note: 'Matches; add the alert icon and border.' },
  { label: 'On track', boards: '07', old: { cls: 'oGreen100', label: 'On track' }, to: <P tone="success" label="Done" />, note: 'Green 100 here vs green 50 elsewhere → Done tint.' },
];

/* ---------- 10 Tokens ---------- */
const tokenGroups: { group: string; rows: ReactNode[][] }[] = [
  {
    group: 'Per tone (one set each: neutral, brand, live, progress, success, danger, ended)',
    rows: [
      ['Neutral', <>--color-tone-neutral-bg · -border · -fg · -indicator <New /></>, '—', '--slate-100 · 200 · 600', '#F1F5F9 · #E2E8F0 · #475569'],
      ['Yours', <>--color-tone-brand-bg · -border · -fg · -indicator <New /></>, '—', '--purple-50 · --violet-100 · 800', '#F5F1FF · #DEDAFF · #3A23B3'],
      ['Live', <>--color-tone-live-bg · -border · -fg · -indicator <New /></>, '—', '--purple-500 · 500 · --slate-0', '#5E27F5 · #5E27F5 · #FFFFFF'],
      ['In progress', <>--color-tone-progress-bg · -border · -fg · -indicator <New /></>, '—', '--amber-25 · 150 · 800', '#FFFBEB · #FDE68A · #92400E'],
      ['Done', <>--color-tone-success-bg · -border · -fg · -indicator <New /></>, '—', '--green-50 · 200 · 700', '#ECFDF5 · #A7F3D0 · #047857'],
      ['Needs attention', <>--color-tone-danger-bg · -border · -fg · -indicator <New /></>, '—', '--red-50 · 200 · 700', '#FEF2F2 · #FECACA · #B91C1C'],
      ['Closed', <>--color-tone-ended-bg · -border · -fg · -indicator <New /></>, '—', '--slate-200 · 300 · 700', '#E2E8F0 · #CBD5E1 · #334155'],
    ],
  },
  {
    group: 'Shape & type',
    rows: [
      ['Height · sm / md / lg', <>--statuspill-height-* <New /></>, '--size-status-pill-*', '--size-20 · 24 · 28', '20 · 24 · 28'],
      ['Padding', '--statuspill-px-*', '--space-status-pill-px-*', '--space-2 · 2-5 · 3', '8 · 10 · 12'],
      ['Radius', '--statuspill-radius', '--radius-rounded', '--radius-pill', '999px'],
      ['Label', '--statuspill-font-size-* · -line-height-* · -weight-*', '--type-status-pill-*', '--font-size-11 · 12 · 13', '500 · line-height 16'],
      ['Indicator', '--statuspill-dot-* · -icon-*', '--size-status-pill-dot-* · -icon-*', '--size-6 · 8 · 10 · 12 · 14', 'dot · icon'],
      ['Border', '--statuspill-border-width', '—', '1px', '1px'],
      ['Live pulse', '--statuspill-pulse', <>--motion-duration-ambient <New /></>, '--duration-2000', '2s · reduced motion: off'],
    ],
  },
  {
    group: 'Tag (not a status)',
    rows: [['Tag', '--statuspill-tag-bg · -border · -fg · -radius', '--color-bg-surface · --color-border-subtle · --color-text-secondary · --radius-badge', '--slate-0 · 200 · 600', '#FFFFFF · radius 6']],
  },
];

export function StatusPillGuidelines() {
  return (
    <div className={s.page}>
      <header className={s.hero}>
        <p className={s.eyebrow}>Design system v1.1 · 02 Components · Gateway</p>
        <h1 className={s.title}>Status pill</h1>
        <div className={s.heroRow}>
          <p className={s.lead}>Seven tones, any label. The words change with the screen (“Attempted” on a card, “Completed” in a header, “On track” on a plan), but the background never does: each tone means one thing everywhere, so a student learns the colour once and reads every pill at a glance.</p>
          <p className={s.meta}>From boards 07, 12, 14, 17–21 · 15 Dec 2026 · Proposed</p>
        </div>
      </header>

      <Section n="01" title="Anatomy" lead="Three parts belong to the tone and never change. One part, the label, is the screen’s to write.">
        <AnatomyFigure />
        <ol className={s.legend4}>
          {parts.map((p, i) => <li key={p.title}><span className={s.pnumLight}>{i + 1}</span><div><h3>{p.title}</h3><p>{p.body}</p></div></li>)}
        </ol>
      </Section>

      <Section n="02" title="Tones" lead="Seven backgrounds, each with one meaning. These are fixed; the labels under each are examples of what screens write on them.">
        <div className={s.cards4}>
          {tones.map((t) => (
            <div key={t.tone} className={s.tCard}>
              <div className={s.tHead}><h3>{t.name}</h3><Swatch tone={t.tone} /></div>
              <p className={s.tBody}>{t.body}</p>
              <p className={s.tCan}>Student can: <b>{t.can}</b></p>
              <div className={s.tPills}>{t.labels.map((l) => <P key={l} tone={t.tone} label={l} size="sm" />)}</div>
              <p className={s.tSpec}>{t.spec}</p>
            </div>
          ))}
          <div className={`${s.tCard} ${s.rule}`}>
            <h3>The rule</h3>
            <p>Pick the tone by <b>what the student can do</b>, then write the label for <b>the screen they’re on</b>.</p>
            <p className={s.ruleBody}>The four labels on each card share one background because they mean the same thing. Two pills that look alike always mean alike; a different meaning always gets a different tone.</p>
          </div>
        </div>
      </Section>

      <Section n="03" title="Same tone, different words" lead="The background answers “what kind of thing is this?”; the label answers “what exactly, here?”.">
        <div className={`${s.tableWrap} ${s.plain}`}>
          <table className={s.table}>
            <thead><tr>{['Situation', 'Tone', 'Context 1', 'Context 2', 'Context 3'].map((h) => <th key={h}>{h}</th>)}</tr></thead>
            <tbody>
              {words.map((w) => (
                <tr key={w.situation}>
                  <td className={s.strong}>{w.situation}</td>
                  <td><span className={s.toneCell}><Swatch tone={w.tone} />{w.name}</span></td>
                  {w.cells.map(([l, c]) => <td key={l}><P tone={w.tone} label={l} /><span className={s.cap}>{c}</span></td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section n="04" title="Sizes & variants" lead="Three sizes, one shape. Subtle for every tone, solid for Live alone. Categories are tags, not status pills.">
        <div className={`${s.tableWrap} ${s.plain}`}>
          <table className={s.table}>
            <thead><tr>{['Size', 'Preview', 'Label', 'Indicator', 'Padding', 'Use'].map((h) => <th key={h}>{h}</th>)}</tr></thead>
            <tbody>
              {sizes.map((z) => (
                <tr key={z.size}>
                  <td className={s.strong}>{z.name}</td>
                  <td><span className={s.row}>{preview.map(([t, l]) => <P key={l} tone={t} label={l} size={z.size} />)}</span></td>
                  <td>{z.label}</td><td>{z.indicator}</td><td>{z.padding}</td><td>{z.use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className={s.cards3}>
          <div className={s.vCard}><h3>Subtle (default)</h3><span className={s.row}><P tone="brand" label="Enrolled" /><P tone="progress" label="In progress" /><P tone="success" label="Completed" /></span><p>Tint, border and indicator. Every tone except Live.</p></div>
          <div className={s.vCard}><h3>Solid (Live only)</h3><span className={s.row}><P tone="live" label="Live now" /><P tone="live" label="Join open now" /></span><p>Filled purple 500 with a white pulse. Reserved so “now” is the loudest thing on any screen.</p></div>
          <div className={s.vCard}><h3>Not a status: Tag</h3><span className={s.row}><Tag label="Practice" /><Tag label="Exam · proctored" /><Tag label="Project" /></span><p>Types and categories don’t change over time, so they use a white tag (radius 6, no indicator), never a tone.</p></div>
        </div>
      </Section>

      <Section n="05" title="Choosing a tone" lead="Seven questions, asked in order. The first yes is the tone.">
        <ol className={s.questions}>
          {questions.map((q, i) => (
            <li key={q.q}>
              <span className={s.qn}>{i + 1}</span>
              <span className={s.qt}>{q.q}</span>
              <span className={s.qa}>{q.yes ? 'Yes →' : '→'}</span>
              <span className={s.qp}><P tone={q.tone} label={q.label} /></span>
            </li>
          ))}
        </ol>
        <p className={s.foot}>Ask in this order and stop at the first yes. A live college test that is also required is Live: the more urgent meaning wins, and “Required” goes in a second pill only if the screen needs both.</p>
      </Section>

      <Section n="06" title="In context" lead="How tones and labels combine on real Gateway cards.">
        <div className={s.cards2}>
          <Ctx title="Live college test · board 17c" body="Live wins the first pill; Required is a second, quieter fact.">
            <Card top={<><P tone="live" label="Live now" /><P tone="brand" label="Required by your college" /></>} title="Aptitude mid-term" meta="Quantitative Aptitude · 20 questions · 40 min" />
          </Ctx>
          <Ctx title="Proctored exam before its window · 17b" body="The type is a tag; the status is the amber “waiting” tone with the opening time as its label.">
            <Card top={<><Tag label="Exam · proctored" /><P tone="progress" label="Opens today, 2:00 pm" /></>} title="Java final" meta="Basic Coding · 30 questions · 60 min" />
          </Ctx>
          <Ctx title="Attempted practice · 17a" body="Done tone, labelled for a list card.">
            <Card top={<><Tag label="Practice" /><P tone="success" label="Attempted" /></>} title="Aptitude practice set 1" meta="Best 9 / 13 · 1 attempt left" />
          </Ctx>
          <Ctx title="Plan phases · board 12 (proposal)" body="SM pills in a list: four tones, four meanings, scannable down the column.">
            <div className={s.mList}>
              {([['Phase 1 · Python foundations', 'success', 'Done'], ['Phase 2 · Data structures', 'brand', 'Active'], ['Phase 3 · Projects', 'neutral', 'Not started'], ['Checkpoint 1', 'danger', 'Overdue']] as [string, StatusTone, string][]).map(([t, tone, l]) => (
                <div key={t} className={s.mRow}><span>{t}</span><P tone={tone} label={l} size="sm" /></div>
              ))}
            </div>
          </Ctx>
        </div>
      </Section>

      <Section n="07" title="Usage guidelines" lead="Five do/don’t pairs from the Assessment and Plan screens.">
        <div className={s.usageGrid}>
          <Usage ok note="Same meaning, same tone, whatever the label."><span className={s.row}><P tone="success" label="Finished" /><P tone="success" label="Attempted" /></span></Usage>
          <Usage ok={false} note="“Finished” in green on one card and grey on the next (17a)."><span className={s.row}><span className={s.oGreenPlain}>Finished</span><span className={s.oGreyPlain}>Finished</span></span></Usage>
          <Usage ok note="Type as a tag, status as a tone."><span className={s.row}><Tag label="Exam · proctored" /><P tone="ended" label="Closed" /></span></Usage>
          <Usage ok={false} note="One dark fill for a type and a status (17, 19)."><span className={s.row}><span className={s.darkPill}>Exam · proctored</span><span className={s.darkPill}>Closed</span></span></Usage>
          <Usage ok note="One solid pill, for things happening now."><P tone="live" label="Live now" /></Usage>
          <Usage ok={false} note="Solid for everything that feels important."><span className={s.row}><span className={s.solidPill}>Live now</span><span className={s.solidPill}>Required</span></span></Usage>
          <Usage ok note="Indicator + words: readable without colour."><span className={s.row}><P tone="danger" label="Missing" /><P tone="success" label="On track" /></span></Usage>
          <Usage ok={false} note="Coloured dots with no words."><span className={s.row}><i className={s.badDotRed} /><i className={s.badDotGreen} /></span></Usage>
          <Usage ok note="Short, specific labels."><P tone="progress" label="Result pending" /></Usage>
          <Usage ok={false} note="A sentence in a pill; put it in the card text."><P tone="progress" label="Your result will be available after evaluation" /></Usage>
        </div>
      </Section>

      <Section n="08" title="Accessibility" lead="Screen reader, colour, motion.">
        <div className={`${s.tableWrap} ${s.plain}`}>
          <table className={s.table}>
            <thead><tr><th>Topic</th><th>Rule</th></tr></thead>
            <tbody>{a11y.map(([t, r]) => <tr key={t}><td className={s.strong}>{t}</td><td>{r}</td></tr>)}</tbody>
          </table>
        </div>
      </Section>

      <Section n="09" title="Against Gateway foundations" lead="Every status-like pill on the canvas today, and the tone it moves to. Labels stay as they are; only the background and indicator change.">
        <div className={`${s.tableWrap} ${s.plain}`}>
          <table className={s.table}>
            <thead><tr>{['Label', 'Boards', 'Today', 'Moves to', 'Note'].map((h) => <th key={h}>{h}</th>)}</tr></thead>
            <tbody>
              {against.map((r) => (
                <tr key={r.label}>
                  <td className={s.strong}>{r.label}</td>
                  <td>{r.boards}</td>
                  <td><span className={`${s.oldPill} ${s[r.old.cls]}`}>{r.old.dot ? <i className={s.oldDot} /> : null}{r.old.label}</span></td>
                  <td>{r.to}</td>
                  <td>{r.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section n="10" title="Tokens" lead={<>Component → semantic → primitive. The seven status sets are new semantic tokens that every component showing state can share (Stepper, cards, Plan).</>}>
        <div className={`${s.tableWrap} ${s.tableCard}`}>
          <table className={s.table}>
            <thead><tr>{['Property', 'Component token', 'Semantic token', 'Primitive', 'Value'].map((h) => <th key={h}>{h}</th>)}</tr></thead>
            <tbody>
              {tokenGroups.map((g) => (
                <Fragment key={g.group}>
                  <tr className={s.groupRow}><td colSpan={5}>{g.group.toUpperCase()}</td></tr>
                  {g.rows.map((r, i) => (
                    <tr key={`${g.group}-${i}`}>
                      <td>{r[0]}</td>
                      <td><span className={s.mono}>{r[1]}</span></td>
                      <td><span className={s.mono}>{r[2]}</span></td>
                      <td><span className={s.mono}>{r[3]}</span></td>
                      <td className={s.mono}>{r[4]}</td>
                    </tr>
                  ))}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
        <p className={s.foot}>Story IDs when built: <Code>gateway-components-status-pill--guidelines</Code>, <Code>--playground</Code>. Props: <Code>tone</Code> (one of seven), <Code>label</Code> (free text), <Code>size</Code> (sm · md · lg). Inventory row A-P06.</p>
      </Section>
      <Section n="11" title="Spec for code" lead="Machine-readable version of this page. Engineers and code assistants read this first: where the source is, copy-paste code, and every prop."><StatusPillSpec /></Section>
    </div>
  );
}
