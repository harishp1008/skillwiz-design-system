import type { ReactNode } from 'react';
import { tokenMeta, tokenValues, type TokenPath } from '../../../tokens/tokens.generated';
import { Breadcrumb, BackLink } from '../Breadcrumb';
import { labelIcons } from '../../shared/labelIcons';
import { SourceLinks } from '../../shared/docs/SourceLinks';
import { stopDemoLinks } from '../../shared/docs/demoLinks';
import base from '../../Button/docs/ButtonGuidelines.module.css';
import s from './BreadcrumbGuidelines.module.css';

/* Page chrome (section, table, cards, do/don't) is shared with the Button page via its CSS module; extra layout is in CheckboxGuidelines.module.css. */

function Tok({ path }: { path: TokenPath }) {
  const meta = tokenMeta[path];
  const ref = meta.references?.[0];
  return (
    <>
      <code>{meta.cssVar}</code>
      <span className={base.mapped}>{ref ? `→ ${ref}` : String(tokenValues[path])}</span>
    </>
  );
}
const toks = (...paths: string[]) => (
  <div className={s.toks}>
    {paths.map((p) => (
      <div key={p}>
        <Tok path={p as TokenPath} />
      </div>
    ))}
  </div>
);
const bc = (...p: string[]) => toks(...p.map((x) => `breadcrumb.${x}`));

function Section({ n, title, intro, children }: { n: string; title: string; intro?: ReactNode; children: ReactNode }) {
  return (
    <section className={base.section} aria-labelledby={`bc-${n}`}>
      <h2 id={`bc-${n}`} className={base.h2}>
        <span>{n}</span>
        {title}
      </h2>
      {intro ? <p className={base.intro}>{intro}</p> : null}
      {children}
    </section>
  );
}

