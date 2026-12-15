import { Fragment, type ReactNode } from 'react';
import { Icon } from '../../../components/Icon';
import { ChatBox, PromptEditor, type ChatBoxProps } from '../ChatBox';
import s from './ChatBoxGuidelines.module.css';
import { ChatBoxSpec } from './ChatBoxSpec';

/* The Chat box page, written from the PDF: same sections, numbers, wording and order. */

const Code = ({ children }: { children: ReactNode }) => <code className={s.code}>{children}</code>;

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
const Stage = ({ children, cls }: { children: ReactNode; cls?: string }) => <div className={`${s.stage} ${s.dots} ${cls ?? ''}`}>{children}</div>;
const noop = () => {};

/* ---------- text from the boards ---------- */
const QA = 'You are a learning coach setting up a QA / SDET goal for a computer science student. Build a goal that closes 4 gaps: test design, test automation with Selenium, aptitude and the QA interview round. Return 4 milestones in order, one per gap, each with a time estimate.';
const QA_PLUS = `${QA} Keep it to about 3 weeks in all, with weekends free.`;
const CONTEXT = 'Phase 1 · Milestone 5';
const TYPED = 'Explain two pointers with an example';

const Box = (p: ChatBoxProps) => <ChatBox onSend={noop} {...p} />;

/* ---------- 01 Anatomy ---------- */
type Pin = { n: number; y: number; dx: number; side: 'l' | 'r'; label: string };
const pins: Pin[] = [
  { n: 2, y: 114, dx: 254, side: 'l', label: '24 tall · slate 100 · removable' },
  { n: 1, y: 208, dx: 220, side: 'l', label: 'radius 16 · 1px · purple when active' },
  { n: 4, y: 283, dx: 254, side: 'l', label: '12/16 · slate 500' },
  { n: 5, y: 329, dx: 254, side: 'l', label: 'hint left · send right' },
  { n: 3, y: 176, dx: 813, side: 'r', label: 'textarea · 14/20 · 2 → 5 lines' },
  { n: 6, y: 293, dx: 1109, side: 'r', label: '36 circle · purple 500' },
];
function AnatomyFigure() {
  return (
    <div className={`${s.anatomy} ${s.dots}`}>
      <div className={s.aBox}>
        <Box size="m" context={CONTEXT} onRemoveContext={noop} defaultValue="How far am I from the TCS Digital level?" />
      </div>
      {pins.map((p) => (
        <Fragment key={p.n}>
          {p.side === 'l' ? (
            <>
              <i className={s.aLeader} style={{ left: 53, top: p.y, width: p.dx - 53 }} />
              <i className={s.aDot} style={{ left: p.dx - 3, top: p.y - 3 }} />
              <span className={s.aPin} style={{ left: 41, top: p.y - 12 }}>{p.n}</span>
              <span className={s.aLabel} style={{ left: 73, top: p.y - 20 }}>{p.label}</span>
            </>
          ) : (
            <>
              <i className={s.aLeader} style={{ left: p.dx, right: 53, top: p.y }} />
              <i className={s.aDot} style={{ left: p.dx - 3, top: p.y - 3 }} />
              <span className={s.aPin} style={{ right: 41, top: p.y - 12 }}>{p.n}</span>
              <span className={s.aLabel} style={{ right: 73, top: p.y - 20, textAlign: 'right' }}>{p.label}</span>
            </>
          )}
        </Fragment>
      ))}
      <p className={s.aCaption}>Shown at 2× · context composer, M, while typing. Purple = parts.</p>
    </div>
  );
}
const parts: { title: string; body: ReactNode }[] = [
  { title: 'Container', body: 'White, radius 16, 1px slate 200 border, no shadow. Turns purple 500 while focused or typing. The whole box is the click target for the text.' },
  { title: 'Context chip', body: 'Optional. What Genie can see (“Phase 1 · Milestone 5”). 24 tall, slate 100, removable with ×. Sits above the text.' },
  { title: 'Text area', body: 'A real textarea, 14/20 (15/22 in L). Starts at the size’s rows, grows to 5 lines (L: 12), then scrolls inside.' },
  { title: 'Hint or counter', body: '12/16 slate 500 on the left of the toolbar. The keyboard hint at first; a counter once past 80% of the limit.' },
  { title: 'Toolbar', body: 'The row under the text: hint left, send right. In S there is no toolbar; send sits at the end of the single line.' },
  { title: 'Send', body: '36 circle. Slate 200 with a slate 400 arrow when there’s nothing to send; purple 500 with a white arrow once there is.' },
];

