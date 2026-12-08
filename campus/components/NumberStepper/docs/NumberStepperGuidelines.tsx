import type { ReactNode } from 'react';
import { NumberStepper, type NumberStepperProps } from '../NumberStepper';
import { base, c, Callout, Card, cv, DoDont, Hero, Legend, Rule, Section, SpecCard, Table, toks } from '../../shared/docs/specKit';
import s from './NumberStepperGuidelines.module.css';

/* The Number stepper page, written from the PDF: same sections, numbers, wording and order. */

const ns = (...p: string[]) => toks(...p.map((x) => `number-stepper.${x}`));

/** A stepper as the PDF shows it: minutes by default, no visible label unless one is given. */
function Ns(p: Partial<NumberStepperProps> & { bare?: boolean }) {
  const { bare, label, ...rest } = p;
  return (
    <div className={bare ? s.nolabel : undefined}>
      <NumberStepper label={label ?? 'Value'} defaultValue={20} min={1} max={120} step={5} unit="min" unitLabel="minutes" {...rest} />
    </div>
  );
}
const Chips = ({ items, on }: { items: string[]; on: string }) => (
  <div className={s.chips}>{items.map((x) => <span key={x} className={`${s.chip} ${x === on ? s.chipOn : ''}`}>{x}</span>)}</div>
);
const TextIn = () => <div className={s.stackLabel}><b>Duration</b><div className={s.textIn}>90<span>min</span></div></div>;
const CAP_ERROR = 'You can add up to 30 min. The test closes at 1:30 PM.';
const Code = ({ children }: { children: ReactNode }) => <code>{children}</code>;

