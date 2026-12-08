import type { ReactNode } from 'react';
import { Tooltip, type TooltipPlacement } from '../Tooltip';
import { Button } from '../../Button';
import { Icon, type IconName } from '../../Icon';
import { Link } from '../../Link';
import { base, c, Callout, Card, cv, DoDont, Hero, Legend, Rule, Section, SpecCard, Table, toks } from '../../shared/docs/specKit';
import s from './TooltipGuidelines.module.css';

/* The Tooltip page, written from the PDF: same sections, numbers, wording and order. */

const go = (e: { preventDefault: () => void }) => e.preventDefault();
const tt = (...p: string[]) => toks(...p.map((x) => `tooltip.${x}`));

/** The square icon button every example points at. */
function IconBtn({ icon, label, disabled, focus }: { icon: IconName; label: string; disabled?: boolean; focus?: boolean }) {
  return (
    <button type="button" className={`${s.iconBtn} ${focus ? s.iconBtnFocus : ''}`} aria-label={label} aria-disabled={disabled || undefined} onClick={go}>
      <Icon name={icon} size="sm" />
    </button>
  );
}

/** A tooltip held open on its trigger, for the page's figures. */
function Shown({ content, description, placement = 'top', icon = 'eye', label, disabled, focus, tall }: {
  content: ReactNode; description?: string; placement?: TooltipPlacement; icon?: IconName; label?: string; disabled?: boolean; focus?: boolean; tall?: boolean;
}) {
  const side = placement === 'left' || placement === 'right';
  const style = placement === 'left' ? { justifyContent: 'center', paddingLeft: 130 } : tall ? { paddingTop: 104 } : placement === 'bottom' ? { paddingTop: 12, paddingBottom: 44, alignItems: 'flex-start' } : undefined;
  return (
    <div className={side ? s.tipStageSide : s.tipStage} style={style}>
      <Tooltip open content={content} description={description} placement={placement}>
        <IconBtn icon={icon} label={label ?? String(content)} disabled={disabled} focus={focus} />
      </Tooltip>
    </div>
  );
}
const OpenDetails = () => (
  <div className={s.tipStage}>
    <Tooltip open content="Full proctor page" description="Live view, face match, logs, fraud limits">
      <Button variant="primary" size="sm" label="Open details" icon={<Icon name="arrow-up-right" size="sm" />} iconPosition="trailing" />
    </Tooltip>
  </div>
);
const Offline = ({ content = 'Student offline · last seen 2m ago' }: { content?: string }) => <Shown content={content} icon="mic" label="Unmute" disabled />;
const Helper = ({ title, text }: { title: ReactNode; text: string }) => <div className={s.helper}><b>{title}</b><span>{text}</span></div>;

