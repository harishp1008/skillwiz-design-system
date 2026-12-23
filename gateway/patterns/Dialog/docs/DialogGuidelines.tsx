import type { ReactNode } from 'react';
import { Button } from '../../../components/Button';
import { Icon } from '../../../components/Icon';
import { Radio, RadioGroup } from '../../../components/Radio';
import { TextField } from '../../../components/TextField';
import t from '../../Table/docs/TableDocs.module.css';
import { Code, Hero, New, Props, Rules, Section, Tokens, type PropRow, type TokenGroup } from '../../Table/docs/docKit';
import { ModalBody, ModalFooter, ModalHeader, ModalSurface, ModalTitle } from '../ModalDialog';
import { DialogSpec } from './DialogSpec';
import s from './DialogDocs.module.css';
import { Ask, Callouts, Figure, Panel, Shade, two, Zoom, type Callout } from './figures';

/* ---------- 01 ---------- */
const callouts: Callout[] = [
  { n: 1, label: '560 · radius 20 · shadow-4', x: -325, y: 162, side: 'left', to: 0 },
  { n: 2, label: '18/24 · 700', x: 44, y: -19, side: 'top', to: 18 },
  { n: 3, label: '14/21 · slate 600', x: -325, y: 63, side: 'left', to: 18 },
  { n: 4, label: '36 icon button', x: 855, y: 36, side: 'right', to: 537 },
  { n: 5, label: 'slot · 512 wide · gap 16', x: 855, y: 149, side: 'right', to: 537 },
  { n: 6, label: '40 tall · gap 12', x: 855, y: 281, side: 'right', to: 537 },
  { n: 7, label: 'optional note', x: -325, y: 281, side: 'left', to: 18 },
];
const parts: [string, string][] = [
  ['Panel', 'White, 20 radius, shadow-4, no border. 24 padding on every side.'],
  ['Heading', '18/24 bold (h3). Names the task or the result. Up to 2 lines.'],
  ['Description', '14/21 slate 600. One or two lines: what it applies to, or what happens next.'],
  ['Close', '36 icon button, 44 hit area, top right.'],
  ['Slot', 'Full width, 16 between items. The only part that scrolls.'],
  ['CTAs', 'Bottom right: secondary, then the main one. Never more than two.'],
  ['Footer note', 'Optional, left. A short hint or one link (“Download error report”).'],
  ['Scrim', 'Slate 900 at 48% over the whole page.'],
];

