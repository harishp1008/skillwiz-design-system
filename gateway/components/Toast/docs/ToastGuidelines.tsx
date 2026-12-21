import { Fragment, type ReactNode } from 'react';
import { Button } from '../../Button';
import { Toast, ToastRegion, type ToastProps } from '../Toast';
import s from './ToastGuidelines.module.css';
import { ToastSpec } from './ToastSpec';

/* The Toast page, written from the PDF: same sections, numbers, wording and order. */

const Code = ({ children }: { children: ReactNode }) => <code className={s.code}>{children}</code>;
const New = () => <em className={s.new}>NEW</em>;
const noop = () => {};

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
const Note = ({ title, children }: { title: string; children: ReactNode }) => (
  <div className={`${s.note} ${s.warn}`}><h3>{title}</h3><p>{children}</p></div>
);
const Usage = ({ ok, note, children }: { ok: boolean; note: ReactNode; children: ReactNode }) => (
  <div className={s.uCell}>
    <div className={s.uWell}><div className={s.doStage}><div className={s.fit400}>{children}</div></div></div>
    <div className={`${s.uRule} ${ok ? s.uDo : s.uDont}`} />
    <p className={`${s.foot} ${s.uNote}`}><b className={ok ? s.okText : s.noText}>{ok ? 'Do.' : 'Don’t.'}</b> {note}</p>
  </div>
);
const T = (p: Partial<ToastProps> & { title: ReactNode }) => <Toast duration={null} onDismiss={noop} {...p} />;
const Fit = ({ children }: { children: ReactNode }) => <div className={s.fit}>{children}</div>;
const Card = ({ name, note, stage, children }: { name: string; note: ReactNode; stage?: string; children: ReactNode }) => (
  <div className={s.card}>
    <div className={`${s.stage} ${s.dots} ${s.stageS} ${stage ?? ''}`}>{children}</div>
    <h3>{name}</h3>
    <p>{note}</p>
  </div>
);

/* ---------- 01 Anatomy ---------- */
const parts: { title: string; body: string }[] = [
  { title: 'Container', body: '400 wide (320–440), radius 14, padding 12 12 12 14, 1px slate 200, shadow-3.' },
  { title: 'Tone icon', body: '32 circle, tone tint with a 16 icon. Says success, info, warning or error without colour alone.' },
  { title: 'Message', body: '14/20 medium: what happened, in past tense. Optional 12/16 detail line under it.' },
  { title: 'Action', body: 'One text button, purple 500: View details, Review, Undo. Never two.' },
  { title: 'Dismiss', body: '32 icon button, slate 600. Always there, so no toast traps attention.' },
  { title: 'Timer bar', body: 'Optional 3px purple 500 line that shrinks with the time left. Only on a toast with Undo (background jobs), where time matters.' },
];
type Pin = { n: number; kind: 'l' | 't' | 'r'; y: number; x?: number; dotY?: number; label: string; labelSide?: 'l' | 'r' };
/* The toast is 640 wide at 1.6x, centred, 110px from the top. x is how far in from its left edge. */
const pins: Pin[] = [
  { n: 1, kind: 'l', y: 128, label: '400 · r14 · shadow-3' },
  { n: 3, kind: 'l', y: 172, label: '14/20 · 500 + 12/16' },
  { n: 2, kind: 't', y: 36, x: 50, dotY: 136, label: '32 · tone tint', labelSide: 'r' },
  { n: 4, kind: 't', y: 36, x: 485, dotY: 135, label: 'one action', labelSide: 'l' },
  { n: 5, kind: 't', y: 36, x: 596, dotY: 135, label: '32', labelSide: 'r' },
  { n: 6, kind: 'r', y: 200, label: '3 · purple 500' },
];
function AnatomyFigure() {
  return (
    <div className={`${s.anatomy} ${s.dots}`}>
      <div className={s.aField}>
        <div className={s.zoomT}>
          <Toast tone="success" title="Auto-tagged 48 questions" detail="From your upload · TCS NQT" onUndo={noop} duration={null} progress={0.62} />
        </div>
      </div>
      {pins.map((p) => (
        <Fragment key={p.n}>
          {p.kind === 'l' ? (
            <>
              <i className={s.aLeader} style={{ left: 52, top: p.y, right: 'calc(50% + 320px)' }} />
              <span className={s.aPin} style={{ left: 28, top: p.y - 12 }}>{p.n}</span>
              <span className={s.aLabel} style={{ left: 28, top: p.y - 30 }}>{p.label}</span>
            </>
          ) : p.kind === 'r' ? (
            <>
              <i className={s.aLeader} style={{ right: 52, top: p.y, left: 'calc(50% + 320px)' }} />
              <span className={s.aPin} style={{ right: 28, top: p.y - 12 }}>{p.n}</span>
              <span className={s.aLabel} style={{ right: 28, top: p.y - 30 }}>{p.label}</span>
            </>
          ) : (
            <>
              <i className={s.aLeaderV} style={{ left: `calc(50% - 320px + ${p.x}px)`, top: p.y + 12, height: (p.dotY ?? 0) - p.y - 12 }} />
              <i className={s.aDot} style={{ left: `calc(50% - 320px + ${p.x}px - 3px)`, top: (p.dotY ?? 0) - 3 }} />
              <span className={s.aPin} style={{ left: `calc(50% - 320px + ${p.x}px - 12px)`, top: p.y - 12 }}>{p.n}</span>
              <span className={s.aLabel} style={p.labelSide === 'l' ? { right: `calc(50% + 320px - ${p.x}px + 22px)`, top: p.y - 8 } : { left: `calc(50% - 320px + ${p.x}px + 22px)`, top: p.y - 8 }}>{p.label}</span>
            </>
          )}
        </Fragment>
      ))}
      <p className={s.aCaption}>Shown at 1.6× · success toast with Undo for a background job, 62% of its time left. Purple = parts.</p>
    </div>
  );
}