/* ---------- 02 Variants ---------- */
const Variant = ({ title, boards, body, children }: { title: string; boards: string; body: string; children: ReactNode }) => (
  <div className={s.vCard}>
    <div className={s.vHead}><h3>{title}</h3><span>{boards}</span></div>
    <Stage cls={s.vStage}><div className={s.vFit}>{children}</div></Stage>
    <p className={s.vBody}>{body}</p>
  </div>
);

/* ---------- 03 Sizes ---------- */
const SizeRow = ({ name, body, children }: { name: string; body: string; children: ReactNode }) => (
  <div className={s.sizeRow}>
    <h3 className={s.sizeName}>{name}</h3>
    <Stage cls={s.sizeStage}><div className={s.sizeFit}>{children}</div></Stage>
    <p className={s.sizeBody}>{body}</p>
  </div>
);

/* ---------- 04 States ---------- */
type StateRow = { name: string; m: ChatBoxProps; sm: ChatBoxProps; what: string };
const longError = { status: 'error' as const, onRetry: noop, defaultValue: TYPED };
const stateRows: StateRow[] = [
  { name: 'Empty', m: {}, sm: {}, what: 'Placeholder in slate 500 that names what Genie can help with here. Send is off.' },
  { name: 'Focused', m: { forceState: 'focus' }, sm: { forceState: 'focus' }, what: 'Purple 500 border; keyboard focus adds the 4px violet 200 ring. Caret at the start.' },
  { name: 'Typing', m: { defaultValue: TYPED }, sm: { defaultValue: TYPED }, what: 'Text in slate 900, purple border, send turns purple 500.' },
  { name: 'Sending', m: { status: 'sending' }, sm: { status: 'sending' }, what: 'Text clears into the chat as a message; send becomes Stop (slate 900). The toolbar says Genie is replying.' },
  { name: 'Error', m: longError, sm: longError, what: 'Red 600 border, message under the box with Try again. The text stays, so nothing is lost.' },
  { name: 'Over limit', m: { defaultValue: 'Here is my full resume and the job description…', limit: 2000, forceCount: 2140 }, sm: { defaultValue: 'Here is my full resume and the job description…', limit: 2000, forceCount: 2140 }, what: 'Counter appears past 80% of 2,000 characters; turns red 700 over the limit and send is off.' },
  { name: 'Unavailable', m: { status: 'unavailable' }, sm: { status: 'unavailable' }, what: 'Slate 50 box, slate 400 text that says why. Only when Genie is unavailable; never to block a first message.' },
];

/* ---------- 05 Prompt editor states ---------- */
const Ed = ({ id, title, body, children }: { id: string; title: string; body: string; children: ReactNode }) => (
  <div className={s.edCardWrap}>
    <Stage cls={s.edStage}><div className={s.edPanel}>{children}</div></Stage>
    <h3 className={s.edName}>{id} · {title}</h3>
    <p className={s.foot}>{body}</p>
  </div>
);

/* ---------- 06 Patterns ---------- */
const Pat = ({ title, body, children }: { title: string; body: string; children: ReactNode }) => (
  <div className={s.pat}>
    <Stage cls={s.patStage}>{children}</Stage>
    <h3 className={s.patTitle}>{title}</h3>
    <p className={s.foot}>{body}</p>
  </div>
);
const Suggest = ({ label }: { label: string }) => <span className={s.suggest}>{label}</span>;