/* ---------- 02 ---------- */
const applies = 'Applies to the 5 selected questions';
const Label = ({ children }: { children: ReactNode }) => <span className={s.label}>{children}</span>;
const Chip = ({ children, x }: { children: ReactNode; x?: boolean }) => <span className={s.chip}>{children}{x ? <Icon name="x" size="sm" /> : null}</span>;
const FormFields = () => (
  <Panel width="medium" title="Add tags" description={applies} note="Repeats are skipped" actions={two('Cancel', 'Add 3 tags to 5 questions')}>
    <div>
      <Label>Tags</Label>
      <div className={s.chips}><Chip x>TCS NQT</Chip><Chip x>Infosys</Chip><Chip x>Hard set</Chip><span className={s.placeholder}>Add another…</span></div>
    </div>
    <Label>Already on these questions</Label>
    <div style={{ display: 'flex', gap: 8 }}><Chip>Number Series · 5 of 5</Chip><Chip>Placement 2026 · 3 of 5</Chip><Chip>Aptitude · 2 of 5</Chip></div>
  </Panel>
);
const steps = [
  'Answers save on their own. You can change any answer until you submit.',
  'Run your code as often as you like. Only what you submit is graded.',
  'You’ll get time alerts at 5 min and 1 min. At 0:00 your work is submitted for you.',
  'Stuck? Use Report an issue to reach your proctor.',
];
const Instructions = () => (
  <Panel width="medium" title="Before you start" description="Read the points below. The timer starts when you press Start test." actions={two('Back', 'Start test')}>
    <ol className={s.steps}>{steps.map((text, i) => <li key={text}><i>{i + 1}</i><span>{text}</span></li>)}</ol>
  </Panel>
);
const draftCards = (name: string) => (
  <div className={s.noLegend}><RadioGroup legend="Draft" name={name} defaultValue="continue">
    <Radio variant="card" value="continue" label="Continue draft" description="Pick up at Question 3" />
    <Radio variant="card" value="new" label="Start a new batch" description="The old draft stays in Drafts" />
  </RadioGroup></div>
);
const Choices = () => (
  <Panel title="Continue your draft?" description="You already have a draft for Quantitative Aptitude › Number Series with 3 questions (1 incomplete)." actions={two('Cancel', 'Continue')}>
    {draftCards('draft-slot')}
  </Panel>
);
const CheckList = () => (
  <Panel width="medium" title="8 questions found" description="number-series-set-3.xlsx · Number Series" note={<a className={s.textLink} href="#report" onClick={(e) => e.preventDefault()}>Download error report</a>} actions={two('Back', 'Add 5 questions')}>
    <div className={s.stats}>{[['5', 'Ready to add'], ['1', 'Looks like a duplicate'], ['2', 'Need a fix']].map(([n, label]) => <div key={label} className={s.stat}><b>{n}</b>{label}</div>)}</div>
    <div className={s.rows}>
      {[['Row 4', 'No correct answer marked', 'Fix'], ['Row 7', 'Difficulty is empty', 'Fix'], ['Row 2', 'Same as Q-0019 already in the bank', 'Compare']].map(([row, why, act]) => <div key={row}><span>{row}</span><span>{why}</span><a href="#row" onClick={(e) => e.preventDefault()}>{act}</a></div>)}
    </div>
  </Panel>
);
const Result = () => (
  <ModalSurface width="small">
    <div className={s.result}>
      <span className={s.okTile} aria-hidden="true"><Icon name="check" size="md" /></span>
      <ModalHeader description="Passed · 6 questions"><ModalTitle>Check: IAM core principles</ModalTitle></ModalHeader>
    </div>
    <ModalBody>
      <div className={s.earned}><span>PRS earned</span><b>+4</b><span>15 of 19 earned today</span></div>
      <div className={`${s.stats} ${s.joined}`}>{[['Score', '5 / 6'], ['Accuracy', '83%'], ['Time', '7 min']].map(([k, v]) => <div key={k} className={s.stat}>{k}<strong>{v}</strong></div>)}</div>
      <div className={s.line}><span><Icon name="sparkle" size="sm" /> What this check showed</span><span>AI review <Icon name="chevron-down" size="sm" /></span></div>
    </ModalBody>
    <ModalFooter>
      <Button variant="secondary" label="Review answers" />
      <Button variant="primary" label="Next: Least privilege" icon={<Icon name="arrow-right" size="sm" />} iconPosition="trailing" />
    </ModalFooter>
  </ModalSurface>
);
const Preview = () => (
  <div style={{ width: 900, height: 520 }}>
    <Panel width="full" title="Student preview" description="Question 3 as students see it in the test" actions={two('Show answer', 'Close')}>
      <span>Find the missing number: 7, 14, 28, 56, ?</span>
      <div className={s.options}>{[['A', '84'], ['B', '112'], ['C', '98'], ['D', '70']].map(([k, v]) => <div key={k} className={s.line} style={{ justifyContent: 'flex-start' }}><b>{k}</b>{v}</div>)}</div>
    </Panel>
  </div>
);

/* ---------- 03, 04 ---------- */
const today: string[][] = [
  ['Continue your draft?', 'Q09', 'Choices', 'Card', 'Not drawn', 'Not drawn', '—', 'Small 420'],
  ['Add tags', 'Q11, Q02', 'Form fields', '520, 480', '45%', '96 from top', '40, 44', 'Medium 560'],
  ['Create assessment', 'Q12, Q02', 'Form fields', '580, 560', '45%', '70, 80 from top', '44', 'Medium 560'],
  ['Create variants', 'Q02', 'Form fields', '560', '48%', '120 from top', '44', 'Medium 560'],
  ['Upload questions', 'Q10, Q02', 'File drop, then a list', '520, 513', '48%', '120 from top', '40, 44', 'Medium 560, one panel'],
  ['PRS details', '13 (A08)', 'Result', '520', '55%', 'Centred', '48', 'Medium 560'],
  ['Student preview', 'Q04', 'Preview', 'Up to 1360', '55%', '24 margin', '—', 'Full. CTAs move down'],
];
const elsewhere: string[][] = [
  ['Dialog', 'A short task or something to read, finished or dropped before going on', 'Add tags · PRS details'],
  ['Confirmation dialog (54)', 'One question before something is lost', 'Leave this test? · Delete this draft?'],
  ['Snackbar (49)', 'The action is easy to undo. Do it straight away and offer Undo', 'Tags added to 5 questions · Undo'],
  ['Toast (48)', 'News that doesn’t need an answer', 'Check passed · +4 PRS'],
  ['Popover (29)', 'A quick look or a setting next to its button; the page stays usable', 'Notifications · Filter'],
  ['Side sheet', 'A longer task that needs the page beside it for reference', 'Share shortlist (P02)'],
  ['Page', 'More than four steps, or something people will come back to', 'Assessment builder · Day complete'],
];