/* ---------- 02 Toast or snackbar? ---------- */
const questions: [string, string, string][] = [
  ['1', 'Did the person’s own click cause this, just now?', 'Toast'],
  ['2', 'Can they undo it, or is there one obvious next step here?', 'Toast · success, short'],
  ['3', 'Is it still about the screen they’re on?', 'Toast with the action'],
];
const compare: [string, string, string][] = [
  ['Answers', 'What the system did, or something that happened in the background', 'What the person just did on this screen'],
  ['Leaves', 'On a timer: 5s, 8s with an action. Pauses on hover and focus. Errors stay.', 'When they act, close it, start another action, or leave the page. No timer.'],
  ['Look', 'White card, tone icon, shadow-3', 'Slate 900 bar, white text, violet 200 action'],
  ['Where', 'Bottom right of the page area; up to 3 stacked', 'Bottom centre of the page area; one at a time, a new one replaces it'],
  ['Action', 'Optional: View details, Review, Retry', 'Usually one: Undo, View, Open'],
  ['Tones', 'Success, info, warning, error, reward', 'None. Errors from the person’s action go inline, not in a snackbar'],
  ['Screen reader', 'Polite; errors assertive', 'Polite; focus does not move, F6 reaches it'],
];

/* ---------- 03 Contextual use ---------- */
type Ctx = { situation: string; use: string; kind: 'snack' | 'toast' | 'none'; look: ReactNode; why: string };
const snackLook = <span className={s.tiny}>Not a toast · see 49 Snackbar</span>;
const ctx: Ctx[] = [
  { situation: 'Question deleted', use: 'Snackbar', kind: 'snack', look: snackLook, why: 'Their action, reversible' },
  { situation: 'Tags added in bulk (Q11)', use: 'Snackbar', kind: 'snack', look: snackLook, why: 'Bulk change; Undo also Ctrl/⌘ Z' },
  { situation: 'Questions moved', use: 'Snackbar', kind: 'snack', look: snackLook, why: 'Same' },
  { situation: 'Save draft clicked (Q09)', use: 'Snackbar', kind: 'snack', look: snackLook, why: 'Next step on this screen' },
  { situation: 'Assessment published (Q12)', use: 'Snackbar', kind: 'snack', look: snackLook, why: 'Next step: share' },
  { situation: 'Link copied', use: 'Toast · success', kind: 'toast', look: <Fit><T title="Link copied" /></Fit>, why: 'Their action, nothing to undo or do next' },
  { situation: 'Autosave in an editor', use: 'Neither', kind: 'none', look: <span className={s.tiny}>Status bar says “Saved”</span>, why: 'Happens constantly; a message would be noise' },
  { situation: 'Upload finished in the background (Q10)', use: 'Toast · success', kind: 'toast', look: <Fit><T title="48 questions uploaded" detail="3 duplicates skipped" action={{ label: 'Review' }} /></Fit>, why: 'Finished later, maybe on another page' },
  { situation: 'Check passed (13)', use: 'Toast · reward', kind: 'toast', look: <Fit><T reward="+4" title="Check passed · 5 of 6" detail="Readiness 20% → 24%" /></Fit>, why: 'The system scored it' },
  { situation: 'Plan updated by Genie', use: 'Toast · info', kind: 'toast', look: <Fit><T tone="info" title="Plan updated for this week" action={{ label: 'See changes' }} /></Fit>, why: 'Not their click' },
  { situation: 'Background save failed', use: 'Toast · error', kind: 'toast', look: <Fit><T tone="error" title="Couldn’t save the draft" detail="Retrying when you’re online" action={{ label: 'Retry' }} /></Fit>, why: 'Stays until fixed or closed' },
  { situation: 'Form field wrong', use: 'Neither', kind: 'none', look: <span className={s.tiny}>Inline error under the field</span>, why: 'Belongs to the field' },
  { situation: 'Delete 40 questions?', use: 'Neither', kind: 'none', look: <span className={s.tiny}>Confirm dialog</span>, why: 'A choice before acting, not after' },
  { situation: 'Live test opens in 5 min', use: 'Neither', kind: 'none', look: <span className={s.tiny}>Alert banner on the card</span>, why: 'Must stay visible until it starts' },
];