/* ---------- 07 Usage ---------- */
const Usage = ({ ok, note, children }: { ok: boolean; note: ReactNode; children: ReactNode }) => (
  <div className={s.uCell}>
    <div className={s.uWell}><div className={s.uFit}>{children}</div></div>
    <div className={`${s.uRule} ${ok ? s.uDo : s.uDont}`} />
    <p className={`${s.foot} ${s.uNote}`}><b className={ok ? s.okText : s.noText}>{ok ? 'Do.' : 'Don’t.'}</b> {note}</p>
  </div>
);

/* ---------- 08 Placement ---------- */
const placement: { title: string; body: string }[] = [
  { title: 'Pinned to the bottom', body: 'In a chat panel the composer stays at the bottom, 16 from the edges. Messages scroll above it; it never scrolls away.' },
  { title: 'Grows, then scrolls', body: 'S and M grow line by line to 5 lines, L to 12, then scroll inside. The send button stays bottom-right.' },
  { title: 'Enter sends', body: 'Enter sends; Shift + Enter adds a line. In the prompt editor Enter adds a line, because it’s a document, not a message.' },
  { title: 'Drafts are kept', body: 'An unsent draft survives closing the panel and moving between phases, per context, until it’s sent or cleared.' },
  { title: 'Suggestions go once used', body: 'Suggestion chips above the composer fill the box when tapped (they don’t send), and hide after the first message.' },
  { title: 'Mobile', body: 'Full width with 12 margins, above the keyboard. 16px text so iOS doesn’t zoom; send stays 36 with a 44 hit area.' },
];

