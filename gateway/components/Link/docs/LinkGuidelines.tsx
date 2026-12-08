import type { ReactNode } from 'react';
import { Button } from '../../Button';
import { Icon } from '../../Icon';
import { Link } from '../Link';
import s from './LinkGuidelines.module.css';

/* The Link page, written from the PDF: same sections, numbers, wording and order. */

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

function Table({ head, rows, cls }: { head: string[]; rows: ReactNode[][]; cls?: string }) {
  return (
    <div className={`${s.tableWrap} ${cls ?? ''}`}>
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

/** A demo with a caption underneath, as the PDF's cards are laid out. */
function LCard({ demo, stack, children }: { demo: ReactNode; stack?: boolean; children: ReactNode }) {
  return (
    <div className={s.lcard}>
      <div className={stack ? s.stack : undefined}>{demo}</div>
      <div className={s.lcap}>{children}</div>
    </div>
  );
}

const Back = ({ children = 'Back to Live board', ...rest }: Partial<React.ComponentProps<typeof Link>>) => (
  <Link href="#" kind="back" onClick={go} {...rest}>{children}</Link>
);

/* ---------- 01 Anatomy ---------- */
function Anatomy() {
  return (
    <>
      <div className={`${s.anatStage}`}>
        <div className={s.figLink}>
          <div className={s.figReal}>
            <span>Back link at 3×, hover · real size:</span>
            <Back forceState="hover" />
          </div>
          <div className={s.figBox}>
            <div><Back forceState="hover" /></div>
          </div>
          <span className={s.ln} style={{ left: 180, top: 168, width: 70, height: 1 }} />
          <span className={s.cl} style={{ left: 20, top: 157 }}><span className={s.cn}>1</span>Icon · arrow-left 16</span>
          <span className={s.ln} style={{ left: 560, top: 76, width: 1, height: 44 }} />
          <span className={s.cl} style={{ left: 549, top: 54 }}><span className={s.cn}>2</span>Label · “Back to” + page name</span>
          <span className={s.ln} style={{ left: 670, top: 190, width: 90, height: 1 }} />
          <span className={s.cl} style={{ left: 749, top: 180 }}><span className={s.cn}>3</span><span>Underline · hover only,<br />2px</span></span>
          <span className={s.ln} style={{ left: 300, top: 76, width: 1, height: 44 }} />
          <span className={s.cl} style={{ left: 289, top: 54 }}><span className={s.cn}>4</span>Gap 6px</span>
          <span className={s.ln} style={{ left: 440, top: 216, width: 1, height: 72 }} />
          <span className={s.cl} style={{ left: 429, top: 288 }}><span className={s.cn}>5</span>Hit area · 32px tall (6px padding)</span>
        </div>
      </div>
      <ol className={s.legend}>
        <li><span className={s.pnum}>1</span><p><strong>Icon</strong> — Lucide <Code>arrow-left</Code>, 16px, stroke 2, <Code>currentColor</Code>. Only on back links; external links get <Code>arrow-up-right</Code> 14px after the label.</p></li>
        <li><span className={s.pnum}>2</span><p><strong>Label</strong> — Says where it goes: “Back to Live board”, “View all results”. Never “Click here” or “Back”.</p></li>
        <li><span className={s.pnum}>3</span><p><strong>Underline</strong> — Standalone and back links underline on hover. Inline links (inside a sentence) are always underlined.</p></li>
        <li><span className={s.pnum}>4</span><p><strong>Gap</strong> — 6px between icon and label (4px for a trailing icon).</p></li>
        <li><span className={s.pnum}>5</span><p><strong>Hit area</strong> — 32px tall with 6px top and bottom padding, so it is easy to hit next to a page title.</p></li>
      </ol>
      <div>
        <div className={s.specHead}><b>Component spec · Link</b><span>Text that takes you somewhere</span></div>
        <Table
          head={['PROPERTY', 'VALUE']}
          rows={[
            ['Colour', <><Code>text-link</Code> #0059B8 · 6.7:1 on white, 6.2:1 on canvas</>],
            ['Pressed', <><Code>blue-800</Code> #004DA1</>],
            ['Type · M', '14 / 20 · inline: inherits the sentence’s weight · standalone 600 · back 700'],
            ['Type · S', '12 / 18, same weights'],
            ['Type · L', '16 / 24, same weights · back-link icon 18 → 36px tall'],
            ['Underline', '1px, offset 3px · hover and pressed 2px'],
            ['Inline', 'Always underlined (link vs body text is only 1.6:1)'],
            ['Standalone', 'No underline at rest; underline on hover'],
            ['Back link', 'Arrow-left 16 · gap 6 · 6px padding → 32px tall · 8px above the page title'],
            ['External', 'Trailing arrow-up-right 14 · opens a new tab'],
            ['Focus', <>2px <Code>border-focus</Code> outline, 2px offset, <Code>radius-sm</Code></>],
            ['Visited', 'No visited colour; links in the app are tasks people repeat'],
            ['Motion', 'None. Underline appears instantly.'],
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
      <LCard demo={<p className={s.sent}>Your attempt is saved. See the <Link href="#" kind="inline" onClick={go}>exam rules</Link> before you start.</p>}>
        <h3>Inline</h3><p>Inside a sentence. Always underlined, takes the sentence’s size and weight.</p>
      </LCard>
      <LCard demo={<Link href="#" kind="standalone" chevron onClick={go}>View all results</Link>}>
        <h3>Standalone</h3><p>On its own line or at the end of a card or section. 600, underline on hover.</p>
      </LCard>
      <LCard demo={<Back />}>
        <h3>Back link</h3><p>One level up, top-left above the page title. 700 with an arrow.</p>
      </LCard>
      <LCard demo={<Link href="#" kind="external" onClick={go}>Proctoring guidelines</Link>}>
        <h3>External</h3><p>Leaves SkillWiz, opens a new tab. Never during a live test.</p>
      </LCard>
    </div>
  );
}

/* ---------- 03 States ---------- */
function States() {
  return (
    <div className={s.g4}>
      <LCard demo={<Back />}><b>Default</b>: <Code>text-link</Code>, no underline.</LCard>
      <LCard demo={<Back forceState="hover" />}><b>Hover</b>: 2px underline, offset 3px.</LCard>
      <LCard demo={<Back forceState="pressed" />}><b>Pressed</b>: <Code>blue-800</Code> + underline.</LCard>
      <LCard demo={<Back forceState="focus" />}><b>Focus</b>: 2px focus ring, 2px offset. Keyboard only.</LCard>
      <LCard demo={<span>See the <Link href="#" kind="inline" onClick={go}>exam rules</Link>.</span>}><b>Inline · default</b>: Always underlined, 1px.</LCard>
      <LCard demo={<span>See the <Link href="#" kind="inline" forceState="hover" onClick={go}>exam rules</Link>.</span>}><b>Inline · hover</b>: 2px underline.</LCard>
      <LCard demo={<Link href="#" kind="standalone" chevron onClick={go}>View all results</Link>}><b>Standalone · default</b>: No underline at rest.</LCard>
      <LCard demo={<span className={s.unavail}>Results open after review</span>}><b>Unavailable</b>: No disabled link. Show plain text that says why.</LCard>
    </div>
  );
}

/* ---------- 04 Sizes ---------- */
function Sizes() {
  return (
    <div className={s.g3}>
      <LCard stack demo={<>
        <Back size="sm" />
        <p className={`${s.sent} ${s.sm}`}>Need help? <Link href="#" kind="inline" onClick={go}>Contact your proctor</Link>.</p>
        <Link href="#" kind="standalone" size="sm" onClick={go}>View log</Link>
      </>}><b>S · 12 / 18</b>: Table rows, helper text, footers. Hit area stays 24px or more.</LCard>
      <LCard stack demo={<>
        <Back />
        <p className={s.sent}>See the <Link href="#" kind="inline" onClick={go}>exam rules</Link> before you start.</p>
        <Link href="#" kind="standalone" chevron onClick={go}>View all results</Link>
      </>}><b>M · 14 / 20 · default</b>: Page headers, cards, forms, panels.</LCard>
      <LCard stack demo={<>
        <Back size="lg">Back to Assessments</Back>
        <p className={`${s.sent} ${s.lg}`}>Read the <Link href="#" kind="inline" onClick={go}>exam rules</Link> before you start.</p>
        <Link href="#" kind="standalone" size="lg" chevron onClick={go}>View all results</Link>
      </>}><b>L · 16 / 24</b>: Student pages with 16px body text: exam instructions, assessment details, empty states.</LCard>
    </div>
  );
}

/* ---------- 05 Link or button? ---------- */
function LinkOrButton() {
  return (
    <div className={s.g3}>
      <LCard demo={<Link href="#" kind="standalone" chevron onClick={go}>View all results</Link>}>
        <h3>Link</h3><p>Goes somewhere: another page, a section, a file, an outside site. Uses <Code>&lt;a href&gt;</Code>.</p>
      </LCard>
      <LCard demo={<Button variant="secondary" size="sm" label="Pause exam…" />}>
        <h3>Button</h3><p>Does something here: saves, submits, opens a dialog, changes state. See Button.</p>
      </LCard>
      <LCard demo={<Button variant="secondary" size="sm" label="Back to Live board" icon={<Icon name="arrow-left" size="sm" />} />}>
        <h3>Not this</h3><p>A button that only navigates. Make it a Back link instead.</p>
      </LCard>
    </div>
  );
}

/* ---------- 07 Usage ---------- */
function Usage() {
  return (
    <div className={s.pairs}>
      <Pair good={<Back />} bad={<Back>Back</Back>} goodNote="Name the destination." badNote="Use a bare “Back”; people can’t tell where it goes." />
      <Pair
        good={<span>See the <Link href="#" kind="inline" onClick={go}>exam rules</Link> before you start.</span>}
        bad={<span>See the <a className={s.bare} href="#" onClick={go}>exam rules</a> before you start.</span>}
        goodNote="Underline links inside sentences."
        badNote="Rely on blue alone: it’s only 1.6:1 against body text."
      />
      <Pair
        good={<span><Link href="#" kind="inline" onClick={go}>Download the attempt log</Link> (CSV, 12 KB)</span>}
        bad={<span>To get the attempt log, <Link href="#" kind="inline" onClick={go}>click here</Link>.</span>}
        goodNote="Say what the link opens."
        badNote="Write “click here” or “read more”."
      />
      <Pair good={<Back />} bad={<Button variant="secondary" size="sm" label="Back to Live board" icon={<Icon name="arrow-left" size="sm" />} />} goodNote="Use a link to navigate." badNote="Dress navigation up as a button." />
    </div>
  );
}

/* ---------- page ---------- */
export function LinkGuidelines() {
  return (
    <div className={s.page}>
      <header className={s.hero}>
        <p className={s.eyebrow}>SkillWiz design system · Components</p>
        <h1 className={s.title}>Link</h1>
        <p className={s.lead}>Text that takes people somewhere: another page, a section, a file or another site. Four forms: inline, standalone, back link and external.</p>
        <p className={s.heroNote}>Added 8 Dec 2026. Matches the back link on the Breadcrumb page and the Link variant on the Button page.</p>
      </header>

      <Section n="01" title="Anatomy" lead="The back link at 3×, in its hover state."><Anatomy /></Section>
      <Section n="02" title="Variants" lead="Four forms, one colour."><Variants /></Section>
      <Section n="03" title="States" lead="Hover and pressed add the underline; focus adds the ring."><States /></Section>
      <Section n="04" title="Sizes" lead="Three sizes; links follow the text around them."><Sizes /></Section>
      <Section n="05" title="Link or button?" lead="Pick by what happens on click."><LinkOrButton /></Section>

      <Section n="06" title="Behaviour" lead="Where links go and how back links return.">
        <Table
          head={['RULE', 'BEHAVIOUR']}
          rows={[
            ['Back link', 'Goes to the parent page, not browser history. Restores that page’s filters, tab and scroll. Label names the page: “Back to Live board”, “Back to Assessments”.'],
            ['Back or breadcrumb?', 'One level deep and returning to a working view: back link. Two or more levels: breadcrumb (see Breadcrumb). Never both on one page.'],
            ['Placement', 'Back link top-left, 8px above the page title. Standalone links at the end of the content they belong to (“View all results” under the list).'],
            ['New tab', 'Only for external links and files (PDF report). Internal links open in the same tab.'],
            ['Live test', 'No links that leave the test. Help opens in a side panel inside the exam.'],
            ['Long labels', 'Wrap; never truncate a link mid-word. Keep labels to 4 words where possible.'],
            ['Unsaved changes', 'If the current page has unsaved edits, the back link asks before leaving (“Leave without saving?”).'],
          ]}
        />
      </Section>

      <Section n="07" title="Usage guidelines" lead="Four ways links go wrong."><Usage /></Section>

      <Section n="08" title="Accessibility" lead="Native links, real labels, underlines in text.">
        <Table
          head={['TOPIC', 'RULE']}
          rows={[
            ['Element', <>Native <Code>&lt;a href&gt;</Code>. Never a <Code>&lt;span&gt;</Code> or <Code>&lt;div&gt;</Code> with a click handler, and never <Code>href=&quot;#&quot;</Code> for an action.</>],
            ['Name', <>The visible label is the accessible name. Icons are <Code>aria-hidden</Code>.</>],
            ['External', <>Add “(opens in new tab)” as visually hidden text, and <Code>rel=&quot;noopener&quot;</Code>.</>],
            ['Colour', 'Link on white 6.7:1. Inline links must be underlined: blue vs body text is 1.6:1, under the 3:1 needed to tell them apart.'],
            ['Focus', <>2px <Code>border-focus</Code> ring with 2px offset, keyboard only; never removed.</>],
            ['Target', 'At least 24 × 24px (WCAG 2.5.8). Back link is 32px tall.'],
            ['Back link', <>Lives inside the page’s <Code>&lt;main&gt;</Code>, before the <Code>&lt;h1&gt;</Code>, so it is read first.</>],
          ]}
        />
      </Section>

      <Section n="09" title="Tokens" lead="Existing tokens only.">
        <Table
          head={['ELEMENT', 'TOKENS']}
          rows={[
            ['Colour', <><Code>--color-text-link</Code> · pressed <Code>--color-blue-800</Code> · unavailable <Code>--color-text-disabled</Code></>],
            ['Type', <><Code>--font-size-14</Code> / <Code>--line-height-20</Code> · <Code>--font-size-12</Code> / <Code>--line-height-18</Code> · <Code>--font-size-16</Code> / <Code>--line-height-24</Code> · <Code>--font-weight-semibold</Code> · <Code>--font-weight-bold</Code></>],
            ['Spacing', <>Gap <Code>--spacing-6</Code> (trailing icon <Code>--spacing-4</Code>) · padding <Code>--spacing-6</Code> · above title <Code>--spacing-8</Code></>],
            ['Focus', <><Code>--color-border-focus</Code> · <Code>--radius-sm</Code></>],
          ]}
        />
      </Section>
    </div>
  );
}
