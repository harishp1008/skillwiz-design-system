import type { ReactNode } from 'react';
import { IconButton, LocationButton, SearchField, StreakButton } from '../TopNavigation';
import { TopNavigationLive } from '../demo';
import { Cards, Code, Legend, Note, Page, Section, Table } from './docsKit';
import figOpenSearch from './figures/open-search.png';
import figOpenStreak from './figures/open-streak.png';
import figOpenChat from './figures/open-chat.png';
import figOpenMessages from './figures/open-messages.png';
import figOpenNotifications from './figures/open-notifications.png';
import s from './TopNavigationDocs.module.css';

/* The Top navigation page, laid out like the PDF: eight numbered sections. The figures are the real components. */

const LOCATION = 'default_location';

function BarFigure({ open }: { open?: 'location' }) {
  return (
    <div className={`${s.frame} ${open ? s.locFig : ''}`}>
      <TopNavigationLive fixed locationLabel={LOCATION} open={open ?? null} />
      <div className={s.frameBody} />
    </div>
  );
}

const Cell = ({ name, children, field }: { name: string; children: ReactNode; field?: boolean }) => (
  <div className={s.cell}>
    <div className={`${s.cellBox} ${field ? s.fieldBox : ''}`}>{children}</div>
    <span className={s.cellName}>{name}</span>
  </div>
);

const streak = { count: 12, mood: 'alert' } as const;

function ItemStates() {
  return (
    <>
      <h3 className={s.group}>Icon button</h3>
      <div className={`${s.cells} ${s.cells8}`}>
        <Cell name="Default · 3"><IconButton item="notifications" icon="bell" label="Notifications" count={3} open={false} /></Cell>
        <Cell name="Hover"><IconButton item="notifications" icon="bell" label="Notifications" count={3} open={false} force="hover" /></Cell>
        <Cell name="Focus"><IconButton item="notifications" icon="bell" label="Notifications" count={3} open={false} force="focus" /></Cell>
        <Cell name="Pressed"><IconButton item="notifications" icon="bell" label="Notifications" count={3} open={false} force="pressed" /></Cell>
        <Cell name="Open"><IconButton item="notifications" icon="bell" label="Notifications" count={3} open /></Cell>
        <Cell name="Badge 9+"><IconButton item="chat" icon="message-square" label="Chat" count={12} open={false} /></Cell>
        <Cell name="Zero: no badge"><IconButton item="chat" icon="message-square" label="Chat" count={0} open={false} /></Cell>
        <Cell name="Messages · 3"><IconButton item="messages" icon="mail" label="Messages" count={3} open={false} /></Cell>
      </div>

      <h3 className={s.group}>Streak badge</h3>
      <div className={`${s.cells} ${s.cells6}`}>
        <Cell name="Default · 12"><StreakButton streak={streak} /></Cell>
        <Cell name="Hover"><StreakButton streak={streak} force="hover" /></Cell>
        <Cell name="Focus"><StreakButton streak={streak} force="focus" /></Cell>
        <Cell name="Open"><StreakButton streak={streak} open /></Cell>
        <Cell name="Not counted today, after 8 pm"><StreakButton streak={{ count: 12, mood: 'urgent', dot: true }} /></Cell>
        <Cell name="No streak yet"><StreakButton streak={{ count: null, start: true, mood: 'cold' }} /></Cell>
      </div>

      <h3 className={s.group}>Location selector</h3>
      <div className={`${s.cells} ${s.cells4}`}>
        <Cell name="Default"><LocationButton label={LOCATION} /></Cell>
        <Cell name="Hover"><LocationButton label={LOCATION} force="hover" /></Cell>
        <Cell name="Focus"><LocationButton label={LOCATION} force="focus" /></Cell>
        <Cell name="Open"><LocationButton label={LOCATION} open /></Cell>
      </div>

      <h3 className={s.group}>Search field</h3>
      <div className={`${s.cells} ${s.cells3}`}>
        <Cell name="Rest" field><SearchField /></Cell>
        <Cell name="Hover" field><SearchField force="hover" /></Cell>
        <Cell name="Focus, empty" field><SearchField focused /></Cell>
      </div>
    </>
  );
}