/* ---------- 06 Behaviour ---------- */
const behaviour: [string, string][] = [
  ['Timing', '5s for a message, 8s with an action or Undo. Errors stay until dismissed. The clock pauses while the pointer is over the toast or focus is inside it, and while the tab is hidden.'],
  ['Stacking', 'At most 3, newest at the bottom, 8 apart. A fourth pushes the oldest out. The same message again replaces the old one and restarts its clock.'],
  ['Placement', 'Bottom right, 24 from the edges of the page area (not over Genie). Above a sticky footer: 24 above it. Under 768: bottom, full width minus 16, above any bottom bar.'],
  ['Enter', '200ms, fades in and rises 12 (ease-enter). Reduced motion: fade only.'],
  ['Exit', '150ms fade (ease-exit). Dismiss and timeout look the same.'],
  ['Never', 'For field errors (inline), for a choice to make (dialog), for something the person must read before going on, or for news nobody caused (Notifications).'],
];

/* ---------- 10 Accessibility ---------- */
const a11y: [string, ReactNode][] = [
  ['Region', <>One <Code>aria-live=&quot;polite&quot;</Code> region named “Notifications” holds all toasts; errors use <Code>role=&quot;alert&quot;</Code> (assertive). The region exists on load, so the first toast is read.</>],
  ['Focus', 'A toast never takes focus. F6 (or Alt/Option T) moves focus to the newest toast; Esc dismisses it and returns focus.'],
  ['Timing', 'WCAG 2.2.1: pauses on hover and focus; nothing important is only in a toast; errors don’t time out. A snackbar’s Undo is also Ctrl/⌘ Z while it shows; snackbars have no timer.'],
  ['Not colour alone', 'Each tone has its own icon shape; the message names the outcome.'],
  ['Contrast', 'Message slate 900 15.4:1, detail slate 600 7.2:1, action purple 500 6.1:1, tone icons ≥ 4.5:1 on their tints.'],
  ['Target size', 'Action and dismiss are 32 high inside a toast at least 56 tall; their hit area extends to 44.'],
  ['Motion', 'Reduced motion: fade only, no rise.'],
];

