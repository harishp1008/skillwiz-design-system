import type { ReactNode } from 'react';
import t from '../../Table/docs/TableDocs.module.css';
import { Code, Hero, New, Props, Rules, Section, Tokens, type PropRow, type TokenGroup } from '../../Table/docs/docKit';
import { Button } from '../../../components/Button';
import { ConfirmationDialogSpec } from './ConfirmationDialogSpec';
import s from './DialogDocs.module.css';
import { Ask, Callouts, Figure, Shade, Zoom, type Callout } from './figures';
import { Icon } from '../../../components/Icon';
import { ModalSurface } from '../ModalDialog';
import c from '../Dialog.module.css';

const leave = { title: 'Leave this test?', description: 'If you exit now, you’ll have to start this test again, beginning with the system check.', confirmText: 'Exit test', cancelText: 'Stay on this test' };
const del = { appearance: 'danger' as const, title: 'Delete this draft?', description: 'Number Series · 3 questions, 1 incomplete. You can’t get it back.', confirmText: 'Delete draft' };
const discard = { title: 'Discard your changes?', description: 'The 3 tags you picked won’t be added.', confirmText: 'Discard', cancelText: 'Keep editing' };
const explain = { title: 'Save without an explanation?', description: 'Students won’t see why 112 is right.', confirmText: 'Save anyway', cancelText: 'Add explanation' };

const callouts: Callout[] = [
  { n: 1, label: '420 · radius 20', x: -396, y: 111, side: 'left', to: 0 },
  { n: 2, label: '40 icon tile', x: -396, y: 39, side: 'left', to: 23 },
  { n: 3, label: '18/24 · 700', x: 113, y: -19, side: 'top', to: 18 },
  { n: 4, label: '14/21 · up to 2 lines', x: 785, y: 62, side: 'right', to: 366 },
  { n: 5, label: '40 tall · gap 12', x: 785, y: 138, side: 'right', to: 397 },
];
const parts: [string, string][] = [
  ['Panel', 'Always Small. No slot, no close button.'],
  ['Icon', 'Amber for losing progress, red for deleting.'],
  ['Question', 'Names the thing: “Delete this draft?”, never “Are you sure?”.'],
  ['What happens', 'The consequence, not the question again.'],
  ['Two answers', 'Each says what it does. No “Yes” and “No”.'],
];

const Use = ({ ok, note, children }: { ok?: boolean; note: string; children: ReactNode }) => (
  <div className={t.uCell}>
    <div className={`${t.uWell} ${s.well}`}><Zoom at={0.82}>{children}</Zoom></div>
    <div className={`${t.uRule} ${ok ? t.uDo : t.uDont}`} />
    <p className={t.note2}><b className={ok ? t.okText : t.noText}>{ok ? 'Do.' : 'Don’t.'}</b> {note}</p>
  </div>
);
/** Answers that the component itself would not allow, for the “don’t” examples. */
const Wrong = ({ title, description, actions }: { title: string; description: string; actions: ReactNode }) => (
  <div className={s.fit}><ModalSurface width="small">
    <div className={c.ask}>
      <span className={c.tile} data-appearance="warning" aria-hidden="true"><Icon name="triangle-alert" size="md" /></span>
      <div className={c.headText}><h2 className={c.title}>{title}</h2><p className={c.desc}>{description}</p></div>
    </div>
    <div className={c.answers}>{actions}</div>
  </ModalSurface></div>
);