/* ---------- 05 ---------- */
const Tags = ({ value }: { value?: string }) => <TextField label="Tags" placeholder="Search or create a tag…" defaultValue={value} />;
const addTags = (extra: Partial<Parameters<typeof Panel>[0]>) => <Panel title="Add tags" description={applies} {...extra} />;

/* ---------- 06 ---------- */
const Closes = () => <span className={s.ok}><b>Closes</b></span>;
const Nothing = () => <span className={s.off}>Does nothing</span>;

/* ---------- 07 ---------- */
const points: [string, string][] = [
  ['Under 768: bottom sheet', 'Dialogs without text fields sit at the bottom edge at full width, with 20 radius on top.'],
  ['Under 480: full screen', 'Dialogs with text fields fill the screen so the keyboard doesn’t cover them. Heading and CTAs stay fixed.'],
  ['CTAs', 'Side by side and equal width. If a label doesn’t fit, they stack with the main one on top.'],
  ['Closing', 'Swipe down closes a sheet wherever Esc would.'],
];

/* ---------- 08 ---------- */
const Slot = ({ children = 'Fields', row }: { children?: ReactNode; row?: boolean }) => (
  <div className={s.slotArea} data-row={row || undefined}>{row ? children : <><b>Slot</b><span>{children}</span></>}</div>
);
const Use = ({ ok, note, children }: { ok?: boolean; note: string; children: ReactNode }) => (
  <div className={t.uCell}>
    <div className={`${t.uWell} ${s.well}`}><Zoom at={0.82}>{children}</Zoom></div>
    <div className={`${t.uRule} ${ok ? t.uDo : t.uDont}`} />
    <p className={t.note2}><b className={ok ? t.okText : t.noText}>{ok ? 'Do.' : 'Don’t.'}</b> {note}</p>
  </div>
);

/* ---------- 11, 12 ---------- */
const tokens: TokenGroup[] = [{ rows: [
  ['Width S / M / full', <>--modal-w-sm · --modal-w-md · --modal-w-full <New /></>, '—', '420 · 560 · 1360', '420 · 560 · 1360'],
  ['Radius', '--modal-radius', '--radius-xl', '20', '20'],
  ['Shadow', <>--modal-shadow <New /></>, '--shadow-4', '0 24 56 −20 · slate 900 35%', 'shadow-4'],
  ['Padding / slot gap', <>--modal-p · --modal-gap <New /></>, '--space-6 · --space-4', '24 · 16', '24 · 16'],
  ['Scrim', <>--modal-scrim <New /></>, '--opacity-scrim', '--slate-900 at 48%', '48%'],
  ['Layers', '—', '--z-overlay · --z-modal', '40 · 45', '40 · 45'],
  ['Heading', <>--modal-title <New /></>, '--type-h3 · --text-primary', '18/24 · 700 · --slate-900', '#0F172A', 'slate-900'],
  ['Description', <>--modal-desc <New /></>, '--text-secondary', '14/21 · 400 · --slate-600', '#475569', 'slate-600'],
  ['Motion in / out', '—', '--dur-slow · --dur-base', '280 · 200ms', '280 · 200ms'],
] }];
const properties: PropRow[] = [
  ['ModalBody children', 'ReactNode', '—', 'The slot. Any Gateway component or text.'],
  ['ModalTitle children', 'ReactNode', 'required', 'The heading.'],
  ['*ModalHeader description', 'ReactNode', '—', 'Lines under the heading, linked with aria-describedby.'],
  ['ModalFooter children', 'ReactNode', '—', 'One or two Buttons, secondary first.'],
  ['*ModalFooter note', 'ReactNode', '—', 'Hint or link on the left.'],
  ['width', "'small' | 'medium' | 'large' | 'full'", "'medium'", '420, 560, 720, or the window minus 48. Atlassian has x-large instead of full.'],
  ['onClose', '(event) => void', '—', 'Close button, Esc, scrim or swipe. Not called while isLoading.'],
  ['shouldCloseOnOverlayClick', 'boolean', 'true', 'Turned off when hasUnsavedChanges is on.'],
  ['autoFocus', 'boolean | RefObject', 'true', 'Pass a ref to start somewhere other than the default.'],
  ['shouldReturnFocus', 'boolean | RefObject', 'true', 'Pass a ref when the button that opened it no longer exists.'],
  ['*isLoading', 'boolean', 'false', 'Working state: spinner in the main CTA, closing off.'],
  ['*hasUnsavedChanges', 'boolean', 'false', 'Closing asks “Discard your changes?” in the same panel.'],
];