export function TooltipGuidelines() {
  return (
    <div className={base.page}>
      <Hero
        title="Tooltip"
        lead="A small dark label that appears on hover or focus to name an icon, explain why something is disabled, or show text that was cut off."
        note="Added 8 Dec 2026. Built from the three tooltips in use: Live board card actions, the Button spec’s disabled hint and the Breadcrumb full name."
      />

      <Section n="01" title="Anatomy" intro="The label tooltip at 3×, on an icon button.">
        <div className={base.card}>
          <div className={c.figScroll}>
            <div className={`${c.fig} ${s.figHeight}`}>
              <div className={`${c.figReal} ${s.figRealLow}`}>
                <span>Shown at 3× · real size:</span>
                <Tooltip open content="Watch live here" placement="top"><span className={s.anchor} /></Tooltip>
              </div>
              <div className={`${c.big} ${s.big}`}>
                <div><Tooltip open content="Watch live here"><IconBtn icon="eye" label="Watch live here" /></Tooltip></div>
              </div>
              <Callout n={1} x={20} y={85}>Container</Callout>
              <Rule x={120} y={96} w={150} h={1} />
              <Callout n={4} x={20} y={175}>Gap · 8px</Callout>
              <Rule x={110} y={186} w={326} h={1} />
              <Rule x={606} y={96} w={134} h={1} />
              <Callout n={2} x={740} y={85}>Label · 12 / 18 semibold</Callout>
              <Rule x={447} y={156} w={293} h={1} />
              <Callout n={3} x={740} y={140}>Arrow · 5px, points at the trigger</Callout>
              <Rule x={497} y={244} w={243} h={1} />
              <Callout n={5} x={740} y={233}>Trigger · icon button</Callout>
            </div>
          </div>
        </div>
        <div className={c.anaCols}>
          <Legend
            items={[
              ['Container', <>{cv('tooltip.bg')} (grey-950), {cv('tooltip.radius')}, padding 6 × 10, {cv('tooltip.shadow')}. Max 240px wide, then wraps.</>],
              ['Label', <>12 / 18 semibold, {cv('tooltip.fg')} (14.7:1). Plain text only: no links, buttons or icons.</>],
              ['Arrow', '5px triangle on the side facing the trigger, centred on it.'],
              ['Gap', '8px between arrow tip and trigger.'],
              ['Trigger', 'The element it describes: icon button, disabled button, truncated text or a data point.'],
            ]}
          />
          <SpecCard title="Component spec · Tooltip" aside="Built from the 3 tooltips in use today">
            <Table
              head={['Property', 'Value']}
              rows={[
                ['Background', <>{cv('tooltip.bg')} → <code>grey-950</code> #1D2939 (new alias)</>],
                ['Text', <>12 / 18 · 600 · {cv('tooltip.fg')} · second line 400 {cv('tooltip.fg-meta')}</>],
                ['Padding', <>6 × 10 ( {cv('tooltip.pad-y')} · 8 + 2 )</>],
                ['Radius', <>{cv('tooltip.radius')} 6</>],
                ['Shadow', cv('tooltip.shadow')],
                ['Arrow', '5px, same colour, centred on the trigger'],
                ['Width', 'Fits content · max 240px, then wraps · max 3 lines'],
                ['Gap', '8px from the trigger'],
                ['Position', 'Above by default; flips below, then right or left, to stay on screen'],
                ['Show', 'Hover after 300ms · keyboard focus at once'],
                ['Hide', 'Pointer leaves trigger and tooltip (100ms grace) · blur · Esc'],
                ['Motion', 'Fade 120ms; none with reduced motion'],
              ]}
            />
          </SpecCard>
        </div>
      </Section>

      <Section n="02" title="Variants" intro="Four uses, all seen in the screens today.">
        <div className={c.cards4}>
          <Card white title="Label" text="Names an icon-only button. Live board quick-view icons (Card actions)."><Shown content="Watch live here" /></Card>
          <Card white title="Why disabled" text="Says why a control can’t be used and what to wait for. Live board, Button spec."><Offline /></Card>
          <Card white title="Full text" text="Shows the whole of a truncated name. Breadcrumb, Assessment card title.">
            <div className={s.tipStage}>
              <Tooltip open content="Placement drive 2026 · Coding round 2"><span className={s.trunc} tabIndex={0}>Assessment · Placeme…</span></Tooltip>
            </div>
          </Card>
          <Card white title="Description" text="Two lines: what it is, then what’s inside. Live board “Open details”."><OpenDetails /></Card>
        </div>
      </Section>

      <Section n="03" title="Placement" intro="Above by default; flips to stay on screen.">
        <div className={c.cards4}>
          <Card white title="Top · default" text="Centred above the trigger."><Shown content="Watch live here" placement="top" /></Card>
          <Card white title="Bottom" text="When there isn’t room above (top bar, first table row)."><Shown content="Watch live here" placement="bottom" /></Card>
          <Card white title="Right" text="Icon rails on the left edge."><Shown content="Watch live here" placement="right" /></Card>
          <Card white title="Left" text="Controls on the right edge of the screen."><Shown content="Watch live here" placement="left" /></Card>
        </div>
      </Section>

      <Section n="04" title="States & timing" intro="When it shows and when it goes.">
        <div className={c.cards4}>
          <Card white text={<><b className={base.strong}>Hidden</b>: Nothing until hover or focus.</>}><div className={s.tipStage}><IconBtn icon="eye" label="Watch live here" /></div></Card>
          <Card white text={<><b className={base.strong}>Hover</b>: After 300ms.</>}><Shown content="Watch live here" /></Card>
          <Card white text={<><b className={base.strong}>Keyboard focus</b>: At once, with the focus ring.</>}><Shown content="Watch live here" focus /></Card>
          <Card white text={<><b className={base.strong}>On a disabled control</b>: Use <code>aria-disabled</code>, not <code>disabled</code>, so it can still get hover and focus.</>}><Offline /></Card>
        </div>
        <div className={base.card}>
          <div className={`${c.stage} ${c.stageWhite}`}>
            <div className={s.tlWrap}>
              <div className={s.timeline}>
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
          </div>
          <div className={base.cardBody}><p className={base.cardText}><b className={base.strong}>Hover timing</b>: 300ms delay so it doesn’t flash while the pointer passes; keyboard focus shows it at once. Moving onto the tooltip keeps it open, so it can be read or selected.</p></div>
        </div>
      </Section>

      <Section n="05" title="Tooltip, popover or helper text?" intro="Pick by whether the info is optional and whether it needs a click.">
        <div className={c.cards3}>
          <Card white title="Tooltip" text="Short, optional extra: a name, a reason, the full text. Never needed to finish the task."><Shown content="Watch live here" /></Card>
          <Card white title="Popover" text="Has a link, button or input, or needs a click to open.">
            <div className={s.popover}><b>Extend time</b><span>Add minutes for this student.</span><Link href="#" kind="standalone" size="sm" onClick={go}>Add 10 min</Link></div>
          </Card>
          <Card white title="Helper text" text="Information everyone needs, including on touch screens. Show it on the page."><Helper title="Extra time" text="Applies to this attempt only." /></Card>
        </div>
      </Section>

      <Section n="06" title="Behaviour" intro="Content, showing, dismissing, touch and the live test.">
        <Table
          head={['Rule', 'Behaviour']}
          rows={[
            ['Content', 'One idea, at most 3 lines (about 80 characters). Sentence case, no full stop for single labels.'],
            ['Show', 'Mouse: hover 300ms. Keyboard: on focus, at once. Never on click; a click runs the control.'],
            ['Stay open', 'While the pointer is on the trigger or the tooltip, or the trigger has focus (WCAG 1.4.13: hoverable, persistent).'],
            ['Dismiss', 'Esc hides it without moving focus. Moving away hides it after 100ms.'],
            ['One at a time', 'Showing a new tooltip hides the old one at once, with no delay between neighbours.'],
            ['Position', 'Above by default. Flips to stay fully on screen; never covers the trigger.'],
            ['Touch', <>No hover on touch, so nothing important lives only in a tooltip. Icon buttons also have <code>aria-label</code>; reasons for disabled controls also appear as helper text on small screens.</>],
            ['Live test', 'Students see no tooltips that carry exam instructions. Icon buttons in the exam have visible labels or tooltips that only repeat them.'],
          ]}
        />
      </Section>

      <Section n="07" title="Usage guidelines" intro="Four ways tooltips go wrong.">
        <div className={c.usage}>
          <DoDont ok text="Say why it’s disabled and what changes it."><Offline /></DoDont>
          <DoDont ok={false} text="Repeat what the user can already see."><Offline content="Disabled" /></DoDont>
          <DoDont ok text="Keep it to a short phrase."><Shown content="Watch live here" /></DoDont>
          <DoDont ok={false} text="Write a paragraph. Use helper text or a popover instead."><Shown tall content="Click this button to open the live camera view of this student in a larger panel on the right side of the screen." /></DoDont>
          <DoDont ok text="Use a second line for what’s inside."><OpenDetails /></DoDont>
          <DoDont ok={false} text="Put a link or button inside; it can’t be reached."><Shown content={<>Watch live · <Link href="#" kind="inline" onClick={go}>Settings</Link></>} /></DoDont>
          <DoDont ok text="Show rules everyone needs on the page."><Helper title="Negative marking" text="−0.25 for each wrong answer." /></DoDont>
          <DoDont ok={false} text="Hide exam rules in a tooltip; touch users never see them.">
            <div className={s.tipStage}>
              <Tooltip open content="−0.25 for each wrong answer">
                <span className={s.helper}><b className={s.helperRow}>Negative marking <Icon name="info" size="sm" /></b></span>
              </Tooltip>
            </div>
          </DoDont>
        </div>
      </Section>

      <Section n="08" title="Accessibility" intro="Role, label vs description, disabled controls.">
        <Table
          head={['Topic', 'Rule']}
          rows={[
            ['Role', <>The tooltip has <code>role=&quot;tooltip&quot;</code> and an <code>id</code>.</>],
            ['Label', <>Icon-only button: the tooltip text is the name. Use <code>aria-label</code> (or <code>aria-labelledby</code> → tooltip id) with the same words.</>],
            ['Description', <>Extra info: the trigger gets <code>aria-describedby</code> → tooltip id.</>],
            ['Disabled', <><code>aria-disabled=&quot;true&quot;</code> keeps the control focusable so its tooltip can be read; block the action in code.</>],
            ['Contrast', <>White on grey-950: 14.7:1. Second line <code>grey-300</code> on grey-950 meets 4.5:1.</>],
            ['Esc', 'Esc hides the tooltip without closing the dialog or panel it sits in.'],
            ['Motion', 'Fade only, 120ms; none with reduced motion.'],
          ]}
        />
      </Section>

      <Section n="09" title="Tokens" intro="One new colour alias and two sizes.">
        <Table
          head={['Element', 'Tokens']}
          rows={[
            ['Colour', tt('bg', 'fg', 'fg-meta')],
            ['Type', tt('font-size', 'line-height', 'weight', 'weight-meta')],
            ['Box', tt('radius', 'shadow', 'pad-y', 'pad-x', 'gap')],
            ['Size (new)', tt('max-width', 'arrow-size')],
          ]}
        />
      </Section>
    </div>
  );
}
