import type { ReactNode } from 'react';
import { Button } from '../../Button';
import { Icon, type IconName } from '../../Icon';
import { Link } from '../../Link';
import { Tooltip, type TooltipPlacement } from '../Tooltip';
import s from './TooltipGuidelines.module.css';

/* The Tooltip page, written from the PDF: same sections, numbers, wording and order. */

const Code = ({ children }: { children: ReactNode }) => <code className={s.code}>{children}</code>;
const go = (e: { preventDefault: () => void }) => e.preventDefault();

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

function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className={s.tableWrap}>
      <table className={s.table}>
        <thead>
          <tr>{head.map((h) => <th key={h}>{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>{r.map((c, j) => <td key={j}>{j === 0 ? <b>{c}</b> : c}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Pair({ good, bad, goodNote, badNote }: { good: ReactNode; bad: ReactNode; goodNote: ReactNode; badNote: ReactNode }) {
  return (
    <div className={s.pair}>
      <div>
        <div className={s.well}>{good}</div>
        <p className={`${s.verdict} ${s.do}`}><b>Do.</b> {goodNote}</p>
      </div>
      <div>
        <div className={s.well}>{bad}</div>
        <p className={`${s.verdict} ${s.dont}`}><b>Don&apos;t.</b> {badNote}</p>
      </div>
    </div>
  );
}

function LCard({ demo, children }: { demo: ReactNode; children: ReactNode }) {
  return (
    <div className={s.lcard}>
      <div>{demo}</div>
      <div className={s.lcap}>{children}</div>
    </div>
  );
}

/** A square icon button, the trigger in most of the PDF's examples. */
function IconBtn({ icon, label, disabled, focus }: { icon: IconName; label: string; disabled?: boolean; focus?: boolean }) {
  return (
    <button type="button" className={`${s.iconBtn} ${focus ? s.iconBtnFocus : ''}`} aria-label={label} aria-disabled={disabled || undefined} onClick={go}>
      <Icon name={icon} size="sm" />
    </button>
  );
}

/** A tooltip shown in place, with its trigger, for the page's examples. */
function Shown({ content, description, placement = 'top', icon = 'eye', label, disabled, focus, side, tall }: {
  content: ReactNode; description?: string; placement?: TooltipPlacement; icon?: IconName; label?: string; disabled?: boolean; focus?: boolean; side?: boolean; tall?: boolean;
}) {
  return (
    <div
      className={side ? s.tipStageSide : s.tipStage}
      style={placement === 'left' ? { justifyContent: 'flex-end', paddingRight: 48 } : tall ? { paddingTop: 104 } : undefined}
    >
      <Tooltip open content={content} description={description} placement={placement}>
        <IconBtn icon={icon} label={label ?? String(content)} disabled={disabled} focus={focus} />
      </Tooltip>
    </div>
  );
}

/* ---------- 01 Anatomy ---------- */
function Anatomy() {
  return (
    <>
      <div className={s.anatStage}>
        <div className={s.figTip}>
          <div className={s.figTipReal}>
            <span>Shown at 3× · real size:</span>
            <Tooltip open content="Watch live here" placement="top"><span className={s.anchor} /></Tooltip>
          </div>
          <div className={s.figTipBox}>
            <span>
              <Tooltip open content="Watch live here"><IconBtn icon="eye" label="Watch live here" /></Tooltip>
            </span>
          </div>
          <span className={s.cl} style={{ left: 20, top: 85 }}><span className={s.cn}>1</span>Container</span>
          <span className={s.ln} style={{ left: 120, top: 96, width: 150, height: 1 }} />
          <span className={s.cl} style={{ left: 20, top: 175 }}><span className={s.cn}>4</span>Gap · 8px</span>
          <span className={s.ln} style={{ left: 110, top: 186, width: 326, height: 1 }} />
          <span className={s.ln} style={{ left: 606, top: 96, width: 134, height: 1 }} />
          <span className={s.cl} style={{ left: 740, top: 85 }}><span className={s.cn}>2</span>Label · 12 / 18 semibold</span>
          <span className={s.ln} style={{ left: 447, top: 156, width: 293, height: 1 }} />
          <span className={s.cl} style={{ left: 740, top: 140 }}><span className={s.cn}>3</span><span>Arrow · 5px, points at the<br />trigger</span></span>
          <span className={s.ln} style={{ left: 497, top: 244, width: 243, height: 1 }} />
          <span className={s.cl} style={{ left: 740, top: 233 }}><span className={s.cn}>5</span>Trigger · icon button</span>
        </div>
      </div>
      <ol className={s.legend}>
        <li><span className={s.pnum}>1</span><p><strong>Container</strong> — <Code>bg-tooltip</Code> (grey-950), <Code>radius-md</Code>, padding 6 × 10, <Code>shadow-md</Code>. Max 240px wide, then wraps.</p></li>
        <li><span className={s.pnum}>2</span><p><strong>Label</strong> — 12 / 18 semibold, <Code>text-inverse</Code> (14.7:1). Plain text only: no links, buttons or icons.</p></li>
        <li><span className={s.pnum}>3</span><p><strong>Arrow</strong> — 5px triangle on the side facing the trigger, centred on it.</p></li>
        <li><span className={s.pnum}>4</span><p><strong>Gap</strong> — 8px between arrow tip and trigger.</p></li>
        <li><span className={s.pnum}>5</span><p><strong>Trigger</strong> — The element it describes: icon button, disabled button, truncated text or a data point.</p></li>
      </ol>
      <div>
        <div className={s.specHead}><b>Component spec · Tooltip</b><span>Built from the 3 tooltips in use today</span></div>
        <Table
          head={['PROPERTY', 'VALUE']}
          rows={[
            ['Background', <><Code>--color-bg-tooltip</Code> → <Code>grey-950</Code> #1D2939 (new alias)</>],
            ['Text', <>12 / 18 · 600 · <Code>text-inverse</Code> · second line 400 <Code>grey-300</Code></>],
            ['Padding', <>6 × 10 ( <Code>spacing-6</Code> · <Code>spacing-8</Code> + <Code>spacing-2</Code> )</>],
            ['Radius', <><Code>radius-md</Code> 6</>],
            ['Shadow', <Code>shadow-md</Code>],
            ['Arrow', '5px, same colour, centred on the trigger'],
            ['Width', 'Fits content · max 240px, then wraps · max 3 lines'],
            ['Gap', '8px from the trigger'],
            ['Position', 'Above by default; flips below, then right or left, to stay on screen'],
            ['Show', 'Hover after 300ms · keyboard focus at once'],
            ['Hide', 'Pointer leaves trigger and tooltip (100ms grace) · blur · Esc'],
            ['Motion', 'Fade 120ms; none with reduced motion'],
          ]}
        />
      </div>
    </>
  );
}

/* ---------- 02 Variants ---------- */
function Variants() {
  return (
    <div className={s.g4}>
      <LCard demo={<Shown content="Watch live here" />}>
        <h3>Label</h3><p>Names an icon-only button. Live board quick-view icons (Card actions).</p>
      </LCard>
      <LCard demo={<Shown content="Student offline · last seen 2m ago" icon="mic" label="Unmute" disabled />}>
        <h3>Why disabled</h3><p>Says why a control can’t be used and what to wait for. Live board, Button spec.</p>
      </LCard>
      <LCard demo={
        <div className={s.tipStage}>
          <Tooltip open content="Placement drive 2026 · Coding round 2"><span className={s.trunc} tabIndex={0}>Assessment · Placeme…</span></Tooltip>
        </div>
      }>
        <h3>Full text</h3><p>Shows the whole of a truncated name. Breadcrumb, Assessment card title.</p>
      </LCard>
      <LCard demo={
        <div className={s.tipStage}>
          <Tooltip open content="Full proctor page" description="Live view, face match, logs, fraud limits">
            <Button variant="primary" size="sm" label="Open details" icon={<Icon name="arrow-up-right" size="sm" />} iconPosition="trailing" />
          </Tooltip>
        </div>
      }>
        <h3>Description</h3><p>Two lines: what it is, then what’s inside. Live board “Open details”.</p>
      </LCard>
    </div>
  );
}

/* ---------- 03 Placement ---------- */
function Placement() {
  return (
    <div className={s.g4}>
      <LCard demo={<Shown content="Watch live here" placement="top" />}><h3>Top · default</h3><p>Centred above the trigger.</p></LCard>
      <LCard demo={<div className={s.tipStage} style={{ alignItems: 'flex-start', paddingTop: 12, paddingBottom: 44 }}><Tooltip open content="Watch live here" placement="bottom"><IconBtn icon="eye" label="Watch live here" /></Tooltip></div>}><h3>Bottom</h3><p>When there isn’t room above (top bar, first table row).</p></LCard>
      <LCard demo={<Shown content="Watch live here" placement="right" side />}><h3>Right</h3><p>Icon rails on the left edge.</p></LCard>
      <LCard demo={<Shown content="Watch live here" placement="left" side />}><h3>Left</h3><p>Controls on the right edge of the screen.</p></LCard>
    </div>
  );
}

/* ---------- 04 States & timing ---------- */
function States() {
  return (
    <>
      <div className={s.g4}>
        <LCard demo={<div className={s.tipStage}><IconBtn icon="eye" label="Watch live here" /></div>}><b>Hidden</b>: Nothing until hover or focus.</LCard>
        <LCard demo={<Shown content="Watch live here" />}><b>Hover</b>: After 300ms.</LCard>
        <LCard demo={<Shown content="Watch live here" focus />}><b>Keyboard focus</b>: At once, with the focus ring.</LCard>
        <LCard demo={<Shown content="Student offline · last seen 2m ago" icon="mic" label="Unmute" disabled />}>
          <b>On a disabled control</b>: Use <Code>aria-disabled</Code>, not <Code>disabled</Code>, so it can still get hover and focus.
        </LCard>
      </div>
      <div className={`${s.lcard} ${s.gap6}`}>
        <div className={s.tlWrap}>
          <div className={s.tl}>
            <span style={{ left: 0, top: 6 }}><b>Pointer enters</b></span>
            <span style={{ left: '29%', top: 6 }}><b>300ms</b> · fades in 120ms</span>
            <span style={{ left: '74%', top: 6 }}><b>Pointer leaves</b></span>
            <span style={{ left: '87%', top: 6 }}><b>+100ms</b> hides</span>
            <span className={`${s.tlLine} ${s.tlFaint}`} style={{ left: 0, width: '100%', top: 58 }} />
            <span className={`${s.tlLine} ${s.tlGrey}`} style={{ left: 0, width: '29%' }} />
            <span className={`${s.tlLine} ${s.tlBlue}`} style={{ left: '29%', width: '51%' }} />
            <span className={`${s.tlLine} ${s.tlGrey}`} style={{ left: '80%', width: '7%' }} />
            <span className={s.tlTick} style={{ left: 0 }} />
            <span className={s.tlTick} style={{ left: '29%' }} />
            <span className={s.tlTick} style={{ left: '80%' }} />
            <span className={s.tlTick} style={{ left: '87%' }} />
          </div>
        </div>
        <div className={s.lcap}><b>Hover timing</b>: 300ms delay so it doesn’t flash while the pointer passes; keyboard focus shows it at once. Moving onto the tooltip keeps it open, so it can be read or selected.</div>
      </div>
    </>
  );
}

/* ---------- 05 Tooltip, popover or helper text? ---------- */
function Choose() {
  return (
    <div className={s.g3}>
      <LCard demo={<Shown content="Watch live here" />}><h3>Tooltip</h3><p>Short, optional extra: a name, a reason, the full text. Never needed to finish the task.</p></LCard>
      <LCard demo={
        <div className={s.popover}>
          <b>Extend time</b>
          <span>Add minutes for this student.</span>
          <Link href="#" kind="standalone" size="sm" onClick={go}>Add 10 min</Link>
        </div>
      }><h3>Popover</h3><p>Has a link, button or input, or needs a click to open.</p></LCard>
      <LCard demo={<div className={s.helper}><b>Extra time</b><span>Applies to this attempt only.</span></div>}><h3>Helper text</h3><p>Information everyone needs, including on touch screens. Show it on the page.</p></LCard>
    </div>
  );
}

/* ---------- 07 Usage ---------- */
function Usage() {
  return (
    <div className={s.pairs}>
      <Pair
        good={<Shown content="Student offline · last seen 2m ago" icon="mic" label="Unmute" disabled />}
        bad={<Shown content="Disabled" icon="mic" label="Unmute" disabled />}
        goodNote="Say why it’s disabled and what changes it."
        badNote="Repeat what the user can already see."
      />
      <Pair
        good={<Shown content="Watch live here" />}
        bad={<Shown tall content="Click this button to open the live camera view of this student in a larger panel on the right side of the screen." />}
        goodNote="Keep it to a short phrase."
        badNote="Write a paragraph. Use helper text or a popover instead."
      />
      <Pair
        good={
          <div className={s.tipStage}>
            <Tooltip open content="Full proctor page" description="Live view, face match, logs, fraud limits">
              <Button variant="primary" size="sm" label="Open details" icon={<Icon name="arrow-up-right" size="sm" />} iconPosition="trailing" />
            </Tooltip>
          </div>
        }
        bad={<Shown content={<>Watch live · <Link href="#" kind="inline" onClick={go}>Settings</Link></>} />}
        goodNote="Use a second line for what’s inside."
        badNote="Put a link or button inside; it can’t be reached."
      />
      <Pair
        good={<div className={s.helper}><b>Negative marking</b><span>−0.25 for each wrong answer.</span></div>}
        bad={
          <div className={s.tipStage}>
            <Tooltip open content="−0.25 for each wrong answer">
              <span className={s.helper}><b>Negative marking <Icon name="info" size="sm" /></b></span>
            </Tooltip>
          </div>
        }
        goodNote="Show rules everyone needs on the page."
        badNote="Hide exam rules in a tooltip; touch users never see them."
      />
    </div>
  );
}

/* ---------- page ---------- */
export function TooltipGuidelines() {
  return (
    <div className={s.page}>
      <header className={s.hero}>
        <p className={s.eyebrow}>SkillWiz design system · Components</p>
        <h1 className={s.title}>Tooltip</h1>
        <p className={s.lead}>A small dark label that appears on hover or focus to name an icon, explain why something is disabled, or show text that was cut off.</p>
        <p className={s.heroNote}>Added 8 Dec 2026. Built from the three tooltips in use: Live board card actions, the Button spec’s disabled hint and the Breadcrumb full name.</p>
      </header>

      <Section n="01" title="Anatomy" lead="The label tooltip at 3×, on an icon button."><Anatomy /></Section>
      <Section n="02" title="Variants" lead="Four uses, all seen in the screens today."><Variants /></Section>
      <Section n="03" title="Placement" lead="Above by default; flips to stay on screen."><Placement /></Section>
      <Section n="04" title="States & timing" lead="When it shows and when it goes."><States /></Section>
      <Section n="05" title="Tooltip, popover or helper text?" lead="Pick by whether the info is optional and whether it needs a click."><Choose /></Section>

      <Section n="06" title="Behaviour" lead="Content, showing, dismissing, touch and the live test.">
        <Table
          head={['RULE', 'BEHAVIOUR']}
          rows={[
            ['Content', 'One idea, at most 3 lines (about 80 characters). Sentence case, no full stop for single labels.'],
            ['Show', 'Mouse: hover 300ms. Keyboard: on focus, at once. Never on click; a click runs the control.'],
            ['Stay open', 'While the pointer is on the trigger or the tooltip, or the trigger has focus (WCAG 1.4.13: hoverable, persistent).'],
            ['Dismiss', 'Esc hides it without moving focus. Moving away hides it after 100ms.'],
            ['One at a time', 'Showing a new tooltip hides the old one at once, with no delay between neighbours.'],
            ['Position', 'Above by default. Flips to stay fully on screen; never covers the trigger.'],
            ['Touch', <>No hover on touch, so nothing important lives only in a tooltip. Icon buttons also have <Code>aria-label</Code>; reasons for disabled controls also appear as helper text on small screens.</>],
            ['Live test', 'Students see no tooltips that carry exam instructions. Icon buttons in the exam have visible labels or tooltips that only repeat them.'],
          ]}
        />
      </Section>

      <Section n="07" title="Usage guidelines" lead="Four ways tooltips go wrong."><Usage /></Section>

      <Section n="08" title="Accessibility" lead="Role, label vs description, disabled controls.">
        <Table
          head={['TOPIC', 'RULE']}
          rows={[
            ['Role', <>The tooltip has <Code>role=&quot;tooltip&quot;</Code> and an <Code>id</Code>.</>],
            ['Label', <>Icon-only button: the tooltip text is the name. Use <Code>aria-label</Code> (or <Code>aria-labelledby</Code> → tooltip id) with the same words.</>],
            ['Description', <>Extra info: the trigger gets <Code>aria-describedby</Code> → tooltip id.</>],
            ['Disabled', <><Code>aria-disabled=&quot;true&quot;</Code> keeps the control focusable so its tooltip can be read; block the action in code.</>],
            ['Contrast', <>White on grey-950: 14.7:1. Second line <Code>grey-300</Code> on grey-950 meets 4.5:1.</>],
            ['Esc', 'Esc hides the tooltip without closing the dialog or panel it sits in.'],
            ['Motion', 'Fade only, 120ms; none with reduced motion.'],
          ]}
        />
      </Section>

      <Section n="09" title="Tokens" lead="One new colour alias and two sizes.">
        <Table
          head={['ELEMENT', 'TOKENS']}
          rows={[
            ['Colour', <><Code>--color-bg-tooltip</Code> (new → <Code>--color-grey-950</Code> ) · <Code>--color-text-inverse</Code> · second line <Code>--color-grey-300</Code></>],
            ['Type', <><Code>--font-size-12</Code> / <Code>--line-height-18</Code> · <Code>--font-weight-semibold</Code></>],
            ['Box', <><Code>--radius-md</Code> · <Code>--shadow-md</Code> · <Code>--spacing-6</Code> · <Code>--spacing-8</Code> · <Code>--spacing-2</Code></>],
            ['Size (new)', <><Code>--size-tooltip-max</Code> 240 · <Code>--size-tooltip-arrow</Code> 5</>],
          ]}
        />
      </Section>
    </div>
  );
}
