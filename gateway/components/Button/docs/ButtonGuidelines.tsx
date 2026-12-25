import { useEffect, useRef, useState, type ReactNode } from 'react';
import { val } from '../../../foundations/foundations';
import { Button, type ButtonProps, type ButtonTextProps } from '../Button';
import { icons } from './icons';
import s from './ButtonGuidelines.module.css';
import { ButtonSpec } from './ButtonSpec';

/* The Button page, laid out like the PDF: numbered sections with the PDF's own numbers (05 is not in the PDF, so Motion uses that number). */

const B = (p: ButtonProps) => <Button {...p} />;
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

function Table({ head, rows, cls }: { head: string[]; rows: ReactNode[][]; cls?: string }) {
  return (
    <div className={`${s.tableWrap} ${cls ?? ''}`}>
      <table className={s.table}>
        <thead>
          <tr>{head.map((h) => <th key={h}>{h}</th>)}</tr>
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

/* ---------- 01 Anatomy ---------- */
const legend: [string, ReactNode][] = [
  ['Container', <>Pill, radius <Code>999px</Code>. Height 36 / 40 / 48 by size. Hugs the label; min width 64px. Never a fixed width except full-width in narrow panels.</>],
  ['Leading icon', <>Optional, hidden by default. 16px (18px on Large), 2px stroke, <Code>currentColor</Code>. Names the object: plus, upload, trash.</>],
  ['Label', <>One word where possible, two at most. Inter 600, sentence case, one line. 12/15 · 14/17 · 16/20 by size. Never wraps; truncates only in a fixed-width slot with a tooltip.</>],
  ['Trailing icon', <>Optional, hidden by default. Says what happens next: chevron opens a menu, arrow goes to a page.</>],
  ['Focus ring', <>4px ring outside the container, drawn with box-shadow so nothing shifts. Shown on <Code>:focus-visible</Code> only.</>],
  ['Spinner', <>Loading only. Same size as the icon slot, 1.33px stroke, colour follows the label. It takes the icon&apos;s place, or the label&apos;s when there is no icon; width doesn&apos;t change.</>],
];

function Anatomy() {
  return (
    <div className={s.anatomy}>
      <div className={s.figure}>
        <div className={s.stage}>
          <span className={`${s.tag} ${s.tagTop}`} style={{ left: '3%' }}>radius 999</span>
          <span className={`${s.tag} ${s.tagTop}`} style={{ left: '17.5%' }}>18</span>
          <span className={`${s.tag} ${s.tagTop}`} style={{ left: '50%' }}>label/lg 16/20</span>
          <span className={`${s.tag} ${s.tagTop}`} style={{ left: '82.5%' }}>18</span>
          {[
            ['1', 4.5],
            ['2', 17.5],
            ['3', 50],
            ['4', 82.5],
          ].map(([n, x]) => (
            <span key={n} className={s.pin} style={{ left: `${x}%` }}>
              <span className={s.pinDot}>{n}</span>
              <span className={s.pinLine} />
            </span>
          ))}
          <div className={s.zoom}>
            <B variant="primary" size="lg" label="Add" icon={icons.plus} trailingIcon={icons.chevronDown} forceState="focus" />
          </div>
          <span className={s.dim} style={{ left: '-26px', top: '0', height: '100%' }}>
            <i />
            <b>h 48</b>
          </span>
          <span className={s.pinFive}>
            <span className={s.pinDot}>5</span>
            <span className={s.ringTag}>ring 4</span>
          </span>
          <div className={s.spaceRow}>
            <span style={{ left: '0', width: '12.8%' }}><i />px 24</span>
            <span style={{ left: '17.5%', width: '4.3%' }}><i />gap 8</span>
            <span style={{ left: '78.2%', width: '4.3%' }}><i />gap 8</span>
            <span style={{ left: '87.2%', width: '12.8%' }}><i />px 24</span>
          </div>
        </div>
        <p className={s.figNote}>Shown at 2× · Large size. Purple = parts, red = spacing.</p>
        <div className={s.loadRow}>
          <B variant="primary" size="md" label="Add" icon={icons.plus} loading />
          <span className={s.loadLine} />
          <span className={s.pinDot}>6</span>
          <span className={s.figNote}>Spinner takes the icon&apos;s place; width doesn&apos;t change.</span>
        </div>
      </div>
      <ol className={s.legend}>
        {legend.map(([t, d], i) => (
          <li key={t}>
            <span className={s.pinDot}>{i + 1}</span>
            <div>
              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ---------- 02 Variants ---------- */
const variants: { name: string; v: ButtonProps; desc: string; ex: string; tag: string }[] = [
  { name: 'Primary', v: { variant: 'primary', label: 'Add', icon: icons.plus }, desc: 'The one action that moves the user forward in this region.', ex: 'Add · Save · Upload · Continue · Next', tag: 'Max 1 per region' },
  { name: 'Secondary', v: { variant: 'secondary', label: 'Save draft' }, desc: 'Alternatives and Cancel. The default when unsure.', ex: 'Cancel · Save draft · Preview · Download template', tag: 'Unlimited' },
  { name: 'Tertiary', v: { variant: 'tertiary', label: 'Add blank', icon: icons.plus }, desc: 'Low-emphasis adds inside a form or card. No container until hover.', ex: '+ Add blank · + Add option · + Add case · Create', tag: 'Inside forms' },
  { name: 'Destructive', v: { variant: 'destructive', label: 'Delete', icon: icons.trash }, desc: "Removes data that can't be restored. Lives in the confirm dialog.", ex: 'Delete · Delete draft · Discard', tag: 'Confirm step only' },
  { name: 'Link', v: { variant: 'link', label: 'View all', icon: icons.arrowRight, iconPosition: 'trailing' }, desc: 'Navigation inside text, card footers and empty states. No padding.', ex: 'Clear all · View all → · Undo · Download', tag: 'Navigation only' },
];

/* ---------- 03 States ---------- */
const stateCols = ['Default', 'Hover', 'Pressed', 'Focus', 'Disabled', 'Loading', 'Done'] as const;
const stateRows: { name: string; token: string; v: ButtonProps['variant']; label: string }[] = [
  { name: 'Primary', token: '--btn-primary-*', v: 'primary', label: 'Add' },
  { name: 'Secondary', token: '--btn-secondary-*', v: 'secondary', label: 'Save draft' },
  { name: 'Tertiary', token: '--btn-tertiary-*', v: 'tertiary', label: 'Add blank' },
  { name: 'Destructive', token: '--btn-destructive-*', v: 'destructive', label: 'Delete' },
  { name: 'Link', token: '--btn-link-*', v: 'link', label: 'View all' },
];
const stateProps = (c: (typeof stateCols)[number]): Partial<ButtonTextProps> =>
  c === 'Hover' ? { forceState: 'hover' } : c === 'Pressed' ? { forceState: 'pressed' } : c === 'Focus' ? { forceState: 'focus' } : c === 'Disabled' ? { disabled: true } : c === 'Loading' ? { loading: true } : c === 'Done' ? { forceState: 'done' } : {};

/* ---------- 06 Use cases ---------- */
const useCases: string[][] = [
  ['Add or create something', 'Leading', 'plus', '+ Add questions · + Add blank · + Add option'],
  ['Act on a file', 'Leading', 'upload / download', 'Upload questions · Download template'],
  ['Remove', 'Leading', 'trash', 'Delete (dialog confirm only)'],
  ['Open a menu', 'Trailing', 'chevron-down', 'Sort: Newest ▾ · More ▾'],
  ['Go to another page', 'Trailing', 'arrow-right', 'View all → · Open assessment →'],
  ['Maximize a preview', 'Icon only', 'maximize', 'Student preview ⤢ (aria-label “Open full preview”)'],
];

/* ---------- 07 Do / Don't ---------- */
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
const Bar = ({ a, b }: { a: ButtonTextProps; b: ButtonTextProps }) => (
  <div className={s.bar}>
    <strong>Number Series</strong>
    <span>92 questions</span>
    <div className={s.barActions}>
      <B {...a} size="sm" />
      <B {...b} size="sm" />
    </div>
  </div>
);
const Dialog = ({ children }: { children: ReactNode }) => (
  <div className={s.dialog}>
    <strong>Delete 12 questions?</strong>
    <p>They’ll be removed from 3 assessments. You can’t undo this.</p>
    <div className={s.dialogFoot}>{children}</div>
  </div>
);
const Option = ({ label }: { label: string }) => (
  <div className={s.option}>
    <span className={s.radio} aria-hidden="true" />
    {label}
  </div>
);

/* ---------- 08 Placement ---------- */
const placement: [string, string][] = [
  ['One primary per region', 'A page header, card, dialog or panel gets at most one Primary. The Add questions page has one: Add.'],
  ['Least → most important', 'In a row the Primary sits last (rightmost). Cancel and Back come first.'],
  ['Dialogs right, forms left', 'Dialog and drawer footers align right. Inline form actions align with the fields’ left edge.'],
  ['Spacing', '8px between buttons in a row, 16px between groups. 24px from the last field to the form’s actions.'],
  ['Destructive takes two steps', 'A row’s Delete opens a confirm; the Destructive button inside names the outcome. The count goes in the heading, not the label.'],
  ['Repeated actions stay quiet', 'Row actions in the question list are icon-only or Tertiary. The Primary lives in the page header.'],
];

/* ---------- 09 Accessibility ---------- */
const a11y: [string, ReactNode][] = [
  ['Element', <><Code>{'<button type="button">'}</Code> for actions, <Code>{'<a href>'}</Code> for Link. Never a clickable <Code>{'<div>'}</Code>.</>],
  ['Focus', <>4px ring on <Code>:focus-visible</Code> only, drawn with box-shadow. Ring must be 3:1 against the page.</>],
  ['Target size', '36px minimum on desktop (Small). Large (48) on touch and student test screens. Link gets an invisible 24px hit area.'],
  ['Contrast', 'Label ≥ 4.5:1 on its fill. White on #5B47FF is 5.6:1; #5B47FF on white is 5.6:1; white on #DC2626 is 4.8:1; slate-400 on slate-200 is decorative (disabled is exempt).'],
  ['Disabled', <><Code>aria-disabled=&quot;true&quot;</Code>, not <Code>disabled</Code>, so it stays focusable and the reason tooltip can show (linked with <Code>aria-describedby</Code>).</>],
  ['Loading', <><Code>aria-busy=&quot;true&quot;</Code>, block double clicks, keep width, keep the same label, announce the result in a toast (<Code>role=&quot;status&quot;</Code>). The spinner and tick are <Code>aria-hidden</Code>.</>],
  ['Icon only', <><Code>aria-label</Code> matching the tooltip. Icons are <Code>aria-hidden=&quot;true&quot;</Code>.</>],
  ['Menu button', <><Code>aria-haspopup=&quot;menu&quot;</Code> + <Code>aria-expanded</Code>; ↓ opens and focuses the first item.</>],
  ['Motion', <>Colour and shadow over 140ms standard ease. The lift, the arrow nudge, the fades and the tick drawing only run under <Code>prefers-reduced-motion: no-preference</Code>. With reduced motion states change at once and the spinner turns slowly. See Motion.</>],
];

/* ---------- 05 Motion ---------- */
const motion: [string, ReactNode, string, string][] = [
  ['Hover', 'Primary and Destructive lift the label 1px. On Primary, a trailing arrow also moves 2px forward. A menu chevron stays put.', '140ms · standard', '--btn-lift · --btn-nudge'],
  ['Press', 'The label drops 1px.', '140ms · standard', '--btn-lift'],
  ['Loading', 'The icon fades out and the spinner fades in on the same spot. With no icon, the label does.', '140ms · standard', '--btn-swap-duration · --btn-swap-scale'],
  ['Wait', 'The spinner shows after 300ms and then stays at least 500ms. Clicks are blocked from the first moment.', '300ms · 500ms', '--btn-spinner-delay · --btn-spinner-min'],
  ['Done', 'The tick draws from left to right, holds, then the icon or label returns.', '200ms draw · 1s in total', '--btn-tick-duration · --btn-done-hold'],
  ['Failed', 'The label returns with no tick, no red and no shake. The error shows next to the field or in a toast.', '140ms · standard', '--btn-swap-duration'],
];

/** A live button: press it to see the whole sequence. */
function Demo({ ms, fails, title, note, ...button }: { ms: number; fails?: boolean; title: string; note: string } & ButtonTextProps) {
  const [task, setTask] = useState<'idle' | 'loading' | 'done'>('idle');
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const run = () => {
    setTask('loading');
    timer.current = window.setTimeout(() => setTask(fails ? 'idle' : 'done'), ms);
  };
  return (
    <div className={s.vcard}>
      <div className={s.pairRow}><Button {...button} loading={task === 'loading'} done={task === 'done'} onClick={run} /></div>
      <h3>{title}</h3>
      <p>{note}</p>
    </div>
  );
}

function Motion() {
  return (
    <>
      <div className={s.cards5}>
        <Demo ms={1600} title="Save" note="Press it: spinner, tick, label." variant="primary" label="Save" />
        <Demo ms={1600} title="With an icon" note="Only the icon changes. The label stays." variant="primary" label="Upload" icon={icons.upload} />
        <Demo ms={150} title="Fast task" note="Done before 300ms: no spinner, straight to the tick." variant="primary" label="Save" />
        <Demo ms={1600} fails title="Failed task" note="The label comes back. No tick." variant="primary" label="Save" />
        <div className={s.vcard}>
          <div className={s.pairRow}><B variant="primary" label="Next" icon={icons.arrowRight} iconPosition="trailing" /></div>
          <h3>Nudge forward</h3>
          <p>Hover it: the arrow leans towards the next step.</p>
        </div>
      </div>
      <Table head={['Moment', 'What moves', 'Time', 'Token']} rows={motion.map(([a, b, c, d]) => [<b key="a">{a}</b>, b, c, <Code key="d">{d}</Code>])} />
      <div className={s.cards3}>
        <div className={s.note}>
          <h3>Why it moves this way</h3>
          <p>Gateway is an encouraging coach: the arrow points to the next step and the tick marks real work done. Nothing bounces.</p>
        </div>
        <div className={s.note}>
          <h3>Keep the same label</h3>
          <p>Don&apos;t change “Save” to “Saving…”. A new word changes the width. The spinner says it is working.</p>
        </div>
        <div className={s.note}>
          <h3>Reduced motion</h3>
          <p>No lift, nudge, fade or drawing. The spinner turns once every 3 seconds and the tick appears at once.</p>
        </div>
      </div>
    </>
  );
}

/* ---------- 10 Tokens ---------- */
type Tok = [name: string, isNew?: boolean];
interface Row { prop: string; c: string; sem: Tok[]; prim: Tok[]; value: { text: string; hex?: string }[] }
const hx = (p: string) => val(p as never);
const sw = (path: string, text?: string) => ({ text: text ?? hx(path), hex: hx(path) });
const ROWS: { group: string; rows: Row[] }[] = [
  { group: 'Primary', rows: [
    { prop: 'Fill', c: '--btn-primary-bg-start / -end', sem: [['--action-primary-start', true], ['--action-primary-end', true]], prim: [['--violet-500', true], ['--violet-650', true]], value: [sw('color.violet.500'), sw('color.violet.650')] },
    { prop: 'Fill · hover', c: '--btn-primary-bg-hover-start / -end', sem: [['--action-primary-hover-start', true], ['--action-primary-hover-end', true]], prim: [['--violet-400', true], ['--violet-550', true]], value: [sw('color.violet.400'), sw('color.violet.550')] },
    { prop: 'Fill · pressed', c: '--btn-primary-bg-pressed-start / -end', sem: [['--action-primary-pressed-start', true], ['--action-primary-pressed-end', true]], prim: [['--violet-600', true], ['--violet-650', true]], value: [sw('color.violet.600'), sw('color.violet.650')] },
    { prop: 'Label', c: '--btn-primary-fg', sem: [['--text-inverse']], prim: [['--slate-0']], value: [sw('color.slate.0')] },
    { prop: 'Shadow · hover', c: '--btn-primary-shadow-hover', sem: [['--shadow-action-hover', true]], prim: [['--violet-900', true]], value: [{ text: `${hx('color.violet.900')} @ 46%`, hex: hx('color.violet.900') }] },
    { prop: 'Shadow · pressed', c: '--btn-primary-shadow-pressed', sem: [['--shadow-action-pressed', true]], prim: [['--black', true]], value: [{ text: '#000000 @ 24% inset', hex: '#000000' }] },
    { prop: 'Focus ring', c: '--btn-primary-focus', sem: [['--focus-shadow-soft → focus-ring-soft']], prim: [['--violet-200', true]], value: [sw('color.violet.200')] },
  ] },
  { group: 'Secondary', rows: [
    { prop: 'Fill', c: '--btn-secondary-bg', sem: [['--bg-surface']], prim: [['--slate-0']], value: [sw('color.slate.0')] },
    { prop: 'Fill · hover', c: '--btn-secondary-bg-hover', sem: [['--bg-hover']], prim: [['--slate-100']], value: [sw('color.slate.100')] },
    { prop: 'Fill · pressed', c: '--btn-secondary-bg-pressed', sem: [['--bg-action-secondary-pressed', true]], prim: [['--violet-100', true]], value: [sw('color.violet.100')] },
    { prop: 'Border · label', c: '--btn-secondary-border / -fg', sem: [['--action-brand-fg', true]], prim: [['--violet-500', true]], value: [sw('color.violet.500')] },
    { prop: 'Shadow', c: '--btn-secondary-shadow', sem: [['--shadow-1 → shadow-color-neutral']], prim: [['--slate-900']], value: [{ text: `${hx('color.slate.900')} @ 6%`, hex: hx('color.slate.900') }] },
    { prop: 'Focus ring', c: '--btn-secondary-focus', sem: [['--focus-shadow-soft → focus-ring-soft']], prim: [['--violet-200', true]], value: [sw('color.violet.200')] },
  ] },
  { group: 'Tertiary', rows: [
    { prop: 'Fill', c: '--btn-tertiary-bg', sem: [['--bg-clear', true]], prim: [['--transparent', true]], value: [{ text: 'transparent' }] },
    { prop: 'Fill · hover', c: '--btn-tertiary-bg-hover', sem: [['--bg-action-subtle-hover', true]], prim: [['--violet-25', true]], value: [sw('color.violet.25')] },
    { prop: 'Fill · pressed', c: '--btn-tertiary-bg-pressed', sem: [['--bg-action-subtle-pressed', true]], prim: [['--violet-50', true]], value: [sw('color.violet.50')] },
    { prop: 'Label', c: '--btn-tertiary-fg', sem: [['--action-brand-fg', true]], prim: [['--violet-500', true]], value: [sw('color.violet.500')] },
    { prop: 'Label · pressed', c: '--btn-tertiary-fg-pressed', sem: [['--action-brand-fg-pressed', true]], prim: [['--violet-800', true]], value: [sw('color.violet.800')] },
    { prop: 'Focus ring', c: '--btn-tertiary-focus', sem: [['--focus-gap', true], ['--focus-ring-strong', true]], prim: [['--slate-0'], ['--violet-500', true]], value: [sw('color.slate.0', '#FFFFFF 2px'), sw('color.violet.500', '#5B47FF 4px')] },
  ] },
  { group: 'Destructive', rows: [
    { prop: 'Fill', c: '--btn-destructive-bg-start / -end', sem: [['--action-destructive-start', true], ['--action-destructive-end', true]], prim: [['--red-600'], ['--red-700']], value: [sw('color.red.600'), sw('color.red.700')] },
    { prop: 'Fill · hover', c: '--btn-destructive-bg-hover-start / -end', sem: [['--action-destructive-hover-start', true], ['--action-destructive-hover-end', true]], prim: [['--red-550', true], ['--red-650', true]], value: [sw('color.red.550'), sw('color.red.650')] },
    { prop: 'Fill · pressed', c: '--btn-destructive-bg-pressed-start / -end', sem: [['--action-destructive-pressed-start', true], ['--action-destructive-pressed-end', true]], prim: [['--red-700'], ['--red-800']], value: [sw('color.red.700'), sw('color.red.800')] },
    { prop: 'Label', c: '--btn-destructive-fg', sem: [['--text-inverse']], prim: [['--slate-0']], value: [sw('color.slate.0')] },
    { prop: 'Shadow · pressed (inset)', c: '--btn-destructive-shadow-pressed', sem: [['--shadow-danger-pressed → shadow-color-danger', true]], prim: [['--red-900']], value: [{ text: `${hx('color.red.900')} @ 28%`, hex: hx('color.red.900') }] },
    { prop: 'Focus ring', c: '--btn-destructive-focus', sem: [['--focus-shadow-strong', true]], prim: [['--violet-500', true]], value: [sw('color.violet.500', '#5B47FF 4px + white 2px')] },
  ] },
  { group: 'Link', rows: [
    { prop: 'Label', c: '--btn-link-fg', sem: [['--action-brand-fg', true]], prim: [['--violet-500', true]], value: [sw('color.violet.500')] },
    { prop: 'Label · hover', c: '--btn-link-fg-hover', sem: [['--action-brand-fg-hover', true]], prim: [['--violet-700', true]], value: [sw('color.violet.700')] },
    { prop: 'Label · pressed', c: '--btn-link-fg-pressed', sem: [['--action-brand-fg-pressed', true]], prim: [['--violet-800', true]], value: [sw('color.violet.800')] },
    { prop: 'Focus ring · radius', c: '--btn-link-focus / -focus-radius', sem: [['--focus-shadow-strong', true], ['--radius-focus-inline → radius-focus', true]], prim: [['--violet-500', true], ['--radius-xs']], value: [sw('color.violet.500'), { text: val('radius.xs' as never) }] },
  ] },
  { group: 'Disabled (all variants)', rows: [
    { prop: 'Fill · border', c: '--btn-disabled-bg / -border', sem: [['--bg-disabled']], prim: [['--slate-200']], value: [sw('color.slate.200')] },
    { prop: 'Label', c: '--btn-disabled-fg', sem: [['--text-disabled']], prim: [['--slate-400']], value: [sw('color.slate.400')] },
  ] },
  { group: 'Size and shape', rows: [
    { prop: 'Height sm', c: '--btn-h-sm', sem: [['--control-h-sm']], prim: [['--size-36', true]], value: [{ text: '36px' }] },
    { prop: 'Height md', c: '--btn-h-md', sem: [['--control-h-md']], prim: [['--size-40', true]], value: [{ text: '40px' }] },
    { prop: 'Height lg', c: '--btn-h-lg', sem: [['--control-h-xl', true]], prim: [['--size-48', true]], value: [{ text: '48px' }] },
    { prop: 'Padding-x sm / md / lg', c: '--btn-px-sm / -md / -lg', sem: [['--control-px-sm', true], ['--control-px-md', true], ['--control-px-lg', true]], prim: [['--space-4'], ['--space-5'], ['--space-6']], value: [{ text: '16px' }, { text: '20px' }, { text: '24px' }] },
    { prop: 'Gap sm / md·lg', c: '--btn-gap-sm / -md / -lg', sem: [['--control-gap-sm', true], ['--control-gap-md', true]], prim: [['--space-1-5'], ['--space-2']], value: [{ text: '6px' }, { text: '8px' }] },
    { prop: 'Label sm', c: '--btn-font-sm-*', sem: [['--type-label-sm']], prim: [['--weight-medium'], ['--font-size-12', true], ['--line-height-15', true]], value: [{ text: '500 · 12 / 15' }] },
    { prop: 'Label md', c: '--btn-font-md-*', sem: [['--type-label-md']], prim: [['--weight-medium'], ['--font-size-14', true], ['--line-height-17', true]], value: [{ text: '500 · 14 / 17' }] },
    { prop: 'Label lg', c: '--btn-font-lg-*', sem: [['--type-label-lg']], prim: [['--weight-bold'], ['--font-size-16', true], ['--line-height-20', true]], value: [{ text: '700 · 16 / 20' }] },
    { prop: 'Icon / spinner sm·md / lg', c: '--btn-icon-sm / -md / -lg', sem: [['--icon-size-md', true], ['--icon-size-lg', true]], prim: [['--size-16', true], ['--size-18', true]], value: [{ text: '16px' }, { text: '18px' }] },
    { prop: 'Radius', c: '--btn-radius', sem: [['--radius-control', true]], prim: [['--radius-pill']], value: [{ text: '999px' }] },
  ] },
  { group: 'Motion', rows: [
    { prop: 'Colour, lift, nudge', c: '--btn-duration · -easing', sem: [['--motion-duration-fast'], ['--motion-easing-standard']], prim: [['--duration-140'], ['--easing-standard']], value: [{ text: '140ms' }] },
    { prop: 'Swap', c: '--btn-swap-duration · -scale', sem: [['--motion-duration-fast']], prim: [['--duration-140']], value: [{ text: '140ms · from 0.8' }] },
    { prop: 'Tick draw · hold', c: '--btn-tick-duration · --btn-done-hold', sem: [['--motion-duration-base']], prim: [['--duration-200']], value: [{ text: '200ms · 1000ms' }] },
    { prop: 'Lift · nudge', c: '--btn-lift · --btn-nudge', sem: [], prim: [], value: [{ text: '1px · 2px' }] },
    { prop: 'Spinner wait · minimum', c: '--btn-spinner-delay · -min', sem: [], prim: [], value: [{ text: '300ms · 500ms' }] },
    { prop: 'Spinner turn · reduced motion', c: '--btn-spinner-speed · -speed-reduced', sem: [], prim: [], value: [{ text: '800ms · 3000ms' }] },
  ] },
];

const NewPill = () => <em className={s.new}>NEW</em>;
const TokList = ({ items }: { items: Tok[] }) => (
  <div className={s.tokStack}>
    {items.map(([n, isNew]) => (
      <span key={n}>
        {n}
        {isNew ? <NewPill /> : null}
      </span>
    ))}
  </div>
);

function Tokens() {
  return (
    <>
      <div className={`${s.tableWrap} ${s.tokTable}`}>
        <table className={s.table}>
          <thead>
            <tr>
              <th>Property</th>
              <th>Component token</th>
              <th>Semantic token</th>
              <th>Primitive</th>
              <th>Value</th>
            </tr>
          </thead>
          {ROWS.map((g) => (
            <tbody key={g.group}>
              <tr className={s.groupRow}>
                <th colSpan={5}>{g.group}</th>
              </tr>
              {g.rows.map((r) => (
                <tr key={r.prop + r.c}>
                  <td>{r.prop}</td>
                  <td className={s.mono}>{r.c}</td>
                  <td className={s.mono}><TokList items={r.sem} /></td>
                  <td className={s.mono}><TokList items={r.prim} /></td>
                  <td className={s.mono}>
                    <div className={s.tokStack}>
                      {r.value.map((v, i) => (
                        <span key={i} className={s.valRow}>
                          {v.hex ? <i className={s.swatch} style={{ background: v.hex }} /> : null}
                          {v.text}
                        </span>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>
      <div className={s.cards3}>
        <div className={s.note}>
          <h3>New primitives</h3>
          <p>Colour: <Code>--violet-25</Code> … <Code>--violet-900</Code> (12-step Workbench Violet ramp from the Figma build), <Code>--red-550</Code>, <Code>--red-650</Code>, <Code>--black</Code>, <Code>--transparent</Code>. Dimension: <Code>--size-16</Code>, <Code>--size-18</Code>. Shadows are composed once as primitives so the semantic layer only references them.</p>
        </div>
        <div className={s.note}>
          <h3>New semantic tokens</h3>
          <p>Gradient start/end per action state, brand label steps, subtle action fills, two focus rings, shadow recipes, control height/padding/gap/radius, and icon sizes. Marked <NewPill /> above.</p>
        </div>
        <div className={s.note}>
          <h3>Nothing existing changed value</h3>
          <p><Code>--control-h-*</Code>, <Code>--type-label-sm/md</Code> and the neutral surface, hover and disabled tokens keep their values. <Code>--action-primary</Code> (purple-500 #5E27F5) still drives every other screen.</p>
        </div>
      </div>
      <div className={s.cards2}>
        <div className={`${s.note} ${s.warn}`}>
          <h3>Decision: one purple or two</h3>
          <p>Buttons now use violet-500 #5B47FF; tabs, chips and selection still use purple-500 #5E27F5. They’re 1 step apart and look the same at a glance. Either point <Code>--action-primary</Code> at violet-500 or retire the violet ramp later.</p>
        </div>
        <div className={`${s.note} ${s.warn}`}>
          <h3>Contrast: destructive hover</h3>
          <p>White on red-550 #E33A3A is 4.26:1, under 4.5:1 at every button size (16px 600 isn’t large text). Suggest a red-600 → red-650 hover gradient instead.</p>
        </div>
      </div>
      <p className={s.foot}>
        Three tiers: primitives (raw values) → semantic (a job) → component (<Code>--btn-*</Code>). Rule: screens use semantic tokens, components use component tokens, and only <Code>tokens.css</Code> mentions a primitive. The Small loading label now uses <Code>type/label-sm</Code> (12/15); the 13/18 one-off in Figma should be fixed there.
      </p>
    </>
  );
}

export function ButtonGuidelines() {
  return (
    <div className={s.page}>
      <header className={s.hero}>
        <p className={s.eyebrow}>Design system v1.0 · 02 Components</p>
        <h1 className={s.title}>Button</h1>
        <p className={s.lead}>
          <b>Five variants, three sizes, six states.</b> Values come from the Figma build (Inter, Workbench Violet) and resolve through tokens. Use this page to pick the right button, then follow the rules so every Question Bank screen reads the same way. AI tools and engineers: section 12 is the machine-readable spec.
        </p>
      </header>

      <Section n="01" title="Anatomy" lead="One pill, four slots. Icons are hidden by default; turn them on per use case.">
        <Anatomy />
        <Table
          head={['Property', 'Small', 'Medium', 'Large']}
          rows={[
            ['Height', '36', '40', '48'],
            ['Padding (top/side/bottom)', '9 · 16 · 9', '10 · 20 · 10', '14 · 24 · 14'],
            ['Gap icon ↔ label', '6', '8', '8'],
            ['Label', '12/15 · 600', '14/17 · 600', '16/20 · 600'],
            ['Icon / spinner', '16', '16', '18'],
            ['Radius', '999', '999', '999'],
          ]}
        />
      </Section>

      <Section n="02" title="Variants & hierarchy" lead="Choose by importance, not looks. Start with Secondary; promote to Primary only for the one action that moves the user forward.">
        <div className={s.cards5}>
          {variants.map((v) => (
            <div key={v.name} className={s.vcard}>
              <div className={s.vwell}><B {...v.v} /></div>
              <h3>{v.name}</h3>
              <p>{v.desc}</p>
              <p className={s.ex}>{v.ex}</p>
              <span className={s.pill}>{v.tag}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section n="03" title="States" lead="Every variant ships the same seven states. Shown at Medium. Hover only applies on devices that can hover.">
        <div className={s.tableWrap}>
          <table className={`${s.table} ${s.statesTable}`}>
            <thead>
              <tr>
                <th>Variant</th>
                {stateCols.map((c) => <th key={c} className={s.center}>{c}</th>)}
              </tr>
            </thead>
            <tbody>
              {stateRows.map((r) => (
                <tr key={r.name}>
                  <td>
                    <b>{r.name}</b>
                    <div className={s.tokName}>{r.token}</div>
                  </td>
                  {stateCols.map((c) => (
                    <td key={c} className={s.center}>
                      <B variant={r.v} label={r.label} {...stateProps(c)} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className={s.cards3}>
          <div className={s.note}>
            <h3>Hover lifts, pressed sinks</h3>
            <p>Primary and Destructive move the label up 1px on hover, and Primary also adds a drop shadow; pressed moves it down 1px with an inset shadow. Padding shifts by 1px so the height never changes.</p>
          </div>
          <div className={s.note}>
            <h3>Focus is a ring, not a colour</h3>
            <p>Keyboard focus adds a 4px ring and keeps the default fill. Hover and focus can combine; the ring stays on top.</p>
          </div>
          <div className={s.note}>
            <h3>Disabled and loading keep width</h3>
            <p>Disabled goes to slate-200 / slate-400 for every filled variant. Loading puts a spinner where the icon is, or where the label is when there is no icon, and blocks clicks. The button doesn&apos;t resize.</p>
          </div>
        </div>
      </Section>

      <Section n="04" title="Sizes" lead="Medium is the default.">
        <Table
          head={['Size', 'Preview', 'Height', 'Padding', 'Label', 'Icon', 'Gap', 'Use for']}
          cls={s.sizesTable}
          rows={[
            [<b key="s">Small</b>, <div key="p" className={s.inline}><B variant="primary" size="sm" label="Add" icon={icons.plus} /><B size="sm" label="Cancel" /></div>, '36', '9 · 16', '12/15 · 600', '16', '6', 'Table rows, sticky list header, bulk bar, filter row'],
            [<span key="m"><b>Medium</b> (default)</span>, <div key="p" className={s.inline}><B variant="primary" size="md" label="Add" icon={icons.plus} /><B size="md" label="Cancel" /></div>, '40', '10 · 20', '14/17 · 600', '16', '8', 'Everywhere by default: page header, dialogs, forms'],
            [<b key="l">Large</b>, <div key="p" className={s.inline}><B variant="primary" size="lg" label="Submit test" /><B size="lg" label="Back" /></div>, '48', '14 · 24', '16/20 · 600', '18', '8', 'Student test screens, touch, one hero action'],
          ]}
        />
        <p className={s.small}>Change size for the context, never for emphasis. Use the variant for emphasis.</p>
      </Section>

      <Section n="05" title="Motion" lead="Playful through order and direction, never bounce. Every button works the same way.">
        <Motion />
      </Section>

      <Section n="06" title="Icons, groups & special buttons" lead="Icons support the label; they don’t replace it. At most one icon per side.">
        <div className={s.cards5}>
          <div className={s.vcard}>
            <div className={s.vwell}><B label="Preview" /></div>
            <h3>Label only</h3>
            <p>Default for dialogs and forms.</p>
          </div>
          <div className={s.vcard}>
            <div className={s.vwell}><B variant="primary" label="Upload" icon={icons.upload} /></div>
            <h3>Leading icon</h3>
            <p>Names the object: plus, upload, trash, eye.</p>
          </div>
          <div className={s.vcard}>
            <div className={s.vwell}><B variant="link" label="View all" icon={icons.arrowRight} iconPosition="trailing" /></div>
            <h3>Trailing icon</h3>
            <p>Says what happens next: → page, ▾ menu, ↗ new tab.</p>
          </div>
          <div className={s.vcard}>
            <div className={s.vwell}><B label="Sort: Newest" icon={icons.chevronDown} iconPosition="trailing" menu /></div>
            <h3>Menu button</h3>
            <p>Opens a list. Chevron flips while open; <Code>aria-expanded</Code>.</p>
          </div>
          <div className={s.vcard}>
            <div className={s.vwell}>
              <B iconOnly icon={icons.ellipsis} ariaLabel="More actions" />
              <B iconOnly variant="tertiary" icon={icons.close} ariaLabel="Close" />
            </div>
            <h3>Icon only</h3>
            <p>Square, same height. Well-known icons only, with <Code>aria-label</Code> + tooltip.</p>
          </div>
        </div>
        <Table head={['Use case', 'Slot', 'Icon', 'Question Bank example']} rows={useCases} />
        <div className={s.cards3}>
          <div className={s.vcard}>
            <div className={s.pairRow}><B size="sm" label="Cancel" /><B size="sm" variant="primary" label="Add" /></div>
            <h3>Button pair</h3>
            <p>8px apart. Primary last. Used in the sticky list header after selecting rows.</p>
          </div>
          <div className={s.vcard}>
            <div className={s.pairRow}><B variant="primary" label="Submit test" fullWidth /></div>
            <h3>Full width</h3>
            <p>Only in narrow panels, mobile and single-action forms.</p>
          </div>
          <div className={s.vcard}>
            <div className={s.pairRow}><B variant="primary" label="Upload" icon={icons.upload} loading /></div>
            <h3>Loading with an icon</h3>
            <p>The spinner replaces the icon and the label stays; <Code>aria-busy=&quot;true&quot;</Code>.</p>
          </div>
        </div>
      </Section>

      <Section n="07" title="Usage guidelines" lead="Six do/don’t pairs, mostly from Question Bank screens.">
        <div className={s.pairs}>
          <Pair
            good={<Bar a={{ variant: 'secondary', label: 'Upload', icon: icons.upload }} b={{ variant: 'primary', label: 'Add questions', icon: icons.plus }} />}
            bad={<Bar a={{ variant: 'primary', label: 'Upload', icon: icons.upload }} b={{ variant: 'primary', label: 'Add questions', icon: icons.plus }} />}
            goodNote="One primary per region. Upload stays secondary."
            badNote="Two primaries compete; nobody knows which comes first."
          />
          <Pair
            good={<Dialog><B size="sm" label="Cancel" /><B size="sm" variant="destructive" label="Delete" /></Dialog>}
            bad={<Dialog><B size="sm" variant="destructive" label="Yes" /><B size="sm" label="No" /></Dialog>}
            goodNote="Dialog footers right-align: Cancel first, the outcome last, named."
            badNote="“Yes / No” hide what happens, and danger shouldn’t lead."
          />
          <Pair
            good={<div className={s.form}><Option label="Option A" /><Option label="Option B" /><div className={s.formAdd}><B variant="tertiary" label="Add option" icon={icons.plus} size="sm" /></div></div>}
            bad={<div className={s.form}><Option label="Option A" /><Option label="Option B" /><div className={s.formAdd}><B variant="primary" label="Add option" icon={icons.plus} size="sm" /></div></div>}
            goodNote="Adds inside a form are Tertiary, so the form’s Save stays the loudest thing."
            badNote="A primary inside the form fights the Save button."
          />
          <Pair
            good={<div className={s.inline}><B variant="primary" label="Download results" /><B label="Save draft" /></div>}
            bad={<div className={s.inline}><B variant="primary" label="SUBMIT" /><B label="Click here" /></div>}
            goodNote="A plain verb, sentence case, one or two words."
            badNote="ALL CAPS, vague labels, or a generic “OK”."
          />
          <Pair
            good={<div className={s.inline}><B variant="primary" label="Continue" /><B variant="primary" label="Add" /></div>}
            bad={<div className={s.inline}><B variant="primary" label="Continue to next step" /><B variant="primary" label="Add 3 items to list" /></div>}
            goodNote="Keep the call to action short and direct: Continue, Next, Proceed, Add."
            badNote="Counts, objects and destinations in the label. Put them in the heading or description."
          />
          <Pair
            good={<div className={s.tipWrap}><span className={s.tip}>Add a correct answer to save this question.</span><B variant="primary" label="Add" disabledReason="Add a correct answer to save this question." /></div>}
            bad={<div className={s.tipWrap}><B variant="primary" label="Add" disabled /></div>}
            goodNote="Disabled? A tooltip on hover and focus says why. Use aria-disabled so it stays focusable."
            badNote="A silent disabled button with no reason."
          />
        </div>
      </Section>

      <Section n="08" title="Placement & layout" lead="Where buttons sit matters as much as how they look.">
        <div className={s.cards3}>
          {placement.map(([t, d], i) => (
            <div key={t} className={s.pcard}>
              <span className={s.pnum}>{i + 1}</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section n="09" title="Accessibility & behaviour" lead="Keyboard, screen reader, touch.">
        <Table head={['Topic', 'Rule']} cls={s.a11yTable} rows={a11y.map(([t, r]) => [t, r])} />
      </Section>

      <Section n="10" title="Tokens" lead="Every value resolves component → semantic → primitive. Don’t ship raw hex.">
        <Tokens />
      </Section>
      <Section n="11" title="Spec for code" lead="Machine-readable version of this page. Engineers and code assistants read this first: where the source is, copy-paste code, and every prop."><ButtonSpec /></Section>
    </div>
  );
}
