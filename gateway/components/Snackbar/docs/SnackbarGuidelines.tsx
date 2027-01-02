import { Fragment, type ReactNode } from 'react';
import { Toast, type ToastProps } from '../../Toast';
import t from '../../Toast/docs/ToastGuidelines.module.css';
import { Snackbar, type SnackbarProps } from '../Snackbar';
import s from './SnackbarGuidelines.module.css';

/* The Snackbar page, written from the PDF: same sections, numbers, wording and order. */

const Code = ({ children }: { children: ReactNode }) => <code className={t.code}>{children}</code>;
const New = () => <em className={t.new}>NEW</em>;
const noop = () => {};

function Section({ n, title, lead, children }: { n: string; title: string; lead?: ReactNode; children: ReactNode }) {
  return (
    <section className={t.section}>
      <header className={t.sectionHead}>
        <span className={t.num}>{n}</span>
        <h2 className={t.h2}>{title}</h2>
        {lead ? <p className={t.sub}>{lead}</p> : null}
      </header>
      {children}
    </section>
  );
}
const Table = ({ head, rows, className = '' }: { head: ReactNode[]; rows: ReactNode[][]; className?: string }) => (
  <div className={`${t.tableWrap} ${t.plain}`}>
    <table className={`${t.table} ${className}`}>
      <thead><tr>{head.map((h, i) => <th key={i}>{h}</th>)}</tr></thead>
      <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j} className={j === 0 ? t.strong : undefined}>{c}</td>)}</tr>)}</tbody>
    </table>
  </div>
);

const Bar = (p: SnackbarProps) => <Snackbar onDismiss={noop} {...p} />;
const Undo = (p: SnackbarProps) => <Bar onUndo={noop} {...p} />;
const T = (p: Partial<ToastProps> & { title: ReactNode }) => <Toast duration={null} onDismiss={noop} {...p} />;

/* ---------- 01 Anatomy ---------- */
const parts: [string, string][] = [
  ['Bar', 'Slate 900, radius 12, min 48 tall, 344–560 wide, padding 8 8 8 16, shadow-3.'],
  ['Icon', 'Optional green 400 check, only when the message alone could read as a question (“Assessment published”).'],
  ['Message', '14/20 medium, white: what they did, past tense. One line; a second 12/16 slate 300 line only for a count.'],
  ['Action', '14/20 medium, violet 200 (#C4AEFF, 9.6:1 on slate 900). Undo gets its arrow. One action, never two.'],
  ['Close', '32 icon button, slate 300. Left off only when the action ends it anyway (View drafts navigates away).'],
];
/* Leaders, placed from the bar's left edge. */
const B = (x: number) => `calc(50% - 271px + ${x}px)`;
function AnatomyFigure() {
  return (
    <div className={`${t.anatomy} ${t.dots} ${s.anatomy} ${s.still}`}>
      <div className={s.bar}><Bar message="Assessment published" icon action={{ label: 'Copy link' }} /></div>
      {([[1, 100, 0, 'slate 900 · r12 · min 48'], [3, 146, 74, '14/20 · 500 · white']] as const).map(([n, y, end, label]) => (
        <Fragment key={n}>
          <i className={t.aLeader} style={{ left: B(-324), width: 324 + end, top: y }} />
          <i className={t.aDot} style={{ left: B(end - 3), top: y - 3 }} />
          <span className={t.aPin} style={{ left: B(-346), top: y - 12 }}>{n}</span>
          <span className={t.aLabel} style={{ left: B(-345), top: y - 30 }}>{label}</span>
        </Fragment>
      ))}
      {([[2, 40, 104, 'green 400 · optional', 'r'], [4, 590, 94, 'violet 200 · 500', 'l'], [5, 697, 94, '32 · slate 300', 'r']] as const).map(([n, x, dot, label, side]) => (
        <Fragment key={n}>
          <i className={t.aLeaderV} style={{ left: B(x), top: 41, height: dot - 41 }} />
          <i className={t.aDot} style={{ left: B(x - 3), top: dot - 3 }} />
          <span className={t.aPin} style={{ left: B(x - 12), top: 17 }}>{n}</span>
          <span className={t.aLabel} style={side === 'l' ? { right: `calc(50% + 271px - ${x - 20}px)`, top: 21 } : { left: B(x + 18), top: 21 }}>{label}</span>
        </Fragment>
      ))}
      <p className={t.aCaption}>Shown at 1.6× · with the optional check icon and a next-step action. Purple = parts.</p>
    </div>
  );
}