const sw = (hex: string) => <span className={s.valRow}><span className={s.swatch} style={{ background: hex }} />{hex}</span>;
const tok = (name: string) => <Code>{name}</Code>;
const tokenRows: ReactNode[][] = [
  [tok('--gw-topbar-h'), 'NEW', '74px'],
  [tok('--gw-topbar-padding'), <><Code>--gw-space-16</Code> / <Code>--gw-space-32</Code></>, '16px 32px'],
  [tok('--gw-topbar-bg'), tok('--gw-surface-default'), sw('#FFFFFF')],
  [tok('--gw-topbar-border'), tok('--gw-slate-200'), sw('#E2E8F0')],
  [tok('--gw-topbar-gap-left'), tok('--gw-space-48'), '48px'],
  [tok('--gw-topbar-gap-right'), tok('--gw-space-20'), '20px'],
  [tok('--gw-search-w'), 'NEW', '380px'],
  [tok('--gw-search-h'), 'NEW', '37px'],
  [tok('--gw-search-bg'), tok('--gw-slate-100'), sw('#F1F5F9')],
  [tok('--gw-search-border'), tok('--gw-slate-200'), sw('#E2E8F0')],
  [tok('--gw-search-border-hover'), tok('--gw-slate-300'), sw('#CBD5E1')],
  [tok('--gw-search-fg'), tok('--gw-slate-600'), sw('#475569')],
  [tok('--gw-iconbtn-size'), tok('--gw-size-40'), '40px'],
  [tok('--gw-iconbtn-border'), tok('--gw-slate-200'), sw('#E2E8F0')],
  [tok('--gw-iconbtn-fg'), tok('--gw-slate-600'), sw('#475569')],
  [tok('--gw-badge-size'), 'NEW', '16px'],
  [tok('--gw-badge-bg'), tok('--gw-violet-500'), sw('#5B47FF')],
  [tok('--gw-streak-border'), 'NEW', sw('#FFD11E')],
  [tok('--gw-streak-fg'), 'NEW', sw('#994400')],
  [tok('--gw-location-h'), 'NEW', '32px'],
  [tok('--gw-radius-pill'), tok('--gw-radius-full'), '100px'],
];