function Table({ head, rows }: { head: ReactNode[]; rows: ReactNode[][] }) {
  return (
    <div className={base.tableWrap}>
      <table className={base.table}>
        <thead>
          <tr>{head.map((h, i) => <th key={i}>{h}</th>)}</tr>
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

function Card({ title, children, text, white }: { title?: ReactNode; children: ReactNode; text: ReactNode; white?: boolean }) {
  return (
    <div className={base.card}>
      <div className={`${s.stage} ${white ? s.stageWhite : ''}`}>{children}</div>
      <div className={base.cardBody}>
        {title ? <h3 className={base.cardTitle}>{title}</h3> : null}
        <p className={base.cardText}>{text}</p>
      </div>
    </div>
  );
}

function DoDont({ ok, text, children }: { ok: boolean; text: ReactNode; children: ReactNode }) {
  return (
    <div className={base.dd}>
      <div className={`${base.ddStage} ${s.ddStage}`}>{children}</div>
      <div className={`${base.ddFoot} ${ok ? '' : base.ddFootBad}`}>
        <span className={`${base.ddIcon} ${ok ? '' : base.ddIconBad}`} aria-hidden="true">
          {ok ? labelIcons.checkCircle : labelIcons.close}
        </span>
        <span>
          <b className={base.strong}>{ok ? 'Do.' : 'Don’t.'}</b> {text}
        </span>
      </div>
    </div>
  );
}





const A = { label: 'Assessment', href: '#' };
const T = { label: 'coding test_13der', href: '#' };
const cur = { label: 'System check' };
const Steps = () => (
  <span className={s.steps}>
    <span className={s.step}><span className={s.dot}>1</span>System check</span>
    <span className={s.stepLine} />
    <span className={s.step}><span className={s.dot} data-off>2</span>Instructions</span>
  </span>
);

export function BreadcrumbGuidelines() {
  return (
    <div className={base.page} onClickCapture={stopDemoLinks}>
      <header>
        <p className={base.eyebrow}>Components</p>
        <h1 className={base.title}>Breadcrumb</h1>
        <p className={base.lead}>Shows where a page sits in the hierarchy and links back up it. Used above page titles in the student test flow and the results pages.</p>
      </header>

      <Section n="01" title="Anatomy" intro="A three-level breadcrumb, shown at 1.6×.">
        <div className={base.card}>
          <div className={s.ana}>
            <div className={s.bigStage}><div className={s.big}><Breadcrumb items={[A, T, cur]} /></div></div>
            <ol className={s.legend}>
              {[
                ['Nav', <>A <code>nav</code> with <code>aria-label=&quot;Breadcrumb&quot;</code> holding an ordered list. Sits above the page title, 8px gap.</>],
                ['Link', 'Each ancestor page. Link colour, no underline until hover. Truncates at 200px with a tooltip.'],
                ['Separator', 'Chevron icon, 14px, in the disabled text colour. Hidden from screen readers.'],
                ['Current page', <>Plain text with <code>aria-current=&quot;page&quot;</code>. Never a link.</>],
                ['Overflow', 'A “…” button that holds the middle levels when there are more than 4.'],
              ].map(([t, d], i) => (
                <li key={String(t)}>
                  <span className={s.numDark}>{i + 1}</span>
                  <span><b className={base.strong}>{t}.</b> {d}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
        <Table
          head={['Part', 'Value']}
          rows={[
            ['Text', '14 / 20 semibold (sm: 12 / 18)'],
            ['Link', 'Blue, underline on hover'],
            ['Current page', 'Grey, max 320 then “…”'],
            ['Separator', 'Chevron 14, 6px each side'],
            ['Focus', '2px ring, offset 2'],
            ['Hit area', 'Min 24 high (2px padding)'],
            ['Gap to title', '8 below'],
          ]}
        />
      </Section>

      <Section n="02" title="Variants" intro="Pick by depth and by where the person needs to go back to.">
        <div className={s.cols2}>
          <Card title="Default · 2 levels" text="Section › page. The page title repeats the last item, which is fine."><Breadcrumb items={[A, { label: 'coding test_13der' }]} /></Card>
          <Card title="Deep · 3–4 levels" text="Every level shows when there are 4 or fewer."><Breadcrumb items={[A, T, cur]} /></Card>
          <Card title="Collapsed · 5+ levels" text="First level, “…” for the middle, then the current page."><Breadcrumb items={[A, T, { label: 'Result', href: '#' }, { label: 'Instructions', href: '#' }, { label: 'System check' }]} /></Card>
          <Card title="Truncated" text="An ancestor longer than 200px ends in “…”; hover or focus shows the full name."><Breadcrumb items={[A, { label: 'Web Testing LPU — Proctored Set 2.22 for final year', href: '#' }, { label: 'Result' }]} /></Card>
          <Card title="Back link" text="One level, returning to a working view (Live board, Results) with filters and scroll kept."><BackLink href="#" keepState>Back to Live board</BackLink></Card>
          <Card title="Small · 12" text="Only inside dense headers such as drawers and the proctor toolbar."><Breadcrumb size="sm" items={[A, T, cur]} /></Card>
        </div>
      </Section>

      <Section n="03" title="States" intro="Links change on hover, focus and press. The current page never changes.">
        <div className={s.cards4}>
          <Card white title="Default" text="Link blue, no underline."><Breadcrumb items={[A, { label: 'coding test_13der' }]} /></Card>
          <Card white title="Hover" text="Underline, offset 3."><Breadcrumb items={[A, { label: 'coding test_13der' }]} forceState={{ index: 0, state: 'hover' }} /></Card>
          <Card white title="Focus" text="2px focus ring, offset 2."><Breadcrumb items={[A, { label: 'coding test_13der' }]} forceState={{ index: 0, state: 'focus' }} /></Card>
          <Card white title="Pressed" text="Pressed link colour."><Breadcrumb items={[A, { label: 'coding test_13der' }]} forceState={{ index: 0, state: 'pressed' }} /></Card>
          <Card white title="Truncated + tooltip" text="Full name on hover and focus. Hover the link."><Breadcrumb items={[A, { label: 'Web Testing LPU — Proctored Set 2.22 for final year', href: '#' }, { label: 'Result' }]} /></Card>
          <Card white title="Overflow open" text="Menu lists the hidden levels in order."><Breadcrumb menuOpen items={[A, T, { label: 'Result', href: '#' }, { label: 'Instructions', href: '#' }, { label: 'System check' }]} /></Card>
          <Card white title="Back link · hover" text="Underline on the text, arrow stays."><BackLink href="#" forceHover>Back to Live board</BackLink></Card>
          <Card white title="Top level" text="No breadcrumb on a top-level page; the nav shows where you are."><span className={s.none}>Assessment</span></Card>
        </div>
      </Section>

      <Section n="04" title="Sizes" intro="Two sizes. Default everywhere except dense panels.">
        <Table
          head={['Size', 'Text', 'Chevron', 'Gap', 'Use']}
          rows={[
            ['md · default', '14 / 20 · 600', '14', '6', 'Page headers on every product'],
            ['sm', '12 / 18 · 600', '12', '4', 'Drawers, panels and dense toolbars'],
          ]}
        />
      </Section>

      <Section n="05" title="Behaviour" intro="When to use it, and how it collapses and truncates.">
        <Table
          head={['Topic', 'Rule']}
          rows={[
            ['When to use', 'Pages two or more levels deep in a hierarchy: Assessment › test › step, Results › student. Not on top-level pages, not in the live exam screen.'],
            ['Breadcrumb or back link', 'A breadcrumb shows where you are in a hierarchy. A back link returns to the working view you came from (Live board, Results) and keeps its filters, sort and scroll.'],
            ['Not for steps', 'Steps in a task (System check → Instructions) use the Step indicator, not the breadcrumb.'],
            ['Collapse', 'More than 4 levels: keep the first and the current page, put the middle in “…”. The menu lists them in order.'],
            ['Truncate', 'Ancestors max 200px, current page max 320px, both with “…” and the full name in a tooltip. Never cut to the point where two items read the same.'],
            ['Narrow widths', 'Below 640px show only the back link to the parent: “← coding test_13der”.'],
            ['Names', 'Use the page’s own title, in the same case. The current page matches the h1.'],
          ]}
        />
      </Section>

      <Section n="06" title="Do / don’t" intro="Four pairs from the product screens.">
        <div className={s.usage}>
          <DoDont ok text="Show the current page as plain text with aria-current."><Breadcrumb items={[A, { label: 'coding test_13der' }]} /></DoDont>
          <DoDont ok={false} text="Make the current page a link that reloads the page."><span className={s.typed}>Assessment <span className={s.sepFake}>›</span> <u>coding test_13der</u></span></DoDont>
          <DoDont ok text="Use the chevron icon, hidden from screen readers."><Breadcrumb items={[A, T, cur]} /></DoDont>
          <DoDont ok={false} text="Type “›” as text: screen readers read “greater than”."><span className={s.typed}>Assessment › coding test_13der › System check</span></DoDont>
          <DoDont ok text="Use a back link to return to the Live board with its filters kept."><BackLink href="#" keepState>Back to Live board</BackLink></DoDont>
          <DoDont ok={false} text="Rebuild a hierarchy for a working view; the proctor wants their wall back, not a path."><Breadcrumb items={[{ label: 'Live Board', href: '#' }, { label: 'Demo Proctored Set-2.22', href: '#' }, { label: 'Achintya Mishra' }]} /></DoDont>
          <DoDont ok text="Use the step indicator for System check → Instructions."><Steps /></DoDont>
          <DoDont ok={false} text="Use the breadcrumb for steps in a task."><Breadcrumb items={[{ label: 'System check', href: '#' }, { label: 'Instructions' }]} /></DoDont>
        </div>
      </Section>

      <Section n="07" title="Screens to align" intro="Found in a scan of the 156 product screens (20 use a breadcrumb).">
        <Table
          head={['Screens', 'Today', 'Change to']}
          rows={[
            ['SE-06 v2 · 00r screens (20)', 'Separator is sometimes an aria-hidden “›”, sometimes bare “›” text', 'Chevron icon, aria-hidden, on every screen'],
            ['Same 20 screens', 'Current page has no aria-current; links have no href', 'aria-current="page" on the last item; real links'],
            ['Same 20 screens', 'Plain nav with inline text', 'nav › ol › li list structure'],
            ['SE-06 v2 · 00r sc-ready, in-ready', '“Assessment › coding test_13der › System check”: steps inside the path', 'Stop at the test; steps go in the Step indicator below'],
            ['Proctor student page 6c and its 19 action screens', '“← Back to Live board” is a bordered button', 'Back link variant, or keep the Secondary button. Choose one and use it on 6c, Details and Report'],
          ]}
        />
      </Section>

      <Section n="08" title="Accessibility & API" intro="Structure, keyboard and the component props.">
        <Table
          head={['Topic', 'Rule']}
          rows={[
            ['Landmark', <><code>nav aria-label=&quot;Breadcrumb&quot;</code>, one per page.</>],
            ['List', 'An ordered list so screen readers say “list, 3 items”.'],
            ['Current', <><code>aria-current=&quot;page&quot;</code> on the last item, which is not focusable.</>],
            ['Separators', <>Icons with <code>aria-hidden</code>; never typed characters.</>],
            ['Overflow', <>A button with <code>aria-label=&quot;Show 2 more levels&quot;</code> and <code>aria-expanded</code>; arrow keys move through the menu, Esc closes and returns focus.</>],
            ['Targets & contrast', '24px minimum target; link blue on white 7 to 1, current page grey on white 5.7 to 1.'],
          ]}
        />
        <SourceLinks items={[{ label: 'Breadcrumb source', path: 'campus/components/Breadcrumb' }, { label: 'Component tokens', path: 'campus/tokens/component/component.json' }]} />
        <pre className={s.pre}>{`import { Breadcrumb, BackLink } from '@/components';

<Breadcrumb
  items={[
    { label: 'Assessment', href: '/assessment' },
    { label: 'coding test_13der', href: '/assessment/13der' },
    { label: 'System check' }, // current page, no href
  ]}
  maxItems={4} // collapse the middle above this
  size="md"    // "md" | "sm"
/>

<BackLink href="/live-board" keepState>Back to Live board</BackLink>`}</pre>
      </Section>

      <Section n="09" title="Tokens" intro="Existing colour, type and radius tokens. New here: three spacing tokens (separator gaps and the gap to the title) and the breadcrumb group.">
        <Table
          head={['Element', 'Tokens']}
          rows={[
            ['New', toks('space.breadcrumb-gap-md', 'space.breadcrumb-gap-sm', 'space.breadcrumb-title-gap')],
            ['Text', bc('font-size-md', 'line-height-md', 'font-size-sm', 'line-height-sm', 'weight')],
            ['Colour', bc('link', 'link-pressed', 'current', 'separator')],
            ['Separator and spacing', bc('separator-size-md', 'separator-size-sm', 'gap-md', 'gap-sm', 'hit-padding', 'title-gap')],
            ['Truncation', bc('link-max-width', 'current-max-width', 'underline-offset', 'tip-bg', 'tip-text', 'tip-font-size', 'tip-line-height', 'tip-radius', 'tip-padding-x', 'tip-padding-y')],
            ['Focus', bc('focus-color', 'focus-width', 'focus-offset', 'radius')],
            ['Overflow menu', bc('overflow-bg-open', 'menu-bg', 'menu-border', 'menu-radius', 'menu-shadow', 'menu-item-hover', 'menu-padding', 'menu-item-padding-x', 'menu-item-padding-y', 'menu-min-width')],
            ['Back link', bc('back-icon-size', 'back-gap')],
            ['Motion', bc('duration', 'easing')],
          ]}
        />
      </Section>
    </div>
  );
}