const tokens: TokenGroup[] = [{ rows: [
  ['Width', '--modal-w-sm', '—', '420', '420'],
  ['Radius', '--modal-radius', '--radius-xl', '20', '20'],
  ['Shadow', <>--modal-shadow <New /></>, '--shadow-4', '0 24 56 −20 · slate 900 35%', 'shadow-4'],
  ['Padding', '--modal-p', '--space-6', '24', '24'],
  ['Scrim', <>--modal-scrim <New /></>, '--opacity-scrim', '--slate-900 at 48%', '48%'],
  ['Layers', '—', '--z-overlay · --z-modal', '40 · 45', '40 · 45'],
  ['Heading', <>--modal-title <New /></>, '--type-h3 · --text-primary', '18/24 · 700 · --slate-900', '#0F172A', 'slate-900'],
  ['Description', <>--modal-desc <New /></>, '--text-secondary', '14/21 · 400 · --slate-600', '#475569', 'slate-600'],
  ['Warning icon', <>--modal-icon-warning <New /></>, '--warning-text', '--amber-700', '#B45309', 'amber-700'],
  ['Danger icon', <>--modal-icon-danger <New /></>, '--error-text', '--red-700', '#B91C1C', 'red-700'],
  ['Danger CTA', '--btn-destructive-bg', '--action-destructive', '--red-600', '#DC2626', 'red-600'],
  ['Motion in / out', '—', '--dur-slow · --dur-base', '280 · 200ms', '280 · 200ms'],
] }];
const properties: PropRow[] = [
  ['title', 'string', 'required', 'The question.'],
  ['description', 'string', 'required', 'What will happen.'],
  ['appearance', "'warning' | 'danger'", "'warning'", 'Sets the icon, and which answer is the main CTA. Danger makes it red.'],
  ['confirmText', 'string', 'required', 'Goes ahead: “Exit test”, “Delete draft”.'],
  ['cancelText', 'string', "'Cancel'", 'The safe answer: “Stay on this test”.'],
  ['onConfirm', '(event) => void', '—', 'Runs the action. Close it when it’s done.'],
  ['onCancel', '(event) => void', '—', 'Safe answer or Esc.'],
  ['isLoading', 'boolean', 'false', 'Locks both answers and shows the spinner.'],
  ['shouldReturnFocus', 'boolean | RefObject', 'true', 'Pass a ref when the row that opened it is gone.'],
];