export function DialogGuidelines() {
  return (
    <div className={t.page}>
      <Hero
        title="Dialog"
        lead="A panel over the page for one short task. Heading and description sit on top, CTAs at the bottom, and the middle is a slot for whatever the task needs: form fields, instructions, choices or results. To ask one question before something happens, use the Confirmation dialog (54)."
        meta="From boards 13, 18c, Q02–Q12 · 23 Dec 2026 · Proposed"
      />

      <Section n="01" title="Anatomy" lead="Everything except the slot is fixed, so every dialog opens and closes the same way.">
        <div>
          <div className={`${s.stage} ${t.dots}`}>
            <div className={s.figure} inert>
              <Panel width="medium" title="Heading" description="Description: what this is about, or what it applies to" note="Footer note" actions={two('Cancel', 'Main action')}>
                <div className={s.slotArea} data-big><b>Slot</b><span>Form fields, instructions, a list, results…</span></div>
              </Panel>
              <Callouts items={callouts} />
            </div>
          </div>
          <p className={s.caption}>Dialog, medium 560. Dashed = slot.</p>
        </div>
        <ol className={t.legend4}>
          {parts.map(([name, text], i) => <li key={name}><span className={t.pnumLight}>{i + 1}</span><div><h3>{name}</h3><p>{text}</p></div></li>)}
        </ol>
      </Section>

      <Section n="02" title="What goes in the slot" lead="Six examples from our screens, scaled down to fit. Heading, description and CTAs don’t move; only the slot changes.">
        <div className={s.three}>
          <Figure name="Form fields" note="Up to about five fields. The main CTA says exactly what will happen."><Shade size="tall" at={0.7}><FormFields /></Shade></Figure>
          <Figure name="Instructions as text" note="A numbered list when order matters, short paragraphs when it doesn’t. Text from board 18c, where it’s a page."><Shade size="tall" at={0.7}><Instructions /></Shade></Figure>
          <Figure name="Choices" note="Two or three radio cards, with the likely one picked. Fits Small."><Shade size="tall" at={0.75}><Choices /></Shade></Figure>
          <Figure name="A list to check" note="Upload’s third step. When a task has steps, the slot, heading and CTAs change; the panel stays open."><Shade size="tall" at={0.7}><CheckList /></Shade></Figure>
          <Figure name="A result" note="Something to read, with one next step. Can show the outcome icon beside the heading."><Shade size="tall" at={0.6}><Result /></Shade></Figure>
          <Figure name="A full-size preview" note="Full width, up to 1360. “Show answer” moves from the header to the bottom, like every other CTA."><Shade size="tall" at={0.42}><Preview /></Shade></Figure>
        </div>
        <div className={s.two}>
          <Rules head={['Slot rule', 'Detail']} rows={[['Can hold', 'Any Gateway component, following its own spec'], ['Can’t hold', 'CTAs, a second heading at 18, or another dialog'], ['Too tall', 'The slot scrolls; heading and CTAs stay in view'], ['Too much', 'More than five fields or four steps needs a page']]} />
          <Rules head={['Size', 'Width', 'Position']} rows={[['Small', '420', 'Centred'], ['Medium', '560', '96 from the top, so the heading stays put'], ['Large', '720', 'As Medium. Not used yet'], ['Full', 'Window minus 48, max 1360', '24 margin on all sides']]} />
        </div>
      </Section>

      <Section n="03" title="Where we use it today" lead="Seven dialogs, each drawn a little differently. The last column is what each one becomes.">
        <Rules head={['Dialog', 'Screen', 'Slot', 'Width', 'Scrim', 'Position', 'CTAs', 'With this spec']} rows={today} />
      </Section>

      <Section n="04" title="Dialog or something else?" lead="A dialog stops people. Use it only when stopping them is the point.">
        <Rules head={['Use', 'When', 'From our screens']} rows={elsewhere} />
      </Section>

      <Section n="05" title="States" lead="CTAs stay at the bottom in every state; errors go in the slot.">
        <div className={s.three}>
          <Figure name="Main CTA off" note="The footer note says what’s missing."><Shade>{addTags({ note: 'Pick one or more', actions: two('Cancel', 'Add tags', { off: true }), children: <Tags /> })}</Shade></Figure>
          <Figure name="Working" note="Spinner in the CTA. Esc and the scrim do nothing until it finishes."><Shade>{addTags({ isLoading: true, actions: two('Cancel', 'Adding…'), children: <Tags value="TCS NQT" /> })}</Shade></Figure>
          <Figure name="Failed" note="Stays open with everything typed. The alert goes at the top of the slot.">
            <Shade at={0.75}>{addTags({ actions: two('Cancel', 'Try again'), children: <><div className={s.alert}><Icon name="circle-alert" size="sm" />Couldn’t add the tags. Check your connection and try again.</div><Tags value="TCS NQT" /></> })}</Shade>
          </Figure>
          <Figure name="Field error" note="Shown under the field on submit; focus moves to the first one.">
            <Shade><Panel title="Create assessment" description="From 12 selected questions · 18 marks" actions={two('Cancel', 'Continue')}><TextField label="Assessment name" error="Enter a name for the assessment" /></Panel></Shade>
          </Figure>
          <Figure name="Long content" note="The slot scrolls. A 1px line appears above the CTAs while there’s more below.">
            <Shade>
              <div style={{ display: 'flex', height: 318, width: 420 }}>
                {addTags({ actions: two('Cancel', 'Add tags', { off: true }), children: <><Tags />{[['TCS NQT', '412 questions'], ['Placement 2026', '1,020 questions'], ['Sequences', '86 questions']].map(([k, v]) => <div key={k} className={s.listRow}><span>{k}</span><span>{v}</span></div>)}</> })}
              </div>
            </Shade>
          </Figure>
          <Figure name="Closing with changes" note="The same panel swaps to a confirmation (54). Never a second dialog on top.">
            <Shade><Ask title="Discard your changes?" description="The 3 tags you picked won’t be added." confirmText="Discard" cancelText="Keep editing" /></Shade>
          </Figure>
        </div>
      </Section>

      <Section n="06" title="Closing" lead="What each way out does. Cancel always means “nothing changed”.">
        <Rules head={['Situation', 'Close button', 'Esc', 'Click on scrim', 'Enter']} rows={[
          ['Nothing changed', <Closes />, <Closes />, <Closes />, 'Presses the main CTA, except in a text area or tag field'],
          ['Something changed', 'Asks “Discard your changes?”', 'Asks first', <Nothing />, 'Same'],
          ['Working', 'Off', <Nothing />, <Nothing />, <Nothing />],
        ]} />
        <Rules head={['Rule', 'Detail']} rows={[
          ['Opens from', 'Something the person did. Never on page load, and never on a timer.'],
          ['One at a time', 'A dialog never opens another dialog. Swap the content in the same panel instead. The page behind doesn’t scroll.'],
          ['After it closes', 'The result shows on the page, with a snackbar and Undo where that’s possible.'],
          ['Motion', 'Panel fades in and grows from 98% over 280ms (ease-enter); scrim fades with it. Leaves in 200ms. Reduced motion: no growing, just the fade.'],
        ]} />
      </Section>

      <Section n="07" title="Small screens" lead="Same content and order, moved within thumb reach.">
        <div className={s.phones}>
          <div className={s.phone} inert>
            <Panel title="Continue your draft?" description="Number Series · 3 questions (1 incomplete)" actions={two('Cancel', 'Continue')}>{draftCards('draft-phone')}</Panel>
          </div>
          <div className={s.phone} data-full inert>{addTags({ actions: two('Cancel', 'Add tags', { off: true }), children: <Tags /> })}</div>
          <div className={s.points}>{points.map(([name, text]) => <div key={name}><h3>{name}</h3><p>{text}</p></div>)}</div>
        </div>
      </Section>

      <Section n="08" title="Usage guidelines" lead="Three pairs: do on top, don’t below.">
        <div className={s.three}>
          <Use ok note="The main CTA says what will happen, with the numbers."><Panel title="Add tags" description={applies} actions={two('Cancel', 'Add 3 tags to 5 questions')}><Slot /></Panel></Use>
          <Use ok note="One or two CTAs, always at the bottom."><Panel title="Create assessment" description="From 12 selected questions · 18 marks" actions={two('Cancel', 'Continue')}><Slot /></Panel></Use>
          <Use ok note="Good news goes in a snackbar."><div className={s.snack}><span>Tags added to 5 questions</span><b>Undo</b></div></Use>
          <Use note="“OK” makes people read back up to find out what they’re agreeing to."><Panel title="Add tags" actions={two('Cancel', 'OK')}><Slot /></Panel></Use>
          <Use note="CTAs inside the slot. People can’t tell which one finishes the task."><Panel title="Create assessment" description="From 12 selected questions · 18 marks" actions={two('Cancel', 'Continue')}><Slot row><Button variant="secondary" label="Save draft" /><Button variant="secondary" label="Preview" /></Slot></Panel></Use>
          <Use note="A dialog with an empty slot and only “OK” stops work for nothing."><Panel title="Tags added" description="3 tags were added to 5 questions." actions={<Button variant="primary" label="OK" />} /></Use>
        </div>
      </Section>

      <Section n="09" title="Accessibility" lead="Keyboard and screen reader.">
        <Rules head={['Topic', 'Rule']} rows={[
          ['Role', <><Code>role="dialog"</Code> with <Code>aria-modal="true"</Code>. The heading is linked with <Code>aria-labelledby</Code>, the description with <Code>aria-describedby</Code>.</>],
          ['First focus', 'The first field or picked option in the slot. If the slot is only text, the heading.'],
          ['While open', 'Tab stays inside. The page behind is inert, so screen readers can’t wander into it.'],
          ['On close', 'Focus goes back to the button that opened it. If that’s gone, to the page title.'],
          ['Steps', 'Focus moves to the new heading on every step so the change is announced.'],
          ['Working and errors', <>“Adding…” is announced politely; a failure uses <Code>role="alert"</Code>.</>],
          ['Zoom', 'At 200% the slot scrolls and the CTAs stay reachable.'],
        ]} />
      </Section>

      <Section n="10" title="Against Gateway foundations" lead="What the boards and the style guide do differently, and what this spec settles.">
        <div className={s.three}>
          <div className={t.warn}><h3>Scrim: 48 or 50</h3><p>The Modal rules say 50%, the opacity token says 48%, and boards use 45, 48 and 55. This spec uses the token, 48%. The Modal rules need the same number.</p></div>
          <div className={t.warn}><h3>Headings in three styles</h3><p>20/28, 18/24 and 16/20, some at weight 600. All become h3: 18/24 at 700.</p></div>
          <div className={t.warn}><h3>No Large token</h3><p>The Modal rules list 720, but tokens.css has only 420 and 560. Add it when a dialog first needs it.</p></div>
        </div>
      </Section>

      <Section n="11" title="Tokens" lead="Component → semantic → primitive.">
        <Tokens groups={tokens} />
      </Section>

      <Section n="12" title="Properties" lead="Named after Atlassian’s Modal dialog, like Data table (51). GATEWAY marks our additions, in the same naming style.">
        <Props rows={properties} />
        <p className={t.foot}>Story IDs when built: <Code>gateway-components-dialog--guidelines</Code>, <Code>--playground</Code>. Inventory row A-T07.</p>
      </Section>

      <Section n="13" title="Spec for code" lead="Machine-readable version of this page. Engineers and code assistants read this first: where the source is, copy-paste code, and every prop.">
        <DialogSpec />
      </Section>
    </div>
  );
}