/* ---------- 12 Tokens ---------- */
const tokenGroups: { group: string; rows: ReactNode[][] }[] = [
  { group: 'Container', rows: [
    ['Width', <>--toast-w · -min · -max <New /></>, '—', '400 · 320 · 440', '400'],
    ['Background · border', '--toast-bg · -border', '--color-bg-surface · --color-border-subtle', '--slate-0 · 200', '#FFFFFF'],
    ['Radius', '--toast-radius', '--radius-lg', '--radius-14', '14px'],
    ['Shadow', '--toast-shadow', '--shadow-3', '0 1 2 / 6% · 0 16 36 −12 / 22%', '—'],
    ['Padding · gap', '--toast-pad · -gap', '--space-3 · 3-5', '12 12 12 14 · 12', '12'],
  ] },
  { group: 'Content', rows: [
    ['Message', '--toast-title', '--color-text-primary · 14/20 500', '--slate-900', '#0F172A'],
    ['Detail', '--toast-detail', '--color-text-secondary · 12/16', '--slate-600', '#475569'],
    ['Action', '--toast-action', '--color-text-brand · 14/20 500', '--purple-500', '#5E27F5'],
    ['Timer bar', '--toast-timer', '--color-action-primary', '--purple-500 · 3px', '#5E27F5'],
  ] },
  { group: 'Tone icon', rows: [
    ['Success', '--toast-success-bg · -fg', '--color-bg-success · --color-text-success', '--green-100 · 700', '#DCFCE7'],
    ['Info', '--toast-info-bg · -fg', '--color-bg-brand-wash · --color-text-on-brand-wash', '--violet-50 · 800', '#F5F1FF'],
    ['Warning', '--toast-warning-bg · -fg', '--color-bg-warning · --color-text-warning', '--amber-100 · 700', '#FEF3C7'],
    ['Error', '--toast-error-bg · -fg', '--color-bg-danger · --color-text-danger', '--red-100 · 700', '#FEE2E2'],
  ] },
  { group: 'Timing & motion', rows: [
    ['Duration', <>--toast-duration · -with-action <New /></>, '—', '5000 · 8000ms', '5s · 8s'],
    ['Enter · exit', '--toast-enter · -exit', '--dur-base · --ease-enter / 150 · --ease-exit', '200ms · 150ms', '—'],
    ['Offset · stack gap', '--toast-offset · -stack-gap', '--space-6 · --space-2', '24 · 8', '24 · 8'],
  ] },
];

