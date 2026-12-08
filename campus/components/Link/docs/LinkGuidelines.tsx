import { Link } from '../Link';
import { Button } from '../../Button';
import { Icon } from '../../Icon';
import { base, c, Callout, Card, cv, DoDont, Hero, Legend, Rule, Section, SpecCard, Table, toks } from '../../shared/docs/specKit';
import s from './LinkGuidelines.module.css';

/* The Link page, written from the PDF: same sections, numbers, wording and order. */

const go = (e: { preventDefault: () => void }) => e.preventDefault();
const Back = ({ children = 'Back to Live board', ...rest }: Partial<React.ComponentProps<typeof Link>>) => (
  <Link href="#" kind="back" onClick={go} {...rest}>{children}</Link>
);
const BackButton = () => <Button variant="secondary" size="sm" label="Back to Live board" icon={<Icon name="arrow-left" size="sm" />} />;
const Inline = ({ forceState }: { forceState?: 'hover' }) => (
  <Link href="#" kind="inline" forceState={forceState} onClick={go}>exam rules</Link>
);
const lk = (...p: string[]) => toks(...p.map((x) => `link.${x}`));

export function LinkGuidelines() {
  return (
    <div className={base.page}>
      <Hero
        title="Link"
        lead="Text that takes people somewhere: another page, a section, a file or another site. Four forms: inline, standalone, back link and external."
        note="Added 8 Dec 2026. Matches the back link on the Breadcrumb page and the Link variant on the Button page."
      />

      <Section n="01" title="Anatomy" intro="The back link at 3×, in its hover state.">
        <div className={base.card}>
          <div className={c.figScroll}>
            <div className={`${c.fig} ${s.figHeight}`}>
              <div className={c.figReal}>
                <span>Back link at 3×, hover · real size:</span>
                <Back forceState="hover" />
              </div>
              <div className={`${c.big} ${s.big}`}><div><Back forceState="hover" /></div></div>
              <Rule x={180} y={168} w={70} h={1} />
              <Callout n={1} x={20} y={157}>Icon · arrow-left 16</Callout>
              <Rule x={560} y={76} w={1} h={44} />
              <Callout n={2} x={549} y={54}>Label · “Back to” + page name</Callout>
              <Rule x={670} y={190} w={90} h={1} />
              <Callout n={3} x={749} y={180}>Underline · hover only, 2px</Callout>
              <Rule x={300} y={76} w={1} h={44} />
              <Callout n={4} x={289} y={54}>Gap 6px</Callout>
              <Rule x={440} y={216} w={1} h={72} />
              <Callout n={5} x={429} y={288}>Hit area · 32px tall (6px padding)</Callout>
            </div>
          </div>
        </div>
        <div className={c.anaCols}>
          <Legend
            items={[
              ['Icon', <>Lucide <code>arrow-left</code>, 16px, stroke 2, <code>currentColor</code>. Only on back links; external links get <code>arrow-up-right</code> 14px after the label.</>],
              ['Label', 'Says where it goes: “Back to Live board”, “View all results”. Never “Click here” or “Back”.'],
              ['Underline', 'Standalone and back links underline on hover. Inline links (inside a sentence) are always underlined.'],
              ['Gap', '6px between icon and label (4px for a trailing icon).'],
              ['Hit area', '32px tall with 6px top and bottom padding, so it is easy to hit next to a page title.'],
            ]}
          />
          <SpecCard title="Component spec · Link" aside="Text that takes you somewhere">
            <Table
              head={['Property', 'Value']}
              rows={[
                ['Colour', <>{cv('link.fg')} #0059B8 · 6.7:1 on white, 6.2:1 on canvas</>],
                ['Pressed', <>{cv('link.fg-pressed')} #004DA1</>],
                ['Type · M', '14 / 20 · inline: inherits the sentence’s weight · standalone 600 · back 700'],
                ['Type · S', '12 / 18, same weights'],
                ['Type · L', '16 / 24, same weights · back-link icon 18 → 36px tall'],
                ['Underline', '1px, offset 3px · hover and pressed 2px'],
                ['Inline', 'Always underlined (link vs body text is only 1.6:1)'],
                ['Standalone', 'No underline at rest; underline on hover'],
                ['Back link', 'Arrow-left 16 · gap 6 · 6px padding → 32px tall · 8px above the page title'],
                ['External', 'Trailing arrow-up-right 14 · opens a new tab'],
                ['Focus', <>2px {cv('link.focus')} outline, 2px offset, {cv('link.focus-radius')}</>],
                ['Visited', 'No visited colour; links in the app are tasks people repeat'],
                ['Motion', 'None. Underline appears instantly.'],
              ]}
            />
          </SpecCard>
        </div>
      </Section>

      <Section n="02" title="Variants" intro="Four forms, one colour.">
        <div className={c.cards4}>
          <Card title="Inline" text="Inside a sentence. Always underlined, takes the sentence’s size and weight."><p className={s.sent}>Your attempt is saved. See the <Inline /> before you start.</p></Card>
          <Card title="Standalone" text="On its own line or at the end of a card or section. 600, underline on hover."><Link href="#" kind="standalone" chevron onClick={go}>View all results</Link></Card>
          <Card title="Back link" text="One level up, top-left above the page title. 700 with an arrow."><Back /></Card>
          <Card title="External" text="Leaves SkillWiz, opens a new tab. Never during a live test."><Link href="#" kind="external" onClick={go}>Proctoring guidelines</Link></Card>
        </div>
      </Section>

      <Section n="03" title="States" intro="Hover and pressed add the underline; focus adds the ring.">
        <div className={c.cards4}>
          <Card text={<><b className={base.strong}>Default</b>: {cv('link.fg')}, no underline.</>}><Back /></Card>
          <Card text={<><b className={base.strong}>Hover</b>: 2px underline, offset 3px.</>}><Back forceState="hover" /></Card>
          <Card text={<><b className={base.strong}>Pressed</b>: {cv('link.fg-pressed')} + underline.</>}><Back forceState="pressed" /></Card>
          <Card text={<><b className={base.strong}>Focus</b>: 2px focus ring, 2px offset. Keyboard only.</>}><Back forceState="focus" /></Card>
          <Card text={<><b className={base.strong}>Inline · default</b>: Always underlined, 1px.</>}><span>See the <Inline />.</span></Card>
          <Card text={<><b className={base.strong}>Inline · hover</b>: 2px underline.</>}><span>See the <Inline forceState="hover" />.</span></Card>
          <Card text={<><b className={base.strong}>Standalone · default</b>: No underline at rest.</>}><Link href="#" kind="standalone" chevron onClick={go}>View all results</Link></Card>
          <Card text={<><b className={base.strong}>Unavailable</b>: No disabled link. Show plain text that says why.</>}><span className={s.unavail}>Results open after review</span></Card>
        </div>
      </Section>

      <Section n="04" title="Sizes" intro="Three sizes; links follow the text around them.">
        <div className={c.cards3}>
          <Card left text={<><b className={base.strong}>S · 12 / 18</b>: Table rows, helper text, footers. Hit area stays 24px or more.</>}>
            <div className={s.stack}>
              <Back size="sm" />
              <p className={`${s.sent} ${s.sm}`}>Need help? <Link href="#" kind="inline" onClick={go}>Contact your proctor</Link>.</p>
              <Link href="#" kind="standalone" size="sm" onClick={go}>View log</Link>
            </div>
          </Card>
          <Card left text={<><b className={base.strong}>M · 14 / 20 · default</b>: Page headers, cards, forms, panels.</>}>
            <div className={s.stack}>
              <Back />
              <p className={s.sent}>See the <Inline /> before you start.</p>
              <Link href="#" kind="standalone" chevron onClick={go}>View all results</Link>
            </div>
          </Card>
          <Card left text={<><b className={base.strong}>L · 16 / 24</b>: Student pages with 16px body text: exam instructions, assessment details, empty states.</>}>
            <div className={s.stack}>
              <Back size="lg">Back to Assessments</Back>
              <p className={`${s.sent} ${s.lg}`}>Read the <Inline /> before you start.</p>
              <Link href="#" kind="standalone" size="lg" chevron onClick={go}>View all results</Link>
            </div>
          </Card>
        </div>
      </Section>

      <Section n="05" title="Link or button?" intro="Pick by what happens on click.">
        <div className={c.cards3}>
          <Card white title="Link" text={<>Goes somewhere: another page, a section, a file, an outside site. Uses <code>&lt;a href&gt;</code>.</>}><Link href="#" kind="standalone" chevron onClick={go}>View all results</Link></Card>
          <Card white title="Button" text="Does something here: saves, submits, opens a dialog, changes state. See Button."><Button variant="secondary" size="sm" label="Pause exam…" /></Card>
          <Card white title="Not this" text="A button that only navigates. Make it a Back link instead."><BackButton /></Card>
        </div>
      </Section>

      <Section n="06" title="Behaviour" intro="Where links go and how back links return.">
        <Table
          head={['Rule', 'Behaviour']}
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

      <Section n="07" title="Usage guidelines" intro="Four ways links go wrong.">
        <div className={c.usage}>
          <DoDont ok text="Name the destination."><Back /></DoDont>
          <DoDont ok={false} text="Use a bare “Back”; people can’t tell where it goes."><Back>Back</Back></DoDont>
          <DoDont ok text="Underline links inside sentences."><span>See the <Inline /> before you start.</span></DoDont>
          <DoDont ok={false} text="Rely on blue alone: it’s only 1.6:1 against body text."><span>See the <a className={s.bare} href="#" onClick={go}>exam rules</a> before you start.</span></DoDont>
          <DoDont ok text="Say what the link opens."><span><Link href="#" kind="inline" onClick={go}>Download the attempt log</Link> (CSV, 12 KB)</span></DoDont>
          <DoDont ok={false} text="Write “click here” or “read more”."><span>To get the attempt log, <Link href="#" kind="inline" onClick={go}>click here</Link>.</span></DoDont>
          <DoDont ok text="Use a link to navigate."><Back /></DoDont>
          <DoDont ok={false} text="Dress navigation up as a button."><BackButton /></DoDont>
        </div>
      </Section>

      <Section n="08" title="Accessibility" intro="Native links, real labels, underlines in text.">
        <Table
          head={['Topic', 'Rule']}
          rows={[
            ['Element', <>Native <code>&lt;a href&gt;</code>. Never a <code>&lt;span&gt;</code> or <code>&lt;div&gt;</code> with a click handler, and never <code>href=&quot;#&quot;</code> for an action.</>],
            ['Name', <>The visible label is the accessible name. Icons are <code>aria-hidden</code>.</>],
            ['External', <>Add “(opens in new tab)” as visually hidden text, and <code>rel=&quot;noopener&quot;</code>.</>],
            ['Colour', 'Link on white 6.7:1. Inline links must be underlined: blue vs body text is 1.6:1, under the 3:1 needed to tell them apart.'],
            ['Focus', <>2px {cv('link.focus')} ring with 2px offset, keyboard only; never removed.</>],
            ['Target', 'At least 24 × 24px (WCAG 2.5.8). Back link is 32px tall.'],
            ['Back link', <>Lives inside the page’s <code>&lt;main&gt;</code>, before the <code>&lt;h1&gt;</code>, so it is read first.</>],
          ]}
        />
      </Section>

      <Section n="09" title="Tokens" intro="Existing tokens only.">
        <Table
          head={['Element', 'Tokens']}
          rows={[
            ['Colour', lk('fg', 'fg-pressed', 'fg-unavailable')],
            ['Type', lk('font-size-sm', 'line-height-sm', 'font-size-md', 'line-height-md', 'font-size-lg', 'line-height-lg', 'weight-standalone', 'weight-back')],
            ['Spacing', lk('gap', 'gap-trailing', 'pad-y', 'title-gap')],
            ['Focus', lk('focus', 'focus-radius')],
          ]}
        />
      </Section>

    </div>
  );
}
