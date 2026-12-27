import type { CSSProperties, ReactNode } from 'react';
import { Icon } from '../../../components/Icon';
import { Code, Hero, New, Props, Rules, Section, Tokens } from '../../../patterns/Table/docs/docKit';
import k from '../../../patterns/Table/docs/TableDocs.module.css';
import { PostsEmpty, PostsError, PostSkeletons } from '../ListStates';
import { CommunityCardSpec } from './CommunityCardSpec';
import s from './CommunityCardGuidelines.module.css';
import { Composer, Post, audience, draft, longPost, notes, own, question } from './demo';

/* The Community card page, written from the PDF: same sections, numbers, wording and order. */

/* Not the shared Card: its text rules would restyle the paragraphs inside a real card. */
const Frame = ({ name, note, children }: { name: string; note: string; children: ReactNode }) => (
  <div className={s.frame}>
    <div className={`${s.frameStage} ${k.dots}`}>{children}</div>
    <h3>{name}</h3>
    <p>{note}</p>
  </div>
);
/** A real card at full width, drawn smaller for the grid. */
const Scaled = ({ width, scale, children }: { width: number; scale: number; children: ReactNode }) => (
  <div className={s.scaled} style={{ width, zoom: scale }}>{children}</div>
);

/* ---------- 01 Anatomy ---------- */
/** number, badge x/y, line end x, label. Positions are measured on the PDF figures. */
type Pin = [number, number, number, number, string];
const composerPins: Pin[] = [
  [2, 46, 124, 208, '40'],
  [4, 46, 181, 208, '36 · gap 8'],
  [5, 46, 235, 208, '40 · icon 16'],
  [1, 1231, 182, 1126, '16 · pad 20'],
  [7, 1231, 235, 1106, '40 · pill'],
];
const postPins: Pin[] = [
  [9, 46, 123, 208, '40'],
  [12, 46, 169, 208, '14/21'],
  [13, 46, 229, 208, '40 · icon 16'],
  [11, 1231, 123, 1106, '40'],
  [8, 1231, 247, 1126, '16 · pad 20'],
];
/** number, x, how far the line drops, label. */
type Drop = [number, number, number, string];
const at = (x: number, y: number, w?: number) => ({ left: x, top: y, width: w }) as CSSProperties;

function Figure({ height, top, note, pins, drops, children }: { height: number; top: number; note: string; pins: Pin[]; drops: Drop[]; children: ReactNode }) {
  return (
    <div className={s.scroll}>
      <div className={`${s.figure} ${k.dots}`} style={{ height }}>
        <div className={s.figCard} style={{ top }}>{children}</div>
        <div aria-hidden="true">
          {pins.map(([n, x, y, to, label]) => (
            <div key={n}>
              <i className={s.line} style={at(Math.min(x, to), y, Math.abs(to - x))} />
              <i className={s.dot} style={at(to, y)} />
              <span className={s.pin} style={at(x, y)}>{n}</span>
              <span className={s.pinLabel} style={at(x, y)} data-side={x > to ? 'right' : undefined}>{label}</span>
            </div>
          ))}
          {drops.map(([n, x, end, label]) => (
            <div key={n}>
              <i className={s.lineV} style={{ left: x, top: 29, height: end - 29 }} />
              <i className={s.dot} style={at(x, end)} />
              <span className={s.pin} style={at(x, 29)}>{n}</span>
              <span className={s.topLabel} style={at(x, 29)}>{label}</span>
            </div>
          ))}
        </div>
        <p className={s.figNote}>{note}</p>
      </div>
    </div>
  );
}

const Legend = ({ from, items }: { from: number; items: [string, string][] }) => (
  <ol className={s.legend} start={from}>
    {items.map(([t, d], i) => (
      <li key={t}><span className={k.pnumLight}>{from + i}</span><div><h3>{t}</h3><p>{d}</p></div></li>
    ))}
  </ol>
);