export function ChatBoxGuidelines() {
  return (
    <div className={s.page}>
      <header className={s.hero}>
        <p className={s.eyebrow}>Design system v1.1 · 02 Components · Gateway</p>
        <h1 className={s.title}>Chat box</h1>
        <div className={s.heroRow}>
          <p className={s.lead}>Three variants, three sizes. Where the student writes to Genie: the chat composer in the Genie panel, the context composer on Phase detail, and the prompt editor that sets up a new goal from the Placement hub. Anatomy, sizes, states, patterns, usage, accessibility and tokens on one page.</p>
          <p className={s.meta}>From boards 14, 15 and Placements · Career Insights · 14 Dec 2026 · Proposed</p>
        </div>
      </header>

      <Section n="01" title="Anatomy" lead="A box to write in, an optional line of context, and one send button.">
        <AnatomyFigure />
        <ol className={s.legend3}>
          {parts.map((p, i) => <li key={p.title}><span className={s.pnumLight}>{i + 1}</span><div><h3>{p.title}</h3><p>{p.body}</p></div></li>)}
        </ol>
      </Section>

      <Section n="02" title="Variants" lead="One component, three jobs. Same container, send button and keyboard rules.">
        <div className={s.cards3}>
          <Variant title="Chat composer" boards="Board 15 Genie · Career Insights panel" body="The last line of a chat: Genie panel, Career Insights, My Preparation. One line that grows as the student writes. Send at the end.">
            <Box size="s" placeholder="Ask about your matches…" />
          </Variant>
          <Variant title="Context composer" boards="Board 14 · Phase detail Genie rail" body="A composer that tells Genie what it’s about. The chip shows the scope; the student can remove it to ask about anything.">
            <Box size="m" context={CONTEXT} onRemoveContext={noop} hint="" />
          </Variant>
          <Variant title="Prompt editor" boards="Placements · Step 1 goal prompt" body="Text Genie wrote for the student to read, edit and hand on (“Set up goal” → Goals › New goal). Read by default; becomes a box on Edit. The core is only the text; a header (title, note, Edit prompt) is optional and added when the screen needs it, as in the Placement hub.">
            <div className={s.readOnly}><p>{QA}</p></div>
          </Variant>
        </div>
      </Section>

      <Section n="03" title="Sizes" lead="Pick the size by the space and how much the student will write, not by the screen. All three share radius 16 and the 36 send.">
        <div className={s.sizes}>
          <SizeRow name="S · single line" body="52 tall (36 send + 2 × 8). Panels under 360 wide and every chat panel’s bottom line. Grows to 5 lines."><Box size="s" /></SizeRow>
          <SizeRow name="M · two lines" body="2 lines + toolbar, about 108 tall. Side rails 360–480 wide, and wherever a context chip is shown."><Box size="m" /></SizeRow>
          <SizeRow name="L · writing area" body="5 lines + toolbar, about 166 tall; grows to 12. The main column of Goals › New goal and the prompt editor while editing."><Box size="l" placeholder="Describe the goal you want, in your own words…" /></SizeRow>
        </div>
        <div className={`${s.tableWrap} ${s.tableCard}`}>
          <table className={s.table}>
            <thead><tr>{['Size', 'Height', 'Text', 'Padding', 'Toolbar', 'Send', 'Used on'].map((h) => <th key={h}>{h}</th>)}</tr></thead>
            <tbody>
              <tr><td><b>S</b></td><td>52 · 1 line → 5</td><td>14/20</td><td>6 6 6 16</td><td>None; send inline</td><td>36</td><td>Genie panel, Career Insights, My Preparation</td></tr>
              <tr><td><b>M</b></td><td>≈ 108 · 2 lines → 5</td><td>14/20</td><td>12 12 12 16</td><td>Hint / counter + send</td><td>36</td><td>Phase detail rail, any composer with context</td></tr>
              <tr><td><b>L</b></td><td>≈ 166 · 5 lines → 12</td><td>15/22</td><td>16 16 16 20</td><td>Hint / counter + send</td><td>36</td><td>Goals › New goal, prompt editor (editing)</td></tr>
            </tbody>
          </table>
        </div>
      </Section>

      <Section n="04" title="Composer states" lead="Seven states for the chat and context composers. The send button always tells the student whether there’s something to send.">
        <div className={`${s.tableWrap} ${s.tableCard} ${s.stateTable}`}>
          <table className={s.table}>
            <thead><tr>{['State', 'M', 'S', 'What changes'].map((h) => <th key={h}>{h}</th>)}</tr></thead>
            <tbody>
              {stateRows.map((r) => (
                <tr key={r.name}>
                  <td><b>{r.name}</b></td>
                  <td><div className={s.cellM}><Box size="m" {...r.m} /></div></td>
                  <td><div className={s.cellS}><Box size="s" {...r.sm} /></div></td>
                  <td>{r.what}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section n="05" title="Prompt editor states" lead="From the Placement hub step 1 board. The editor always hands the text on exactly as shown, so every state says what Set up goal will use.">
        <div className={s.cards3}>
          <Ed id="1a" title="Writing" body="First open, before the AI draft is ready. Skeleton lines and what Genie is reading. Set up goal is off.">
            <PromptEditor value="" loading />
          </Ed>
          <Ed id="1b" title="Ready (default)" body="Read mode, just the text. Clicking it starts editing; Set up goal uses it as it is.">
            <PromptEditor value={QA} aiValue={QA} />
          </Ed>
          <Ed id="1c" title="Editing" body="The text becomes a box (purple border, violet 100 halo). Clicking outside ends editing.">
            <PromptEditor value={QA_PLUS} aiValue={QA} editing />
          </Ed>
          <Ed id="1d" title="Edited by you" body="Back to read mode, with Reset to AI version beside the actions.">
            <PromptEditor value={QA_PLUS} aiValue={QA} editing={false} note="" />
          </Ed>
          <Ed id="1e" title="Empty" body="The student cleared it. Red border and a message; Set up goal is off until there’s text.">
            <PromptEditor value="" aiValue={QA} editing={false} />
          </Ed>
          <Ed id="1f" title="Couldn’t write" body="The draft failed. Try again sits in the message; Write my own replaces Set up goal.">
            <PromptEditor value="" failed />
          </Ed>
        </div>
      </Section>

      <Section n="06" title="Patterns" lead="The four places students write to Genie today.">
        <div className={s.cards2}>
          <Pat title="Genie panel" body="Board 15. Suggestions sit above the composer until the first message; the composer is pinned to the panel’s bottom.">
            <div className={s.panel}>
              <p className={s.panelHead}><Icon name="sparkle" size="md" /><b>Genie</b><span>· Setting your goal</span></p>
              <div className={s.panelBody}>
                <p className={s.bubble}>Today’s step is Two pointers, 20 min. Want an example first?</p>
                <div className={s.suggestBlock}>
                  <span className={s.suggestLabel}>Ask Genie</span>
                  <Suggest label="Explain two pointers with an example" />
                  <Suggest label="How far am I from TCS Digital?" />
                </div>
                <Box size="s" />
              </div>
            </div>
          </Pat>
          <Pat title="Phase detail rail" body="Board 14. M with a context chip, so the question is about milestone 5 unless the student removes it.">
            <div className={s.rail}>
              <p className={s.railText}>Genie can see this phase, your 11 milestones and the checkpoint rules.</p>
              <Box size="m" context={CONTEXT} onRemoveContext={noop} />
            </div>
          </Pat>
          <Pat title="Placement hub chat" body="Career Insights. Quick replies above, S composer below; the student’s own message is the dark bubble.">
            <div className={s.hubChat}>
              <p className={s.hubHead}>Genie · Career Insights</p>
              <p className={s.userBubble}>Product companies, Bengaluru</p>
              <p className={s.bubble}>Got it, saved to your preferences.</p>
              <div className={s.chipRow}><Suggest label="Why not Full-stack?" /><Suggest label="What would big tech take?" /></div>
              <Box size="s" defaultValue="Which roles match my SQL?" />
            </div>
          </Pat>
          <Pat title="Add goal from the Placement hub" body="Step 1 goal prompt. The prompt editor hands its text to Goals › New goal, where it lands in an L composer.">
            <div className={s.goalCard}>
              <p className={s.goalHead}><span className={s.step}>1</span><b>Create goal: QA / SDET</b><em>Missing</em></p>
              <PromptEditor title="Ready-made goal prompt" value={QA_PLUS} aiValue={QA} editing={false} />
            </div>
          </Pat>
        </div>
      </Section>

      <Section n="07" title="Usage guidelines" lead="Five do/don’t pairs from the Genie and Placement screens.">
        <div className={s.usageGrid}>
          <Usage ok note="A placeholder that names what Genie can do here."><Box size="s" placeholder="Ask about your matches…" /></Usage>
          <Usage ok={false} note="“Type here…” says nothing."><Box size="s" placeholder="Type here…" /></Usage>
          <Usage ok note="Send off until there’s something to send."><Box size="s" /></Usage>
          <Usage ok={false} note="White arrow on slate 300 (board 14): 1.48:1, reads as broken."><div className={s.badSend}><Box size="s" /></div></Usage>
          <Usage ok note="Show what Genie can see, and let the student remove it."><Box size="m" context={CONTEXT} onRemoveContext={noop} hint="" /></Usage>
          <Usage ok={false} note="A silent scope: the student can’t tell what Genie knows."><Box size="m" hint="" /></Usage>
          <Usage ok note="On failure, keep the text and offer Try again."><Box size="s" status="error" onRetry={noop} defaultValue="Explain two pointers" /></Usage>
          <Usage ok={false} note="Clear the box and blame “something”.">
            <div className={s.blame}><Box size="s" /><span>Something went wrong.</span></div>
          </Usage>
          <Usage ok note="Say whose text it is, with a way back to the AI version."><div className={s.uSmall}><PromptEditor title="Ready-made goal prompt" value={QA_PLUS} aiValue={QA} editing={false} /></div></Usage>
          <Usage ok={false} note="Edited and AI text that look the same."><div className={s.uSmall}><PromptEditor title="Ready-made goal prompt" value={QA} aiValue={QA} editing={false} /></div></Usage>
        </div>
      </Section>

      <Section n="08" title="Placement & behaviour" lead="Where the chat box sits, and how it behaves while the student writes.">
        <div className={s.cards3}>
          {placement.map((p, i) => (
            <div key={p.title} className={s.pCard}><span className={s.pnumLight}>{i + 1}</span><h3>{p.title}</h3><p>{p.body}</p></div>
          ))}
        </div>
      </Section>

      <Section n="09" title="Accessibility" lead="Screen reader, keyboard, touch.">
        <div className={`${s.tableWrap} ${s.tableCard}`}>
          <table className={s.table}>
            <thead><tr><th>Topic</th><th>Rule</th></tr></thead>
            <tbody>
              <tr><td><b>Element</b></td><td>A real <Code>&lt;textarea&gt;</Code> with a label (“Message Genie”), not a styled span (board 15). The context chip is part of the label: “Message Genie about Phase 1 · Milestone 5”.</td></tr>
              <tr><td><b>Send</b></td><td>A <Code>&lt;button&gt;</Code> named “Send”; <Code>aria-disabled=&quot;true&quot;</Code> when empty so it stays discoverable. While replying it becomes “Stop”.</td></tr>
              <tr><td><b>Replies</b></td><td>The message list is a <Code>role=&quot;log&quot;</Code> with <Code>aria-live=&quot;polite&quot;</Code>, so Genie’s reply is read once it’s complete, not word by word.</td></tr>
              <tr><td><b>Keyboard</b></td><td>Enter sends, Shift + Enter adds a line, Esc removes focus. After sending, focus stays in the box for the next message.</td></tr>
              <tr><td><b>Errors &amp; counter</b></td><td><Code>aria-describedby</Code> points to the error or counter. The counter is announced only when it changes band (80%, 100%).</td></tr>
              <tr><td><b>Prompt editor</b></td><td>Edit prompt and Done move focus into and out of the box. “Edited by you” and Reset are real text, not just a colour change.</td></tr>
              <tr><td><b>Contrast</b></td><td>Text slate 900 17.9:1, placeholder slate 500 4.76:1, send arrow white on purple 500 6.81:1, off state slate 400 on slate 200 2.25:1 (disabled, exempt).</td></tr>
              <tr><td><b>Motion</b></td><td>Height grows without animation; the replying dot pulses only without reduced motion.</td></tr>
            </tbody>
          </table>
        </div>
      </Section>

      <Section n="10" title="Against Gateway foundations" lead="What the source boards do differently, and what this spec settles on.">
        <div className={s.cards3}>
          <Note title="Three radii">Board 15 rounds the composer 18, board 14 rounds it 10, Career Insights 14. Settled on 16, the Gateway card radius.</Note>
          <Note title="Three send buttons">40 circle in violet 500 (board 15), 38 square radius 6 (board 14), 36 radius 10 (Career Insights). Settled on a 36 circle in purple 500.</Note>
          <Note title="Send off state fails">Board 14 draws a white arrow on slate 300 (1.48:1). Off is now slate 400 on slate 200, which reads as off, not broken.</Note>
          <Note title="Board 15 composer isn’t an input">It’s a span with placeholder text. Build it as a textarea with a label.</Note>
          <Note title="Two weights over the rule">The Placements Genie header uses 800 and the quick replies 13/700. Header 700, chips 14/500 like the Genie panel.</Note>
          <Note title="Goal page not on the canvas">The L size assumes Goals › New goal shows the handed-on prompt in an editable box. Confirm with the live goal page.</Note>
        </div>
      </Section>
      <Section n="11" title="Spec for code" lead="Machine-readable version of this page. Engineers and code assistants read this first: where the source is, copy-paste code, and every prop."><ChatBoxSpec /></Section>
    </div>
  );
}