export function TopNavigationGuidelines() {
  return (
    <Page
      title="Top navigation"
      lead="The bar across the top of every student page. Logo and search on the left; location, streak, chat, messages and notifications on the right. Each item opens its own popover: base spec on board 29, one board each on 30 to 34."
      meta="Production CSS · 9 Dec 2026 · As built"
    >
      <Section n="01" title="Overview" lead="Full width, above the side navigation. 74px tall, white, a 1px slate-200 line underneath. Left and right groups are pushed apart with space-between. Stays fixed while the page scrolls.">
        <BarFigure />
        <Cards cols={3}>
          <Note title="Chat vs Messages">Chat (speech bubble) is two-way conversation with mentors and classmates. Messages (envelope) are one-way notices from the institute: placement office, admin, faculty. Two icons, two jobs.</Note>
          <Note title="Badges">Violet-500 count, top-right of the button. 1–9, then “9+”. Hidden at zero, never “0”.</Note>
          <Note title="Order is fixed">Logo · search | location · streak · chat · messages · notifications. Profile lives in the side navigation, so the bar holds no avatar.</Note>
        </Cards>
      </Section>

      <Section n="02" title="Anatomy" lead="Seven parts. Right group gap 20; the three icon buttons sit in their own group with gap 12.">
        <BarFigure />
        <Legend
          items={[
            { title: 'Container', body: 'Height 74, padding 16 32, white, 1px slate-200 bottom border. justify-content: space-between.' },
            { title: 'Logo', body: '72.6 × 32, links to Dashboard. 48px gap to search.' },
            { title: 'Search', body: '380 × 37 pill (radius 100), slate-100 fill with a subtle 1px slate-200 border (slate-300 on hover), padding 10 16, gap 8. Search icon 16 at 2px stroke, slate-600. Placeholder 14/17 regular, slate-600: “Search lessons, goals, questions…”' },
            { title: 'Location selector', body: 'Height 32 pill, white, 1px slate-200 border, padding 8 16, gap 8. Map-pin 14, label 13/16 medium slate-600, chevron 12. Opens the location list.' },
            { title: 'Streak badge', body: 'Height 42 pill (radius 40), white, 1px #FFD11E border, padding 8 16, gap 12. Flame mascot 19 × 24; count 14/17 semibold #994400.' },
            { title: 'Icon buttons', body: '40 × 40 circles (radius 20), white, 1px slate-200 border, 12px gap. Icons 18 at 2px stroke, slate-600: message-square (Chat), mail (Messages), bell (Notifications).' },
            { title: 'Badge', body: '16 × 16, radius 8, violet-500, white 9/11 bold. Sits on the button’s outline at the top-right, outside the icon: top −2, right −2 from the outer edge on Chat and Messages; 0, 0 on the bell. It never overlaps the glyph.' },
          ]}
        />
      </Section>

      <Section n="03" title="Item states" lead="Production defines only the default. These add hover, focus, pressed and open using Gateway rules: hover tints to slate-50 and darkens the border; focus adds the 2px violet ring with a white gap; open uses violet-50 with a violet-500 border so you can see which popover belongs to which button.">
        <ItemStates />
      </Section>

      <Section n="04" title="What each item opens" lead="Every item on the bar opens a popover. The popover itself — its shell, sizes, placement, states and each one’s content — is specced on board 29 · Popover, and each one has its own board, 30 to 34. This board only says which item opens which.">
        <Table
          head={['Bar item', 'Opens', 'Popover variant', 'Spec']}
          rows={[
            ['Search field', 'Recent searches, then results for Courses and Assessments', 'Listbox, left-aligned', 'Board 30'],
            ['Location', 'The student’s locations', 'Listbox, right-aligned, 280 wide', 'Below'],
            ['Streak badge', 'Streak card with calendar', 'Rich card', 'Board 34'],
            ['Chat', 'Recent conversations', 'Dialog', 'Board 31'],
            ['Messages', 'Notices from the institute', 'Dialog', 'Board 32'],
            ['Notifications', 'Results, tests, replies, deadlines', 'Dialog', 'Board 33'],
          ]}
        />
        <div className={s.thumbs}>
          {[['Search', figOpenSearch], ['Streak', figOpenStreak], ['Chat', figOpenChat], ['Messages', figOpenMessages], ['Notifications', figOpenNotifications]].map(([name, src]) => (
            <figure key={name} className={s.thumb}>
              <img src={src} alt="" />
              <figcaption>{name}</figcaption>
            </figure>
          ))}
        </div>
        <div>
          <h3 className={s.sub2}>Location</h3>
          <p className={s.sub}>A listbox of the student’s locations, current one ticked. Choosing one reloads the page for that location. It’s the only popover specced here because it belongs to this bar alone.</p>
        </div>
        <BarFigure open="location" />
        <Cards cols={2}>
          <Note title="Badge counts">The number on Chat, Messages and Notifications must equal the unread rows in its popover.</Note>
          <Note title="Open state">While a popover is open its button shows the Open state (violet-50 fill, violet-500 border) so it’s clear which item it belongs to.</Note>
        </Cards>
      </Section>

      <Section n="05" title="Behaviour and layout" lead="How the bar acts and changes with width. Popover behaviour (opening, closing, focus, motion) is on board 29.">
        <Table
          head={['Topic', 'Rule']}
          rows={[
            ['Position', 'Sticky at the top of the page, above the side navigation, z-index 40 (popovers are 50).'],
            ['One at a time', 'Opening any popover from the bar closes the one already open, including search.'],
            ['Badges', 'Update live. Opening a popover doesn’t clear the badge; reading items or “Mark all as read” does.'],
            ['Keyboard', 'Ctrl K (⌘K) focuses search from anywhere. Tab follows the bar left to right.'],
            ['1024–1279px', 'Search shrinks to 260px; the location selector shows only the pin and chevron.'],
            ['Under 1024px', 'Search becomes a 40px circle button that opens a full-width search overlay.'],
            ['Under 768px', 'Popovers open as bottom sheets (board 29 · §07).'],
          ]}
        />
      </Section>

      <Section n="06" title="Accessibility" lead="WCAG 2.2 AA. Popover roles and focus rules are on board 29.">
        <Table
          head={['Requirement', 'How']}
          rows={[
            ['Landmark', <><Code>&lt;header&gt;</Code> for the bar; search wrapped in <Code>role=&quot;search&quot;</Code>. The logo is a link named “SkillWiz home”.</>],
            ['Search', <><Code>role=&quot;combobox&quot;</Code> with <Code>aria-expanded</Code>, <Code>aria-controls</Code> and <Code>aria-activedescendant</Code>. Results are a listbox; a polite live region says “5 results”. The placeholder isn’t the label: add <Code>aria-label=&quot;Search&quot;</Code>.</>],
            ['Icon buttons', 'Each name includes the count: “Chat, 3 unread”. The badge is hidden from screen readers.'],
            ['Location', <><Code>aria-haspopup=&quot;listbox&quot;</Code>; ↑ ↓ move, Enter selects.</>],
            ['Keyboard', 'Ctrl K (⌘K) focuses search from anywhere. Tab follows the bar left to right.'],
            ['Contrast', 'Icons and labels slate-600 on white 7.6:1; placeholder on slate-100 6.9:1. Badge white on violet-500 5.5:1. Streak #994400 on white 6.6:1. The #FFD11E border is 1.5:1, which is fine because the mascot and count identify the control.'],
            ['Targets', 'Icon buttons 40px; streak 42px tall. The location pill is 32px tall: it passes 2.2 (24px min) but is the smallest target on the bar.'],
          ]}
        />
      </Section>

      <Section n="07" title="Against Gateway foundations" lead="Documented as built, not changed. These are the gaps between production and the foundations, for you to decide on.">
        <Table
          head={['Found', 'Production', 'Foundation', 'Suggest']}
          rows={[
            ['Control heights', 'Search 37 · location 32 · icon buttons 40 · streak 42', 'One control height per row', 'All 40, so everything shares one centre line'],
            ['Bar height', '74', '8pt grid', '72 (40 + 16 + 16)'],
            ['Streak count weight', '600', 'Only 400 / 500 / 700', '700'],
            ['Badge text', '9px', 'Smallest size is 11px', '11/16 in an 18px badge'],
            ['Location label', '“default_location”', 'Readable copy', 'Show the real name, e.g. “Main campus”; the raw key leaks when none is set'],
            ['Search placeholder', '“Search lessons, goals, questions...”', 'Copy matches what it does', 'Results only cover courses and assessments: “Search courses and assessments”'],
            ['Search shortcut', 'None', 'Keyboard access for primary actions', 'Support Ctrl K; show the hint only on focus'],
            ['Streak border', '#FFD11E, off-palette', 'Amber ramp', 'amber-300 #FCD34D if you want it tokenised'],
            ['Count colour', '#994400, off-palette', 'Amber ramp', 'amber-800 #92400E (7.1:1)'],
          ]}
        />
      </Section>

      <Section n="08" title="Tokens" lead="Bar tokens with their production values. Popover tokens are on board 29. NEW marks values that aren’t in Gateway yet.">
        <Table head={['Component token', 'Maps to', 'Value']} rows={tokenRows} />
      </Section>
    </Page>
  );
}