export function ConfirmationDialogGuidelines() {
  return (
    <div className={t.page}>
      <Hero
        title="Confirmation dialog"
        lead="A small panel that asks one question just before something is lost or can’t be taken back. It has an icon, the question, what will happen, and two answers. There is no slot and no close button. To fill in, pick or read something, use the Dialog (53)."
        meta="From boards 18e, Q06, Q09 · 23 Dec 2026 · Proposed"
      />

      <Section n="01" title="Anatomy" lead="Five parts, always all five. If it needs a field or a list, it’s a Dialog (53).">
        <div>
          <div className={`${s.stage} ${t.dots}`}>
            <div className={s.figure} data-small inert>
              <Ask {...leave} />
              <Callouts items={callouts} />
            </div>
          </div>
          <p className={s.caption}>Leave this test? (18e), small 420.</p>
        </div>
        <ol className={`${t.legend4} ${s.five}`}>
          {parts.map(([name, text], i) => <li key={name}><span className={t.pnumLight}>{i + 1}</span><div><h3>{name}</h3><p>{text}</p></div></li>)}
        </ol>
      </Section>

      <Section n="02" title="Variants" lead="Two, set by what the person could lose.">
        <div className={s.two}>
          <Figure name="Warning" note="Going ahead loses progress or skips something useful. The safe answer is the main CTA; going ahead is the secondary, so a stray Enter costs nothing."><Shade at={0.94}><Ask {...leave} /></Shade></Figure>
          <Figure name="Danger" note="Going ahead deletes something for good. Cancel, then a red CTA that names the object. Red is only for deleting, never for leaving."><Shade at={0.94}><Ask {...del} /></Shade></Figure>
          <Figure name="Warning · unsaved changes" note="When a Dialog (53) is closed with changes, its panel swaps to this."><Shade size="short" at={0.94}><Ask {...discard} /></Shade></Figure>
          <Figure name="Warning · skipping something" note="Saving is allowed, so the answer that goes ahead is still one tap away."><Shade size="short" at={0.94}><Ask {...explain} /></Shade></Figure>
        </div>
      </Section>

      <Section n="03" title="Where we use it" lead="Two drawn on boards, three more that need one.">
        <div className={`${t.tableWrap} ${t.plain}`}>
          <table className={t.table}>
            <thead><tr>{['Question', 'Screen', 'Variant', 'Today', 'With this spec'].map((h) => <th key={h}>{h}</th>)}</tr></thead>
            <tbody>
              {[['Leave this test?', '18e', 'Warning', '440 wide, 55% scrim, 44 CTAs, 48 icon, red outlined “Exit test”', '420 wide, 48% scrim, 40 CTAs, 40 icon, “Exit test” as a standard secondary'],
                ['Save without an explanation?', 'Q06', 'Warning', '330 wide, next to Save, no scrim', '420 wide, centred with a scrim, warning icon'],
                null,
                ['Discard your changes?', 'Any Dialog (53)', 'Warning', '—', 'Drawn in 02'],
                ['Delete this draft?', 'Q09', 'Danger', 'Board note: “asks to confirm and can be undone”', 'Drawn in 02'],
                ['Close drive, Remove from drive', 'Placement hub', 'To decide', '—', 'Copy needs the drive rules first'],
              ].map((r) => (r
                ? <tr key={r[0]}>{r.map((c, j) => <td key={j} className={j === 0 ? t.strong : undefined}>{c}</td>)}</tr>
                : <tr key="group" className={t.groupRow}><td colSpan={5}>Mentioned or needed, not drawn there yet</td></tr>))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section n="04" title="Ask, or just do it?" lead="Too many confirmations and people stop reading them.">
        <Rules head={['Do this', 'When', 'Example']} rows={[
          ['Confirm first', 'It can’t be undone, or it throws away work', 'Leaving a test · deleting a draft'],
          ['Do it, offer Undo', 'It can be put back. Use a Snackbar (49)', 'Adding tags to questions'],
          ['Just do it', 'Nothing is lost', 'Closing a Dialog with no changes'],
        ]} />
      </Section>

      <Section n="05" title="States" lead="Shown on Delete this draft?">
        <div className={s.three}>
          <Figure name="Open" note="Focus starts on the safe answer."><Shade at={0.85}><Ask {...del} forceFocus /></Shade></Figure>
          <Figure name="Working" note="Both answers are locked, and Esc does nothing until it finishes."><Shade at={0.85}><Ask {...del} confirmText="Deleting…" isLoading /></Shade></Figure>
          <Figure name="Failed" note="Stays open. The description says what went wrong and that nothing changed."><Shade at={0.85}><Ask {...del} description="Couldn’t delete it. Check your connection and try again. Your draft is still here." confirmText="Try again" /></Shade></Figure>
        </div>
      </Section>

      <Section n="06" title="Closing" lead="Only the two answers close it. Esc counts as the safe one.">
        <Rules head={['Way out', 'What it does']} rows={[
          ['Safe answer', 'Closes. Nothing changes'],
          ['Other answer', 'Does it, then closes'],
          ['Esc', 'Same as the safe answer'],
          ['Click on scrim, swipe down', 'Nothing, so a stray tap can’t answer for the person'],
          ['Enter', 'Presses the focused CTA, which starts on the safe one'],
          ['Back pressed in a test', 'Opens “Leave this test?” (18e)'],
          ['Motion', 'Panel fades in and grows from 98% over 280ms (ease-enter); scrim fades with it. Leaves in 200ms. Reduced motion: no growing, just the fade.'],
        ]} />
      </Section>

      <Section n="07" title="Small screens" lead="A bottom sheet under 768, never full screen.">
        <div className={s.phones}>
          <div className={s.phone} inert><Ask {...leave} className={s.stackedAsk} /></div>
          <div className={s.phone} inert><Ask {...del} className={s.stackedAsk} /></div>
          <div className={s.points}>
            <div><h3>Position</h3><p>Bottom edge, full width, 20 radius on the top corners.</p></div>
            <div><h3>CTAs</h3><p>Full width and stacked, 10 apart. The main CTA is on top.</p></div>
            <div><h3>Closing</h3><p>No swipe to close and no handle, because the sheet needs an answer.</p></div>
          </div>
        </div>
      </Section>

      <Section n="08" title="Usage guidelines" lead="Three pairs: do on top, don’t below.">
        <div className={s.three}>
          <Use ok note="Name the thing and the action: “Delete this draft?”, “Delete draft”."><Ask {...del} /></Use>
          <Use ok note="Two answers. The one we’d recommend is the main CTA."><Ask {...explain} /></Use>
          <Use ok note="Say what the person loses."><Ask {...leave} /></Use>
          <Use note="“Are you sure?” with Yes and No makes people read twice to learn what they’re agreeing to."><Ask title="Are you sure?" description="This action cannot be undone." confirmText="No" cancelText="Yes" /></Use>
          <Use note="Three answers: people can’t tell which one leaves things as they were."><Wrong title={explain.title} description={explain.description} actions={[<Button key="c" variant="secondary" label="Cancel" />, <Button key="s" variant="secondary" label="Save anyway" />, <Button key="a" variant="primary" label="Add explanation" />]} /></Use>
          <Use note="Repeating the question in the description, and using red for leaving."><Wrong title="Leave this test?" description="You are about to leave this test." actions={[<Button key="e" variant="destructive" label="Exit test" />, <Button key="s" variant="primary" label="Stay on this test" />]} /></Use>
        </div>
      </Section>

      <Section n="09" title="Accessibility" lead="Keyboard and screen reader.">
        <Rules head={['Topic', 'Rule']} rows={[
          ['Role', <><Code>role="alertdialog"</Code> with <Code>aria-modal="true"</Code>. The question is linked with <Code>aria-labelledby</Code>, the description with <Code>aria-describedby</Code>, so both are read on opening.</>],
          ['First focus', 'The safe answer: “Stay on this test”, “Keep editing”, “Cancel”.'],
          ['While open', 'Tab moves between the two answers only. The page behind is inert.'],
          ['On close', 'Focus goes back to what opened it. After a delete, to the next row or the page title.'],
          ['Not colour alone', 'The icon and the CTA label carry the meaning; amber and red only add to it. The icon is hidden from screen readers.'],
          ['Working and errors', <>“Deleting…” is announced politely; a failure uses <Code>role="alert"</Code>.</>],
        ]} />
      </Section>

      <Section n="10" title="Against Gateway foundations" lead="What the boards and the style guide do differently, and what this spec settles.">
        <div className={s.three}>
          <div className={t.warn}><h3>Scrim: 48 or 50</h3><p>The Modal rules say 50%, the opacity token says 48%, and boards use 45, 48 and 55. This spec uses the token, 48%. The Modal rules need the same number.</p></div>
          <div className={t.warn}><h3>Red outlined button</h3><p>18e draws “Exit test” in a red outline, which isn’t a Gateway button. Leaving isn’t deleting, so it becomes a standard secondary.</p></div>
          <div className={t.warn}><h3>Delete draft: confirm and undo</h3><p>Q09 asks for a confirm and a 10-second undo. One is enough. Drawn here as a confirmation, because a draft can hold a lot of work. Needs your decision.</p></div>
        </div>
      </Section>

      <Section n="11" title="Tokens" lead="Component → semantic → primitive.">
        <Tokens groups={tokens} />
      </Section>

      <Section n="12" title="Properties" lead="Built on ModalDialog. Atlassian has no separate confirmation component, so these are ours; appearance takes its values from their ModalTitle.">
        <Props rows={properties} />
        <p className={t.foot}>Story IDs when built: <Code>gateway-components-confirmation-dialog--guidelines</Code>, <Code>--playground</Code>. Inventory row A-T33.</p>
      </Section>

      <Section n="13" title="Spec for code" lead="Machine-readable version of this page. Engineers and code assistants read this first: where the source is, copy-paste code, and every prop.">
        <ConfirmationDialogSpec />
      </Section>
    </div>
  );
}