export function NumberStepperGuidelines() {
  return (
    <div className={base.page}>
      <Hero
        title="Number stepper"
        lead="A number field with − and + buttons, for small whole numbers changed in steps: extra minutes, attempts, marks."
        note="Added 8 Dec 2026. Built from Extend time · custom (live proctoring 6c-g2) and the Text input spec. Variants marked “Proposed” aren’t in the screens yet."
      />

      <Section n="01" title="Anatomy" intro="The M stepper at 3×.">
        <div className={base.card}>
          <div className={c.figScroll}>
            <div className={`${c.fig} ${s.figHeight}`}>
              <div className={c.figReal}><span>Shown at 3× · real size:</span><Ns bare /></div>
              <div className={`${c.big} ${s.big}`}><div><Ns bare /></div></div>
              <Callout n={2} x={330} y={60}>Value · 14 bold, tabular</Callout>
              <Rule x={440} y={88} w={1} h={52} />
              <Callout n={3} x={540} y={60}>Unit · 14 regular, secondary</Callout>
              <Rule x={530} y={88} w={1} h={52} />
              <Callout n={1} x={20} y={168}>Decrease · 36 × 36</Callout>
              <Rule x={190} y={179} w={140} h={1} />
              <Callout n={4} x={800} y={168}>Increase · 36 × 36</Callout>
              <Rule x={745} y={179} w={50} h={1} />
              <Callout n={6} x={800} y={212}>Box · 1px border, radius-md</Callout>
              <Rule x={755} y={223} w={40} h={1} />
              <Callout n={5} x={446} y={280}>Divider · 1px border-default</Callout>
              <Rule x={436} y={240} w={1} h={50} />
              </div>
          </div>
        </div>
        <div className={c.anaCols}>
          <Legend
            items={[
              ['Decrease', <>Square button, Lucide <Code>minus</Code>. Lowers by one step (5 in Extend time). Greys out at the minimum.</>],
              ['Value', 'Editable text field. Bold, tabular numbers so the width doesn’t jump. Centred.'],
              ['Unit', 'Suffix inside the field (min, marks, attempts) so people type only the number.'],
              ['Increase', <>Square button, Lucide <Code>plus</Code>. Greys out at the maximum.</>],
              ['Dividers', '1px lines join the three parts into one control.'],
              ['Box', 'Same border, radius and heights as Text input, so they line up in a form.'],
            ]}
          />
          <SpecCard title="Component spec · Number stepper" aside="M is the default">
            <Table
              head={['Property', 'Value']}
              rows={[
                ['Height', <>S 28 · <b>M 36</b> · L 44 ( {cv('number-stepper.height-sm')} / md / lg, as Text input)</>],
                ['Buttons', 'Square, same as height · icon 44% of height (M 16) · stroke 2.25'],
                ['Value width', 'S 56 · M 72 · L 88 min · fits 3 digits + unit · padding 0 8'],
                ['Text', <>S 12 · M 14 · L 16 · value bold {cv('number-stepper.text-value')} · unit regular {cv('number-stepper.text-unit')}</>],
                ['Border', <>1px {cv('number-stepper.border')} · hover {cv('number-stepper.border-hover')} · dividers {cv('number-stepper.border')}</>],
                ['Radius', <>{cv('number-stepper.radius')} 6</>],
                ['Focus', <>Value focused: {cv('number-stepper.border-focus')} + 1px ring (2px total), as Text input</>],
                ['Limit reached', <>That button {cv('number-stepper.bg-muted')} + {cv('number-stepper.text-disabled')}, <code>aria-disabled</code></>],
                ['Error', <>{cv('number-stepper.error')} border + 1px ring · message 12 / 18 {cv('number-stepper.error-text')}</>],
                ['Label', '14 / 20 semibold above, 6px gap · helper 12 / 18 below, 6px gap'],
                ['Step', 'Set per use · Extend time: buttons 5, arrow keys 1'],
              ]}
            />
          </SpecCard>
        </div>
      </Section>

      <Section n="02" title="Variants" intro="One in use today, two proposed.">
        <div className={c.cards4}>
          <Card left text={<><b className={base.strong}>With unit · in use</b>: Extend time · custom (live proctoring 6c-g2). The only stepper in the screens today.</>}>
            <Ns label="Custom minutes" helper="Type a number or use − / +. 1–120 min." />
          </Card>
          <Card left text={<><b className={base.strong}>Count, no unit</b>: Proposed. Small whole numbers where a unit is obvious from the label.</>}>
            <Ns label="Attempts allowed" defaultValue={2} min={1} max={5} step={1} unit={undefined} unitLabel="attempts" helper="Up to 5." />
          </Card>
          <Card left text={<><b className={base.strong}>Presets + custom</b>: In use: Extend time shows preset chips; Custom reveals the stepper and moves focus into it.</>}>
            <div className={s.stackLabel}><b>Add time</b><Chips items={['+5', '+10', 'Custom']} on="Custom" /><Ns bare /></div>
          </Card>
          <Card left text={<><b className={base.strong}>Small · in a table</b>: Proposed. S size for dense rows such as marks per question.</>}>
            <div className={s.tblRows}>
              <div className={s.tblRow}>Q1 · Arrays<Ns bare size="sm" defaultValue={4} min={0} max={10} step={1} unit="marks" unitLabel="marks" /></div>
              <div className={s.tblRow}>Q2 · Strings<Ns bare size="sm" defaultValue={2} min={0} max={10} step={1} unit="marks" unitLabel="marks" /></div>
            </div>
          </Card>
        </div>
      </Section>

      <Section n="03" title="States" intro="Every state at M size.">
        <div className={c.cards4}>
          <Card text={<><b className={base.strong}>Default</b>: {cv('number-stepper.border')}.</>}><Ns bare /></Card>
          <Card text={<><b className={base.strong}>Hover</b>: Border {cv('number-stepper.border-hover')}. Hover pointers only.</>}><Ns bare forceState="hover" /></Card>
          <Card text={<><b className={base.strong}>Focus</b>: Value has focus: focus border + 1px ring.</>}><Ns bare forceState="focus" /></Card>
          <Card text={<><b className={base.strong}>Button pressed</b>: Pressed half fills {cv('number-stepper.bg-muted')}; value changes on release, repeats when held.</>}><Ns bare forceState="pressed-minus" /></Card>
          <Card text={<><b className={base.strong}>At minimum</b>: − greys out; + stays live.</>}><Ns bare defaultValue={1} /></Card>
          <Card text={<><b className={base.strong}>At maximum</b>: + greys out; − stays live.</>}><Ns bare defaultValue={120} /></Card>
          <Card left text={<><b className={base.strong}>Error</b>: Typed past the cap. Red border, message says the limit and why.</>}><Ns label="Custom minutes" defaultValue={45} max={30} error={CAP_ERROR} /></Card>
          <Card text={<><b className={base.strong}>Disabled</b>: Muted. Say why in the helper text.</>}><Ns bare disabled /></Card>
        </div>
      </Section>

      <Section n="04" title="Sizes" intro="Same heights as Text input.">
        <div className={c.cards3}>
          <Card left text={<><b className={base.strong}>S · 28px</b>: Table rows, toolbars. Text 12.</>}><Ns label="Marks" size="sm" defaultValue={4} min={0} max={10} step={1} unit="marks" unitLabel="marks" /></Card>
          <Card left text={<><b className={base.strong}>M · 36px · default</b>: Forms, side panels, dialogs. Text 14.</>}><Ns label="Custom minutes" size="md" /></Card>
          <Card left text={<><b className={base.strong}>L · 44px</b>: Touch screens and student pages. Text 16.</>}><Ns label="Custom minutes" size="lg" /></Card>
        </div>
      </Section>

      <Section n="05" title="Stepper, text input or presets?" intro="Pick by how big the number is and how often it changes.">
        <div className={c.cards3}>
          <Card white title="Number stepper" text="A small whole number near a sensible default, changed in steps: minutes, attempts, marks."><Ns bare /></Card>
          <Card white title="Text input with unit" text="Large or exact numbers people type, e.g. a 90-minute duration or a roll number. See Text input."><TextIn /></Card>
          <Card white title="Presets" text="Three to five common values. Add a Custom option that opens the stepper."><Chips items={['+5 min', '+10 min', '+15 min']} on="+10 min" /></Card>
        </div>
      </Section>

      <Section n="06" title="Behaviour" intro="Steps, keys, typing and limits.">
        <Table
          head={['Rule', 'Behaviour']}
          rows={[
            ['Buttons', 'Change by one step (Extend time: 5 min). Hold to repeat: after 400ms, then every 80ms.'],
            ['Keyboard', 'In the value: ↑ / ↓ change by 1, Page Up / Down by the step, Home / End jump to min / max.'],
            ['Typing', 'Whole numbers only; other characters are ignored. Select-all on focus so a new number replaces the old one.'],
            ['Above the max', 'Keep what was typed, show the error and disable the main action. Never change it silently.'],
            ['Below the min / empty', 'On blur, go back to the last valid value and say so in the helper (“Minimum is 1 min”).'],
            ['Limits', 'Min and max come from the data, e.g. 1–120 min and never past the test’s closing time. Say them in the helper text.'],
            ['Live result', 'Anything that depends on the value updates on every change (Extend time: new time left and end time).'],
            ['Default', 'Start on the most common value (Extend time: 20 min), not on 0.'],
          ]}
        />
      </Section>

      <Section n="07" title="Usage guidelines" intro="Four ways steppers go wrong.">
        <div className={c.usage}>
          <DoDont ok text="Put the unit in the field and the limits in the helper."><Ns label="Custom minutes" helper="1–120 min." /></DoDont>
          <DoDont ok={false} text="Leave out the unit and the limits; people guess."><Ns label="Custom minutes" unit={undefined} unitLabel={undefined} /></DoDont>
          <DoDont ok text="Grey out the button at the limit."><Ns bare defaultValue={120} /></DoDont>
          <DoDont ok={false} text="Let + keep working with nothing happening."><Ns bare defaultValue={120} max={999} /></DoDont>
          <DoDont ok text="Show the error and the reason."><Ns label="Custom minutes" defaultValue={45} max={30} error={CAP_ERROR} /></DoDont>
          <DoDont ok={false} text="Quietly change 45 to 30 after it was typed."><Ns label="Custom minutes" defaultValue={30} /></DoDont>
          <DoDont ok text="Use a text input for large numbers."><TextIn /></DoDont>
          <DoDont ok={false} text="Make people press + eighteen times to reach 90."><Ns label="Duration" defaultValue={90} /></DoDont>
        </div>
      </Section>

      <Section n="08" title="Accessibility" intro="Spinbutton role, labels and limits.">
        <Table
          head={['Topic', 'Rule']}
          rows={[
            ['Value', <><Code>{'<input type="text" inputmode="numeric" role="spinbutton">'}</Code> with <Code>aria-valuenow</Code>, <Code>aria-valuemin</Code>, <Code>aria-valuemax</Code>, <Code>aria-valuetext=&quot;20 minutes&quot;</Code>. Avoid <Code>type=&quot;number&quot;</Code>: scroll-wheel changes and browser spinners.</>],
            ['Label', <>Visible <Code>{'<label for>'}</Code>; helper and error linked with <Code>aria-describedby</Code>.</>],
            ['Buttons', <><Code>aria-label=&quot;Decrease by 5 minutes&quot;</Code> / “Increase by 5 minutes”. <Code>tabindex=&quot;-1&quot;</Code>: keyboard users use the arrow keys, so Tab goes straight past.</>],
            ['At a limit', <>Button gets <Code>aria-disabled=&quot;true&quot;</Code>; the value announces “minimum” or “maximum” through <Code>aria-valuetext</Code>.</>],
            ['Errors', <><Code>aria-invalid=&quot;true&quot;</Code> on the value; message read on blur.</>],
            ['Targets', 'Buttons 36 × 36 at M (28 at S, still above 24). L 44 for touch.'],
            ['Contrast', <>Border 3:1 needed: use {cv('number-stepper.border')} on white and a stronger border if a field sits on the page canvas.</>],
          ]}
        />
      </Section>

      <Section n="09" title="Screens to align" intro="Where the stepper differs today.">
        <Table
          head={['Screen', 'Today', 'Change']}
          rows={[
            ['Live proctoring · Extend time · custom (6c-g2)', 'Separate 38px buttons with “-” / “+” text glyphs, 88px field, raw hex, 13px label, 2px focus border + 3px halo', 'Number stepper M: one 36px control, Lucide icons, unit inside, 14 / 20 label, Text input focus ring'],
            ['Extend time · presets (6c-g)', 'Chips 38px tall, raw hex, 2px selected border', 'Presets at 36px with 1.5px selected ring, as in 02'],
          ]}
        />
      </Section>

      <Section n="10" title="Tokens" intro="Existing tokens only.">
        <Table
          head={['Element', 'Tokens']}
          rows={[
            ['Box', ns('height-md', 'radius', 'bg', 'border', 'border-hover')],
            ['Text', ns('font-size-md', 'weight-value', 'text-value', 'text-unit')],
            ['Limit', ns('bg-muted', 'text-disabled')],
            ['Focus / error', ns('border-focus', 'error', 'error-text')],
            ['Disabled', ns('bg-muted', 'border-disabled', 'text-disabled')],
          ]}
        />
      </Section>
    </div>
  );
}