/* ---------- 02 Toast or snackbar? ---------- */
const questions: [string, string, string][] = [
  ['1', 'Did the person’s own click cause this, just now?', 'Toast'],
  ['2', 'Can they undo it, or is there one obvious next step here?', 'Toast · success, short'],
  ['3', 'Is it still about the screen they’re on?', 'Toast with the action'],
];
const compare: ReactNode[][] = [
  ['Answers', 'What the system did, or something that happened in the background', 'What the person just did on this screen'],
  ['Leaves', 'On a timer: 5s, 8s with an action. Pauses on hover and focus. Errors stay.', 'When they act, close it, start another action, or leave the page. No timer.'],
  ['Look', 'White card, tone icon, shadow-3', 'Slate 900 bar, white text, violet 200 action'],
  ['Where', 'Bottom right of the page area; up to 3 stacked', 'Bottom centre of the page area; one at a time, a new one replaces it'],
  ['Action', 'Optional: View details, Review, Retry', 'Usually one: Undo, View, Open'],
  ['Tones', 'Success, info, warning, error, reward', 'None. Errors from the person’s action go inline, not in a snackbar'],
  ['Screen reader', 'Polite; errors assertive', 'Polite; focus does not move, F6 reaches it'],
];

/* ---------- 03 Contextual use ---------- */
type Kind = 'snack' | 'toastUse' | 'none';
const look = (node: ReactNode) => <div className={`${s.look} ${s.still}`}>{node}</div>;
const words = (text: string) => <span className={t.tiny}>{text}</span>;
const ctx: [string, string, Kind, ReactNode, string][] = [
  ['Question deleted', 'Snackbar', 'snack', look(<Undo message="Question deleted" />), 'Their action, reversible'],
  ['Tags added in bulk (Q11)', 'Snackbar', 'snack', look(<Undo message={<span className={s.oneLine}>Tags added to 5 questions</span>} />), 'Bulk change; Undo also Ctrl/⌘ Z'],
  ['Questions moved', 'Snackbar', 'snack', look(<Undo message="Moved 12 questions" />), 'Same'],
  ['Save draft clicked (Q09)', 'Snackbar', 'snack', look(<Bar message="Draft saved · 3 questions" action={{ label: 'View drafts' }} />), 'Next step on this screen'],
  ['Assessment published (Q12)', 'Snackbar', 'snack', look(<Bar icon message="Assessment published" action={{ label: 'Copy link' }} />), 'Next step: share'],
  ['Link copied', 'Toast · success', 'toastUse', look(<T title="Link copied" />), 'Their action, nothing to undo or do next'],
  ['Autosave in an editor', 'Neither', 'none', words('Status bar says “Saved”'), 'Happens constantly; a message would be noise'],
  ['Upload finished in the background (Q10)', 'Toast · success', 'toastUse', look(<T title="48 questions uploaded" detail="3 duplicates skipped" action={{ label: 'Review' }} />), 'Finished later, maybe on another page'],
  ['Check passed (13)', 'Toast · reward', 'toastUse', look(<T reward="+4" title="Check passed · 5 of 6" detail="Readiness 20% → 24%" />), 'The system scored it'],
  ['Plan updated by Genie', 'Toast · info', 'toastUse', look(<T tone="info" title="Plan updated for this week" action={{ label: 'See changes' }} />), 'Not their click'],
  ['Background save failed', 'Toast · error', 'toastUse', look(<T tone="error" title="Couldn’t save the draft" detail="Retrying when you’re online" action={{ label: 'Retry' }} />), 'Stays until fixed or closed'],
  ['Form field wrong', 'Neither', 'none', words('Inline error under the field'), 'Belongs to the field'],
  ['Delete 40 questions?', 'Neither', 'none', words('Confirm dialog'), 'A choice before acting, not after'],
  ['Live test opens in 5 min', 'Neither', 'none', words('Alert banner on the card'), 'Must stay visible until it starts'],
];

/* ---------- 04 Variants, 05 States ---------- */
const Card = ({ name, note, stage = '', children }: { name: string; note: string; stage?: string; children: ReactNode }) => (
  <div className={t.card}>
    <div className={`${s.stage} ${t.dots} ${s.still} ${stage}`}>{children}</div>
    <h3>{name}</h3>
    <p>{note}</p>
  </div>
);

/* ---------- 07 Placement ---------- */
const Lines = ({ widths }: { widths: string[] }) => <div className={s.lines}>{widths.map((w, i) => <i key={i} style={{ width: w }} />)}</div>;
const LINES = ['62%', '88%', '73%', '81%'];