export function ToastGuidelines() {
  return (
    <div className={s.page}>
      <header className={s.hero}>
        <p className={s.eyebrow}>Design system v1.1 · 02 Components · Gateway</p>
        <h1 className={s.title}>Toast</h1>
        <div className={s.heroRow}>
          <p className={s.lead}>The time-based message. A light card at the bottom right that reports what the system did (a check passed, a plan updated, an upload finished, a save failed) and leaves on a timer. Four tones and a PRS reward variant. Its partner, the Snackbar (49), answers the person’s own actions and waits for them; section 02 is the rule for choosing, 03 lists every SkillWiz case.</p>
          <p className={s.meta}>From boards 13, Q09, Q10 · 16 Dec 2026 · Proposed</p>
        </div>
      </header>

      <Section n="01" title="Anatomy" lead="Six parts. White surface with the menu shadow (shadow-3): it floats over the page, so it gets elevation, not a colour fill.">
        <AnatomyFigure />
        <ol className={s.legend3}>
          {parts.map((p, i) => <li key={p.title}><span className={s.pnumLight}>{i + 1}</span><div><h3>{p.title}</h3><p>{p.body}</p></div></li>)}
        </ol>
      </Section>

      <Section n="02" title="Toast or snackbar?" lead="Three questions, in order. Ask them about every message before you draw it; most answer “no” at question 1.">
        <div className={s.qList}>
          {questions.map(([n, q, a]) => (
            <div key={n} className={s.qRow}><span className={s.qn}>{n}</span><span className={s.qq}>{q}</span><span className={s.qa}>No → <b>{a}</b></span></div>
          ))}
          <div className={s.qAll}><b>All yes → Snackbar.</b> Dark, bottom centre, one at a time, stays until acted on.</div>
        </div>
        <div className={`${s.tableWrap} ${s.plain}`} style={{ marginTop: 24 }}>
          <table className={`${s.table} ${s.cmp}`}>
            <thead><tr><th /><th>Toast · time-based</th><th>Snackbar · action-bound</th></tr></thead>
            <tbody>{compare.map(([a, t, b]) => <tr key={a}><td className={s.strong}>{a}</td><td>{t}</td><td>{b}</td></tr>)}</tbody>
          </table>
        </div>
      </Section>

      <Section n="03" title="Contextual use" lead="Every message on the SkillWiz boards, and what it should be.">
        <div className={`${s.tableWrap} ${s.plain}`}>
          <table className={`${s.table} ${s.ctxT}`}>
            <thead><tr><th>Situation</th><th>Use</th><th>Looks like</th><th>Why</th></tr></thead>
            <tbody>
              {ctx.map((r) => (
                <tr key={r.situation}>
                  <td className={s.strong}>{r.situation}</td>
                  <td className={r.kind === 'snack' ? s.snack : r.kind === 'toast' ? s.toastUse : s.none}>{r.use}</td>
                  <td style={{ width: 300 }}>{r.look}</td>
                  <td>{r.why}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section n="04" title="Tones" lead="Toast tones. The icon shape carries the meaning; the tint follows Status pill (39).">
        <div className={s.cards2x}>
          <Card name="Success" note="Something finished. Auto-hides in 5s, 8s with an action."><div className={s.fit400}><T title="48 questions uploaded" detail="3 duplicates skipped" action={{ label: 'Review' }} /></div></Card>
          <Card name="Info" note="Something changed that the person didn’t do themselves."><div className={s.fit400}><T tone="info" title="Plan updated for this week" detail="Two lessons moved to Thursday" /></div></Card>
          <Card name="Warning" note="Done, with something to check later."><div className={s.fit400}><T tone="warning" title="Saved, but 2 questions have no explanation" action={{ label: 'Review' }} /></div></Card>
          <Card name="Error" note="Something failed. Stays until dismissed or fixed."><div className={s.fit400}><T tone="error" title="Couldn’t save the draft" detail="You’re offline. We’ll retry when you’re back." action={{ label: 'Retry' }} /></div></Card>
        </div>
      </Section>

      <Section n="05" title="Variants" lead="Toast variants: same frame, four contents.">
        <div className={s.cards2x}>
          <Card name="Message only" note="Shortest form; 5s."><div className={s.fit400}><T title="Question deleted" /></div></Card>
          <Card name="With detail" note="Second line for the count or the one thing to know."><div className={s.fit400}><T title="Uploaded 48 questions" detail="3 duplicates skipped" /></div></Card>
          <Card name="With Undo · background jobs" note="Only when the system changed something on its own. 8s, timer bar. For the person’s own actions, use a snackbar."><div className={s.fit400}><T title="Auto-tagged 48 questions" detail="From your upload" onUndo={noop} progress={0.3} /></div></Card>
          <Card name="Reward · PRS" note="Student only, after a check: the gain is the icon. View details opens the PRS dialog (13)."><div className={s.fit400}><T reward="+4" title="Check passed · 5 of 6" detail="Readiness 20% → 24%" action={{ label: 'View details' }} /></div></Card>
        </div>
      </Section>

      <Section n="06" title="Behaviour" lead="Timing, stacking and motion.">
        <div className={`${s.tableWrap} ${s.plain}`}>
          <table className={s.table}>
            <thead><tr><th>Rule</th><th>Detail</th></tr></thead>
            <tbody>{behaviour.map(([t, r]) => <tr key={t}><td className={s.strong}>{t}</td><td>{r}</td></tr>)}</tbody>
          </table>
        </div>
      </Section>

      <Section n="07" title="States" lead="One toast’s life, left to right.">
        <div className={s.cards5}>
          <Card name="Entering" note="0–200ms" stage={s.stageT}><div className={s.mini}><T title="48 questions uploaded" forceState="entering" /></div></Card>
          <Card name="Visible" note="Counting down" stage={s.stageT}><div className={s.mini}><T title="48 questions uploaded" /></div></Card>
          <Card name="Hover · paused" note="Timer stops" stage={s.stageT}><div className={s.mini}><T title="Auto-tagged 48" onUndo={noop} progress={0.4} forceState="hover" /></div></Card>
          <Card name="Action focused" note="Paused; Enter undoes" stage={s.stageT}><div className={s.mini}><T title="Auto-tagged 48" onUndo={noop} progress={0.4} forceState="action-focus" /></div></Card>
          <Card name="Exiting" note="150ms fade" stage={s.stageT}><div className={s.mini}><T title="48 questions uploaded" forceState="exiting" /></div></Card>
        </div>
      </Section>

      <Section n="08" title="Placement" lead="Bottom right of the page area; never over Genie or a sticky footer. (Snackbars sit bottom centre, so the two never collide.)">
        <div className={s.cards3x}>
          <Card name="Above a sticky footer · lesson (08, 13)" note="24 above the footer, so Continue stays reachable." stage={s.placeStage}>
            <div className={s.mock}>
              <div className={s.mockBars}><i style={{ width: '40%' }} /><i style={{ width: '90%' }} /><i style={{ width: '70%' }} /></div>
              <div className={s.mini2}><ToastRegion position="static"><T reward="+4" title="Check passed · 5 of 6" detail="Readiness 20% → 24%" action={{ label: 'View details' }} /></ToastRegion></div>
              <div className={s.mockFoot}><Button variant="primary" size="sm" label="Continue" /></div>
            </div>
          </Card>
          <Card name="Stacked" note="Newest at the bottom, 8 apart, max 3." stage={s.placeStage}>
            <div className={s.mock}>
              <div className={s.mockBars}><i style={{ width: '40%' }} /><i style={{ width: '90%' }} /><i style={{ width: '70%' }} /></div>
              <div className={s.mini2}><ToastRegion position="static"><T title="48 questions uploaded" /><T tone="info" title="Plan updated for this week" /></ToastRegion></div>
            </div>
          </Card>
          <Card name="Mobile" note="Full width minus 16, above the bottom bar." stage={s.placeStage}>
            <div className={s.phone}>
              <ToastRegion position="static"><Fit><T title="Link copied" /></Fit></ToastRegion>
              <div className={s.phoneBar} />
            </div>
          </Card>
        </div>
      </Section>

      <Section n="09" title="Usage guidelines" lead="Three do/don’t pairs.">
        <div className={s.usageGrid2}>
          <Usage ok note="A background job finished: toast, with the one next step."><T title="48 questions uploaded" detail="3 duplicates skipped" action={{ label: 'Review' }} /></Usage>
          <Usage ok={false} note="The person’s own action as a timed toast: Undo can run out while they read."><T title="Tags added to 5 questions" onUndo={noop} progress={0.2} /></Usage>
          <Usage ok note="System news in a light toast."><T reward="+4" title="Check passed · 5 of 6" detail="Readiness 20% → 24%" /></Usage>
          <Usage ok={false} note="A toast for every autosave, which the screen already shows. Noise."><T title="Saved" dismissible={false} /></Usage>
          <Usage ok note="Errors stay, and say what happens next."><T tone="error" title="Couldn’t save the draft" detail="You’re offline. We’ll retry when you’re back." action={{ label: 'Retry' }} /></Usage>
          <Usage ok={false} note="A code, no next step, and it disappears in 5 seconds."><T tone="error" title="Error 500" dismissible={false} /></Usage>
        </div>
      </Section>

      <Section n="10" title="Accessibility" lead="Screen reader, keyboard and timing.">
        <div className={`${s.tableWrap} ${s.plain}`}>
          <table className={s.table}>
            <thead><tr><th>Topic</th><th>Rule</th></tr></thead>
            <tbody>{a11y.map(([t, r]) => <tr key={t}><td className={s.strong}>{t}</td><td>{r}</td></tr>)}</tbody>
          </table>
        </div>
      </Section>

      <Section n="11" title="Against Gateway foundations" lead="Where boards 13 and the Question Bank differ.">
        <div className={s.cards2n}>
          <Note title="System news in the dark bar">The Question Bank shows every message in its dark snackbar. Uploads, rewards and background errors move to this toast; the person’s own actions stay in the Snackbar (49).</Note>
          <Note title="Custom shadow and 3px stripe">Board 13 uses its own shadow and a green left stripe. Gateway: shadow-3, no stripe; the tone icon carries the meaning.</Note>
          <Note title="Weight 600 and 800">Board 13 uses 600 for the message and 800 for +4. Uses 500 and 700.</Note>
          <Note title="Placement">Bottom right of the page area, above sticky footers; snackbars take the bottom centre.</Note>
          <Note title="Duration 3–6s">The QB bar lives 3–6s. Toasts: 5s, 8s with an action; errors stay.</Note>
        </div>
      </Section>

      <Section n="12" title="Tokens" lead="Component → semantic → primitive.">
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
        <p className={s.foot}>Story IDs when built: <Code>gateway-components-toast--guidelines</Code>, <Code>--playground</Code>. Props: <Code>tone</Code> (success · info · warning · error), <Code>title</Code>, <Code>detail</Code>, <Code>action</Code> (label, onClick), <Code>onUndo</Code>, <Code>reward</Code>, <Code>duration</Code>, <Code>dismissible</Code>. Inventory row A-P15.</p>
      </Section>
      <Section n="13" title="Spec for code" lead="Machine-readable version of this page. Engineers and code assistants read this first: where the source is, copy-paste code, and every prop."><ToastSpec /></Section>
    </div>
  );
}