/* ---------- 07 Usage ---------- */
const Attach = ({ colours }: { colours?: boolean }) => (
  <div className={s.sample} data-colours={colours || undefined}>
    <span><Icon name="image" size="sm" />Photo</span>
    <span><Icon name="file" size="sm" />Document</span>
    <span><Icon name="link" size="sm" />Link</span>
  </div>
);
const Line = ({ children, icon }: { children: ReactNode; icon?: boolean }) => (
  <div className={s.sample}><span>{icon ? <Icon name="users" size="sm" /> : null}{children}</span></div>
);
const Usage = ({ ok, note, children }: { ok?: boolean; note: string; children: ReactNode }) => (
  <div>
    <div className={`${s.well} ${k.dots}`} data-ok={ok || undefined}>{children}</div>
    <p className={s.usageNote}><b data-ok={ok || undefined}>{ok ? 'Do.' : 'Don’t.'}</b> {note}</p>
  </div>
);

const n = (t: string) => <>{t} <New /></>;

export function CommunityCardGuidelines() {
  return (
    <div className={k.page}>
      <Hero title="Community card" lead="Lets students share what they learned and read what others on the same goal wrote. Two cards make it: a Composer to write a post, and a Post for each one in the list. On the dashboard they sit under the heading “Student community”: composer first, then posts, 16 apart." meta="From Paper · Skillwiz AI 2.0 Student, dashboard · 26 Dec 2026 · Proposed" />

      <Section n="01" title="Anatomy" lead="Both cards share one container: white, 16 radius, 20 padding, 1px border, no shadow.">
        <Figure height={303} top={83} note="Composer, at rest." pins={composerPins} drops={[[3, 620, 103, '44 · 14/20'], [6, 946, 225, '13/20 · icon 16']]}>
          <Composer />
        </Figure>
        <Legend from={1} items={[
          ['Container', 'The shared card.'],
          ['Avatar', 'The student, 40. Photo, or initials on their own art.'],
          ['Text', 'Text field at rest. Opens into a Textarea: 3 lines, grows to 8, then scrolls.'],
          ['Starters', 'Up to three chips. Tap one to begin the post with it.'],
          ['Attach', 'Photo, Document, Link. One attachment per post.'],
          ['Audience', 'Who will see it. Always shown, right next to Post.'],
          ['Post', 'The only filled button. Off until there’s text or an attachment.'],
        ]} />
        <Figure height={311} top={81} note="Post, text only." pins={postPins} drops={[[10, 320, 103, '15/20 · 12/15']]}>
          <Post />
        </Figure>
        <Legend from={8} items={[
          ['Container', 'Same card.'],
          ['Avatar', 'The author, 40. Same art as everywhere else in the app.'],
          ['Name, role, time', 'Role in a tag. Time in plain words.'],
          ['More', 'Opens a menu: actions for this post.'],
          ['Text', 'Up to 4 lines, then “Show more”.'],
          ['Like and Comment', 'Word at zero, count after that.'],
        ]} />
        <div className={s.pair}>
          <Rules
            head={['Part', 'Base component', 'Used as']}
            rows={[
              ['Avatar', 'A-P04 Avatar', '40, photo or initials'],
              ['Text, at rest', 'A-P22 Text field', 'Medium 44'],
              ['Text, open', 'A-P24 Textarea', '3 lines, grows to 8'],
              ['Starters', 'A-P12 Filter chips', 'Medium 36, off'],
              ['Post', 'A-P01 Button', 'Primary, medium 40'],
              ['Attach, Like, Comment', 'A-P01 Button', 'Ghost, medium 40, icon 16'],
              ['More · attach on a phone', 'A-P02 Icon button', 'Ghost, 40, icon 20'],
              ['More menu', 'A-T04 Popover', 'Menu items 36'],
            ]}
          />
          <Rules
            head={['Part', 'Base component', 'Used as']}
            rows={[
              ['Role', 'A-P26 Tag', 'Neutral, 24'],
              ['Show more', 'A-P16 Disclosure', 'Inline'],
              ['Document or link', 'A-P29 File drop zone', 'Its file row, with an icon tile'],
              ['Errors', 'A-T19 Alert banner', 'Error'],
              ['Loading · Empty', 'A-P17 Skeleton · A-P18 Empty state', 'One action'],
              ['Only here', 'None', 'Photo preview, audience line'],
            ]}
          />
        </div>
      </Section>

      <Section n="02" title="Composer states" lead="It grows with the text and never loses what was typed. Only “At rest” is drawn in Paper; the rest is proposed.">
        <div className={k.cards2}>
          <Frame name="At rest" note="A Text field. The question changes with the last thing the student finished.">
            <Scaled width={938} scale={0.66}><Composer /></Scaled>
          </Frame>
          <Frame name="Writing" note="It opens into the Textarea. Post turns on with the first character. The starters stay until one is used.">
            <Scaled width={938} scale={0.66}><Composer value={draft} forceState="focus" /></Scaled>
          </Frame>
          <Frame name="Starter used" note="The words go into the text, ready to edit. Post stays off until something is added.">
            <Scaled width={938} scale={0.66}><Composer value="What I got stuck on: " forceUsedStarter="What I got stuck on" forceState="focus" /></Scaled>
          </Frame>
          <Frame name="With an attachment" note="One row with a remove button. A link looks the same; a photo shows a small preview.">
            <Scaled width={938} scale={0.66}><Composer value={draft} attachment={notes} /></Scaled>
          </Frame>
          <Frame name="Posting" note="Text is locked. When it’s done the box empties and the post appears first in the list.">
            <Scaled width={938} scale={0.66}><Composer value={draft} isLoading /></Scaled>
          </Frame>
          <Frame name="Couldn’t post" note="The text and attachment stay. Post sends it again.">
            <Scaled width={938} scale={0.66}><Composer value={draft} errorMessage="Your text is still here. Check your connection, then post again." /></Scaled>
          </Frame>
        </div>
      </Section>

      <Section n="03" title="Post variants" lead="The same card with different content. All four are proposed; Paper only has a short text post.">
        <div className={k.cards2}>
          <div className={s.column}>
            <Frame name="Liked, with counts" note="Filled icon and purple when it’s your like. At zero, the word shows instead of 0.">
              <Scaled width={938} scale={0.66}><Post likeCount={12} commentCount={3} isLiked /></Scaled>
            </Frame>
            <Frame name="Photo" note="Full width, 12 radius, up to 300 high. Tap to see all of it.">
              <Scaled width={938} scale={0.66}><Post likeCount={6} commentCount={1} attachment={{ type: 'photo', name: 'caching-notes.jpg' }}>My notes from the caching chapter.</Post></Scaled>
            </Frame>
          </div>
          <div className={s.column}>
            <Frame name="Long text" note="Cut at 4 lines. “Show more” opens it in place.">
              <Scaled width={938} scale={0.66}><Post likeCount={28} commentCount={9}>{longPost}</Post></Scaled>
            </Frame>
            <Frame name="Document or link" note="One row. The whole row opens it.">
              <Scaled width={938} scale={0.66}><Post likeCount={6} commentCount={1} attachment={{ type: 'link', name: 'Designing for scale: a primer', url: 'https://example.com' }}>The best primer I’ve read so far.</Post></Scaled>
            </Frame>
            <Frame name="Your own post" note="The tag says “You”. Delete asks first, with a Confirmation dialog (54).">
              <Scaled width={938} scale={0.66}><Post {...own} forceMenuOpen /></Scaled>
            </Frame>
          </div>
        </div>
      </Section>

      <Section n="04" title="List states" lead="The composer stays usable in all three.">
        <div className={k.cards3}>
          <Frame name="Loading" note="Two skeleton posts, after 300ms.">
            <Scaled width={600} scale={0.66}><PostSkeletons count={1} /></Scaled>
          </Frame>
          <Frame name="Empty" note="Base Empty state. “Write a post” puts the cursor in the composer.">
            <Scaled width={600} scale={0.66}><PostsEmpty audience={audience} /></Scaled>
          </Frame>
          <Frame name="Couldn’t load" note="Only the list failed. “Try again” reloads the list.">
            <Scaled width={600} scale={0.66}><PostsError /></Scaled>
          </Frame>
        </div>
      </Section>

      <Section n="05" title="Widths" lead="It fills the column and reacts to its own width.">
        <div className={s.widths}>
          <Frame name="720 and up · dashboard" note="16 between cards.">
            <Scaled width={938} scale={0.48}><Composer /><Post likeCount={12} commentCount={3} /></Scaled>
          </Frame>
          <Frame name="Genie open · 768" note="Same layout, text wraps sooner.">
            <Scaled width={768} scale={0.6}><Composer /><Post likeCount={12} commentCount={3} /></Scaled>
          </Frame>
          <Frame name="Under 480 · phone" note="Starts as the Textarea, so the question isn’t cut. Starters scroll sideways, attach uses icon buttons, audience gets its own line.">
            <Scaled width={360} scale={0.7}><Composer /><Post likeCount={12} commentCount={3} /></Scaled>
          </Frame>
        </div>
      </Section>

      <Section n="06" title="Behaviour" lead="What each tap does. Proposed, to confirm with the team.">
        <Rules
          head={['Tap', 'What happens']}
          rows={[
            ['Text', 'The Text field opens into the Textarea, in place. If it’s left empty, it closes again.'],
            ['A starter', 'Puts its words in the text and the cursor after them. If there’s text already, it goes on a new line.'],
            ['Photo · Document', 'Opens the file picker. Type and size are checked first, as in the File drop zone (A-P29).'],
            ['Link', 'Asks for the address, then shows the page’s title and site.'],
            ['Post', 'Sends it to the audience shown. Pressing Enter adds a line; Ctrl or ⌘ + Enter posts.'],
            ['Like', 'Changes at once. If it fails, it goes back and a toast says so.'],
            ['Comment', 'Opens the comments for that post. That view isn’t designed yet.'],
            ['Share, on Day complete (09)', 'Opens the composer with a draft the student can edit first.'],
          ]}
        />
      </Section>

      <Section n="07" title="Usage guidelines" lead="Three pairs.">
        <div className={k.cards3}>
          <Usage ok note="One quiet colour for attach. Post is the only thing that stands out."><Attach /></Usage>
          <Usage ok note="Ask about something the student just did."><Line>{question}</Line></Usage>
          <Usage ok note="Say how many people and which goal."><Line icon>Visible to 40 students on Amazon SDE-1</Line></Usage>
          <Usage note="Green, orange and blue icons. Those colours mean done, attention and information."><Attach colours /></Usage>
          <Usage note="A general question. It’s harder to answer and drifts off topic."><Line>What’s on your mind?</Line></Usage>
          <Usage note="A word that leaves the student guessing who will read it."><Line icon>Public</Line></Usage>
        </div>
      </Section>

      <Section n="08" title="Accessibility" lead="Keyboard and screen reader.">
        <Rules
          head={['Topic', 'Rule']}
          rows={[
            ['Structure', <>The section has a heading. Posts are a list; each is an <Code>{'<article>'}</Code> named by its author.</>],
            ['Text', 'The question is a placeholder, so the field also needs a label: “Write a post”.'],
            ['Audience', <>Linked to Post with <Code>aria-describedby</Code>, so it’s read before sending.</>],
            ['Like', <>A toggle: <Code>aria-pressed</Code>, read as “Like, 12”.</>],
            ['More', 'Read as “More options for Manish’s post”.'],
            ['Time', <><Code>{'<time>'}</Code> with the full date, also shown on hover: 31 Aug 2026.</>],
            ['Targets', 'Buttons are 40 tall and chips 36, but both take taps in 44.'],
            ['Status', '“Posted” is announced. Errors use role="alert".'],
          ]}
        />
      </Section>

      <Section n="09" title="From Paper to Gateway" lead="The layout and order stay as you drew them. These are the values that change, and why.">
        <Rules
          head={['Part', 'In Paper', 'In this spec', 'Why']}
          rows={[
            ['Container', 'Radius 12, soft shadow', 'Radius 16, 1px slate 200 border', 'Our Card: 16 radius, border, no shadow at rest.'],
            ['Text box', 'Slate 100 pill, 48 high, 16 text', 'Text field: white, 1px border, 44 high, 14 text. Opens into the Textarea', 'Base components. The border also makes it look like a field, not a chip.'],
            ['Starters', 'Slate 100, 32 high, 600', 'Filter chips, off: white, 1px border, 36 high, 500', 'Base component. No longer the same look as the text box.'],
            ['Attach, Like, Comment', '600, only as big as the words. Green, amber and blue icons', 'Button, Ghost medium: 500, 40 high, slate 600 icons', 'Base component. Those icon colours mean success, warning and info.'],
            ['Audience', '14/21, slate 500, icon 20', 'Body small 13/20, slate 600, icon 16', 'Our size for supporting text.'],
            ['Post', 'Gradient, 36 high, 13 text, always on', 'Button, Primary medium: solid purple 500, 40 high, 14 text, off while empty', 'Base component. An empty post can’t be sent.'],
            ['Name', '14/17, 600', 'Heading 5: 15/20, 700', '14/17 at 600 isn’t in our type scale.'],
            ['Role tag', 'Slate 100, 11 text, radius 4', 'Tag: white, 1px border, 12 text, radius 6', 'Base component. 12 is our smallest text size.'],
            ['Date', 'Aug 31, 2026 (10 days ago), 13/20', '10 days ago. Caption 12/15, slate 500', 'Caption is our timestamp style. The full date shows on hover, and after 30 days.'],
            ['More', '20 icon, no button around it', 'Icon button, 40', 'A 20 icon alone is hard to tap.'],
          ]}
        />
        <div className={k.cards3}>
          {[
            ['Layer names', '“input-fake” and “Frame 1686557473” to “…486” are still in the Paper file. Rename them to match the part names in 01.'],
            ['Not in Paper yet', 'Everything in 02 after “At rest”, and all of 03 to 06. Drawn here as proposals.'],
            ['To confirm', 'One attachment per post, longest post, file sizes, who can edit or delete, reporting a post, tags for mentors or teachers, and the comments view.'],
          ].map(([t, d]) => <div key={t} className={s.note}><h3>{t}</h3><p>{d}</p></div>)}
        </div>
      </Section>

      <Section n="10" title="Tokens" lead="Component → semantic → primitive. The base components bring their own.">
        <Tokens
          groups={[{ rows: [
            ['Container', '--card-bg · --card-border', '--bg-surface · --border-subtle', '--slate-0 · --slate-200', '#FFFFFF #E2E8F0', 'slate-200'],
            ['Radius · padding', '--card-radius · --card-p', '—', '16 · 20', '16 · 20'],
            ['Name', '—', '--type-h5 · --text-primary', '15/20 · 700 · --slate-900', '#0F172A', 'slate-900'],
            ['Post text', '—', '--type-body-md · --text-primary', '14/21 · 400 · --slate-900', '#0F172A', 'slate-900'],
            ['Time', '—', '--type-caption · --text-muted', '12/15 · 400 · --slate-500', '#64748B', 'slate-500'],
            ['Audience', '—', '--type-body-sm · --text-secondary', '13/20 · 400 · --slate-600', '#475569', 'slate-600'],
            ['Attach, Like, Comment', n('--btn-ghost-fg'), '--text-secondary', '--slate-600', '#475569', 'slate-600'],
            ['Liked', n('--post-liked'), '--action-primary', '--purple-500', '#5E27F5', 'purple-500'],
          ] }]}
        />
      </Section>

      <Section n="11" title="Properties" lead="Atlassian has no community card, so every property is ours, in Atlassian’s naming style.">
        <Props
          first="PostComposer"
          rows={[
            ['*placeholder', 'string', 'required', 'The question. Changes with the last thing finished.'],
            ['*starters', 'string[]', '[]', 'Up to three.'],
            ['*audience', '{ count, name }', 'required', 'Who will see it.'],
            ['*value · onChange', 'string · (value) => void', '—', 'The text.'],
            ['*attachment', '{ type, name, size, url }', '—', 'One photo, document or link.'],
            ['*isLoading', 'boolean', 'false', 'While it’s being sent.'],
            ['*errorMessage', 'string', '—', 'Shows the error and “Try again”.'],
            ['*onSubmit', '(post) => void', 'required', 'Post.'],
          ]}
        />
        <Props
          first="PostCard"
          rows={[
            ['*author', '{ name, avatarUrl, role }', 'required', 'Role becomes the tag.'],
            ['*createdAt', 'Date', 'required', 'Shown in plain words.'],
            ['*children', 'ReactNode', 'required', 'The text.'],
            ['*attachment', '{ type, name, size, url }', '—', 'Photo, document or link.'],
            ['*likeCount · commentCount · isLiked', 'number · number · boolean', '0 · 0 · false', 'Zero shows the word.'],
            ['*onLike · onComment', '() => void', '—', 'The two actions.'],
            ['*actions', '{ text, onClick, isDestructive }[]', '[]', 'The More menu. Empty hides the button.'],
          ]}
        />
        <p className={k.foot}>Story IDs when built: <Code>gateway-domain-community-card--guidelines</Code>, <Code>--playground</Code>. Inventory row A-D28.</p>
      </Section>

      <CommunityCardSpec />
    </div>
  );
}