/* ---------- 08 Usage ---------- */
const Usage = ({ ok, note, children }: { ok: boolean; note: string; children: ReactNode }) => (
  <div className={t.uCell}>
    <div className={t.uWell}><div className={t.doStage}><div className={`${s.use} ${s.still}`}>{children}</div></div></div>
    <div className={`${t.uRule} ${ok ? t.uDo : t.uDont}`} />
    <p className={`${t.foot} ${t.uNote}`}><b className={ok ? t.okText : t.noText}>{ok ? 'Do.' : 'Don’t.'}</b> {note}</p>
  </div>
);

/* ---------- 06 Behaviour, 09 Accessibility ---------- */
const behaviour: ReactNode[][] = [
  ['Leaves when', 'The person uses the action, closes it, does another action that makes a new snackbar, or leaves the page. No timer, so no one races Undo.'],
  ['After Undo', 'The bar changes to “Question restored” with no action, then leaves after 3s. The undone item reappears where it was.'],
  ['One at a time', 'A new snackbar replaces the old one (150ms cross-fade). The old change is kept; only its Undo goes.'],
  ['Placement', 'Bottom centre of the page area, 24 from the bottom; 24 above a sticky footer or bulk bar. Never over Genie. Under 768: full width minus 16, above the bottom bar.'],
  ['With a toast', 'Toasts stack at the bottom right, so the two never overlap.'],
  ['Never', 'For system news, rewards or background results (Toast), field errors (inline), or a choice before acting (dialog). A failed action shows its error where it happened, not in the bar.'],
  ['Motion', 'Enter 200ms rise 12 + fade (ease-enter), exit 150ms fade (ease-exit). Reduced motion: fade only.'],
];
const a11y: ReactNode[][] = [
  ['Region', <><Code>role=&quot;status&quot;</Code> inside the same polite “Notifications” region as toasts; the message and action name are read once.</>],
  ['Focus', 'Never takes focus. F6 (or Alt/Option T) moves focus to it; Esc closes it and returns focus to where they were.'],
  ['Undo', 'Ctrl/⌘ Z undoes while the bar shows, and the restored state is announced (“Question restored”).'],
  ['Timing', 'No timer, so WCAG 2.2.1 is met by design.'],
  ['Contrast', 'White on slate 900 17.9:1; violet 200 action 9.6:1; slate 300 close 12.0:1; focus ring violet 200 on slate 900.'],
  ['Target size', 'Action and close 32 high in a 48 bar; hit area extends to 44.'],
];

/* ---------- 10 Against Gateway foundations ---------- */
const notes: [string, string][] = [
  ['Used for every message', 'The QB shows the dark bar for uploads, errors and saves alike. Keep it for the person’s own actions; the rest become Toasts (48).'],
  ['Timer and green bar', 'The QB bar shrinks a green line over 3–6s. Snackbars have no timer; the line goes.'],
  ['Placement', 'Bottom centre of the page area, not full-width under the top bar.'],
  ['Weight 600', 'Message and action use 500.'],
  ['Action colour', 'The QB uses purple 500 on Ink (3.0:1). Violet 200 reads at 9.6:1.'],
];

/* ---------- 11 Tokens ---------- */
const Value = ({ hex }: { hex: string }) => <><i className={t.swatch} style={{ background: hex }} />{hex}</>;
const tokenGroups: { group: string; rows: ReactNode[][] }[] = [
  { group: 'Bar', rows: [
    ['Background', '--snackbar-bg', '--color-bg-inverse', '--slate-900', <Value hex="#0F172A" />],
    ['Radius · min height', <>--snackbar-radius · -min-h <New /></>, '--radius-12', '12 · 48', '12 · 48'],
    ['Width', <>--snackbar-min-w · -max-w <New /></>, '—', '344 · 560', '344–560'],
    ['Padding · gap', '--snackbar-pad · -gap', '--space-2 · --space-4 / --space-3', '8 8 8 16 · 12', '12'],
    ['Shadow', '--snackbar-shadow', '--shadow-3', '—', '—'],
  ] },
  { group: 'Content', rows: [
    ['Message', '--snackbar-text', '--color-text-inverse · 14/20 500', '--slate-0', <Value hex="#FFFFFF" />],
    ['Second line', '--snackbar-detail', <>--color-text-inverse-muted <New /></>, '--slate-300', <Value hex="#CBD5E1" />],
    ['Action', '--snackbar-action', <>--color-text-brand-inverse <New /></>, '--violet-200', <Value hex="#C4AEFF" />],
    ['Close', '--snackbar-close', '--color-text-inverse-muted', '--slate-300', <Value hex="#CBD5E1" />],
    ['Icon', '--snackbar-icon', <>--color-success-inverse <New /></>, '--green-400', <Value hex="#4ADE80" />],
  ] },
  { group: 'Placement & motion', rows: [
    ['Offset', '--snackbar-offset', '--space-6', '24', '24'],
    ['Enter · exit', '--snackbar-enter · -exit', '--dur-base · --ease-enter / 150 · --ease-exit', '200 · 150ms', '—'],
    ['After Undo', <>--snackbar-undone-duration <New /></>, '—', '3000ms', '3s'],
  ] },
];

export function SnackbarGuidelines() {
  return (
    <div className={t.page}>
      <header className={t.hero}>
        <p className={t.eyebrow}>Design system v1.1 · 02 Components · Gateway</p>
        <h1 className={t.title}>Snackbar</h1>
        <div className={t.heroRow}>
          <p className={t.lead}>The action-bound message. A dark bar at the bottom centre that answers what the person just did on this screen (deleted a question, added tags, saved a draft, published an assessment) and offers the one thing to do next: Undo, View, Copy link. It has no timer: it waits until they act, close it, start something else or leave. Its partner, the Toast (48), reports what the system did. Section 02 is the rule for choosing; 03 lists every SkillWiz case.</p>
          <p className={t.meta}>From boards Q02, Q09, Q11, Q12 · 16 Dec 2026 · Proposed</p>
        </div>
      </header>

      <Section n="01" title="Anatomy" lead="Five parts on one dark bar. It uses the inverse surface so it can never be mistaken for a toast or a card.">
        <AnatomyFigure />
        <ol className={s.legend5}>
          {parts.map(([title, body], i) => <li key={title}><span className={t.pnumLight}>{i + 1}</span><div><h3>{title}</h3><p>{body}</p></div></li>)}
        </ol>
      </Section>

      <Section n="02" title="Toast or snackbar?" lead="Three questions, in order. Ask them about every message before you draw it; most answer “no” at question 1.">
        <div className={t.qList}>
          {questions.map(([n, q, a]) => (
            <div key={n} className={t.qRow}><span className={t.qn}>{n}</span><span className={t.qq}>{q}</span><span className={t.qa}>No → <b>{a}</b></span></div>
          ))}
          <div className={t.qAll}><b>All yes → Snackbar.</b> Dark, bottom centre, one at a time, stays until acted on.</div>
        </div>
        <Table head={['', 'Toast · time-based', 'Snackbar · action-bound']} rows={compare} className={t.cmp} />
      </Section>

      <Section n="03" title="Contextual use" lead="Every message on the SkillWiz boards, and what it should be.">
        <Table
          className={t.ctxT}
          head={['Situation', 'Use', 'Looks like', 'Why']}
          rows={ctx.map(([situation, use, kind, node, why]) => [situation, <span className={t[kind]}>{use}</span>, node, why])}
        />
      </Section>

      <Section n="04" title="Variants" lead="Four forms of the same bar.">
        <div className={t.cards2x}>
          <Card name="Undo" note="The default. The change is already made; Undo puts it back. Also Ctrl/⌘ Z while the bar shows."><Undo message="Question deleted" /></Card>
          <Card name="Next step" note="Nothing to undo, but one obvious place to go. No close: going there ends it."><Bar message="Draft saved · 3 questions" action={{ label: 'View drafts' }} dismissible={false} /></Card>
          <Card name="With icon" note="Adds the check when the message could read as a question."><Bar icon message="Assessment published" action={{ label: 'Copy link' }} /></Card>
          <Card name="With count" note="Second line for where or how many, never a sentence."><Undo message="Moved 12 questions" detail="To Quantitative Aptitude › Number Series" /></Card>
        </div>
      </Section>

      <Section n="05" title="States" lead="One snackbar’s life.">
        <div className={t.cards5}>
          <Card name="Appearing" note="200ms rise 12 + fade" stage={s.small}><Undo message="Question deleted" forceState="entering" /></Card>
          <Card name="Showing" note="Waits; no timer" stage={s.small}><Undo message="Question deleted" /></Card>
          <Card name="Action focused" note="Enter undoes" stage={s.small}><Undo message="Question deleted" forceState="action-focus" /></Card>
          <Card name="Replaced" note="New action → 150ms cross-fade" stage={s.small}><Undo message="Question deleted" forceState="entering" /><Undo message="Tags added to 5 questions" /></Card>
          <Card name="Undone" note="Confirms in place, leaves after 3s" stage={s.small}><Undo message="Question deleted" undoneMessage="Question restored" forceState="undone" /></Card>
        </div>
      </Section>

      <Section n="06" title="Behaviour" lead="When it leaves, and what happens around it.">
        <Table head={['Rule', 'Detail']} rows={behaviour} />
      </Section>

      <Section n="07" title="Placement" lead="Bottom centre of the page area.">
        <div className={t.cards3x}>
          <div className={t.card}>
            <div className={`${s.scene} ${t.dots} ${s.still}`}>
              <div className={s.page}><Lines widths={LINES} /><div className={s.foot}><Undo message="Tags added to 5 questions" /></div></div>
            </div>
            <h3>Question Bank list · Q02</h3>
            <p>24 from the bottom, centred on the list.</p>
          </div>
          <div className={t.card}>
            <div className={`${s.scene} ${t.dots} ${s.still}`}>
              <div className={s.page}>
                <Lines widths={LINES} />
                <div className={s.foot}>
                  <Undo message="Moved 12 questions" />
                  <div className={s.bulk}><b>12 selected</b><span>Add tags · Move · ⋯</span><em>Create assessment</em></div>
                </div>
              </div>
            </div>
            <h3>Above the bulk bar · Q11</h3>
            <p>24 above the bulk action bar while it shows.</p>
          </div>
          <div className={t.card}>
            <div className={`${s.scene} ${t.dots} ${s.still}`}>
              <div className={s.phone}><Lines widths={['55%', '85%', '70%', '78%']} /><Undo message="Question deleted" /><div className={s.phoneBar} /></div>
            </div>
            <h3>Mobile</h3>
            <p>Full width minus 16, above the bottom bar.</p>
          </div>
        </div>
      </Section>

      <Section n="08" title="Usage guidelines" lead="Three do/don’t pairs.">
        <div className={t.usageGrid2}>
          <Usage ok note="Their action, with Undo, waiting for them."><Undo message="Tags added to 5 questions" /></Usage>
          <Usage ok={false} note="Their action as a timed toast: Undo can run out while they read."><T title="Tags added to 5 questions" onUndo={noop} progress={0.2} /></Usage>
          <Usage ok note="One action."><Undo message="Question deleted" /></Usage>
          <Usage ok={false} note="Three actions; nobody reads them in a bar."><Bar message="Question deleted" action={{ label: 'Undo · Edit · View' }} /></Usage>
          <Usage ok note="System news goes in a toast."><T reward="+4" title="Check passed · 5 of 6" detail="Readiness 20% → 24%" /></Usage>
          <Usage ok={false} note="System news in the dark bar looks like something they did, and waits for nothing."><Bar message="Check passed · 5 of 6" action={{ label: 'View details' }} /></Usage>
        </div>
      </Section>

      <Section n="09" title="Accessibility" lead="Screen reader, keyboard and timing.">
        <Table head={['Topic', 'Rule']} rows={a11y} />
      </Section>

      <Section n="10" title="Against Gateway foundations" lead="Where the Question Bank differs.">
        <div className={t.cards2n}>
          {notes.map(([title, body]) => <div key={title} className={`${t.note} ${t.warn} ${s.amber}`}><h3>{title}</h3><p>{body}</p></div>)}
        </div>
      </Section>

      <Section n="11" title="Tokens" lead="Component → semantic → primitive.">
        <div className={`${t.tableWrap} ${t.tableCard}`}>
          <table className={t.table}>
            <thead><tr>{['Property', 'Component token', 'Semantic token', 'Primitive', 'Value'].map((h) => <th key={h}>{h}</th>)}</tr></thead>
            <tbody>
              {tokenGroups.map((g) => (
                <Fragment key={g.group}>
                  <tr className={t.groupRow}><td colSpan={5}>{g.group.toUpperCase()}</td></tr>
                  {g.rows.map((r, i) => (
                    <tr key={`${g.group}-${i}`}>
                      <td>{r[0]}</td>
                      {r.slice(1).map((c, j) => <td key={j}><span className={t.mono}>{c}</span></td>)}
                    </tr>
                  ))}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
        <p className={t.foot}>Story IDs when built: <Code>gateway-components-snackbar--guidelines</Code>, <Code>--playground</Code>. Props: <Code>message</Code>, <Code>detail</Code>, <Code>action</Code> (label, onClick), <Code>onUndo</Code>, <Code>icon</Code>, <Code>dismissible</Code>. Inventory row A-P30.</p>
      </Section>
    </div>
  );
}
