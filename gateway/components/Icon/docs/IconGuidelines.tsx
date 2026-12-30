import type { ReactNode } from 'react';
import { pathsWhere, val } from '../../../foundations/foundations';
import { Button } from '../../Button';
import { icons as btnIcons } from '../../Button/docs/icons';
import { Icon } from '../Icon';
import { iconNames, type IconName } from '../icons';
import { downloadIcon, downloadSprite, downloadZip } from './download';
import { KeylineGrid } from './KeylineGrid';
import s from './IconGuidelines.module.css';
import { IconSpec } from './IconSpec';

/* The Icon set page, in the Gateway page pattern: numbered sections with a lead line, tables, cards and do/don't pairs. The icons, drawing rules and sizes are the same as Campus's. */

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

function Table({ head, rows }: { head: ReactNode[]; rows: ReactNode[][] }) {
  return (
    <div className={s.tableWrap}>
      <table className={s.table}>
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

function Legend({ items }: { items: [string, ReactNode][] }) {
  return (
    <ol className={s.legend}>
      {items.map(([t, d], i) => (
        <li key={t}>
          <span className={s.dnum}>{i + 1}</span>
          <div>
            <h3>{t}</h3>
            <p>{d}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

const toks = (...paths: string[]) => (
  <div className={s.toks}>
    {paths.map((p) => {
      const path = `icon.${p}` as Parameters<typeof val>[0];
      return (
        <div key={p}>
          <code>--gw-icon-{p}</code>
          <span className={s.mapped}>= {val(path)}</span>
        </div>
      );
    })}
  </div>
);

const meaning: Record<IconName, string> = {
  atom: 'Science subject on a cover',
  zap: 'Exam subject on a cover',
  'message-circle': 'Communication subject on a cover',
  'chart-column': 'Data subject on a cover',
  building: 'Company exam on a cover',
  house: 'Home, the first level of a breadcrumb',
  'align-start-horizontal': 'Align items to the top',
  book: 'A single course or title',
  'book-open': 'Learning, courses, reading material',
  'layout-dashboard': 'Dashboard, overview',
  link: 'A link, copy or share a link',
  user: 'A person with no name or photo',
  'circle-alert': 'An error or warning message',
  search: 'Search a list',
  x: 'Clear a value or close',
  download: 'Export or download a file',
  'chevrons-up-down': 'A column that can be sorted',
  eye: 'Show a hidden value, like a password',
  'eye-off': 'Hide a shown value',
  mail: 'An email address or message',
  lock: 'A password or locked item',
  send: 'Send a message',
  'chevron-right': 'Separator in a path, or go forward',
  'arrow-left': 'Go back',
  ellipsis: 'More, or hidden levels',
  calendar: 'Open a calendar to pick a date',
  clock: 'Open a list of times to pick one',
  'chevron-left': 'Previous month, or go back one step',
  check: 'The chosen option in a list',
  shield: 'A proctored exam',
  code: 'A coding subject',
  bell: 'Notifications',
  'rotate-ccw': 'Attempts used',
  terminal: 'Practice',
  'trash-2': 'Delete',
  award: 'Assessment',
  bold: 'Bold text',
  briefcase: 'Jobs, or placements',
  'chevron-down': 'Expand',
  'list-collapse': 'Collapse the sidebar',
  users: 'Community',
  'thumbs-up': 'Like a post',
  'sliders-horizontal': 'Filter',
  flag: 'Flag for review',
  'graduation-cap': 'Graduate, or course',
  info: 'More information',
  italic: 'Italic text',
  list: 'A list',
  'map-pin': 'A location',
  'log-out': 'Log out',
  map: 'A map',
  'user-check': 'Mentor',
  video: 'Mock interview',
  'settings-2': 'Preferences',
  'circle-help': 'Help',
  sigma: 'Summation',
  'lock-open': 'Unlocked',
  'arrow-up-right': 'Open, or go to',
  'layout-grid': 'Dashboard',
  image: 'An image',
  'grid-2x2': 'Grid view',
  'refresh-cw': 'Replace, or refresh',
  upload: 'Add a file from this device',
  trophy: 'Top performers, a reward',
  'maximize-2': 'Open the editor over the page',
  'minimize-2': 'Leave full screen',
  table: 'A table: insert or edit rows and columns',
  ban: 'Not allowed, a wrong file type',
  settings: 'Settings',
  'circle-check': 'Done',
  'square-pen': 'Edit in a form',
  pencil: 'Edit',
  file: 'A file',
  'file-spreadsheet': 'A spreadsheet file',
  monitor: 'Live board',
  layers: 'A stack of items',
  copy: 'Copy',
  grip: 'Drag to move',
  'cloud-check': 'Saved',
  wifi: 'Connection',
  'chevron-up': 'Collapse',
  minimize: 'Exit full screen',
  maximize: 'Full screen',
  minus: 'Minimise',
  plus: 'Add, or increase',
  play: 'Run',
  'undo-2': 'Undo',
  'triangle-alert': 'Warning',
  'panel-right': 'Side panel',
  'circle-a': 'Accessibility',
  'message-square': 'Chat',
  'ellipsis-vertical': 'More actions',
  mic: 'Microphone',
  timer: 'Timer',
  history: 'History',
  'corner-down-left': 'Enter key',
  'arrow-up': 'Send a message',
  'arrow-right': 'Go to the next step',
  sparkle: 'Genie, or what Genie can see',
  square: 'Stop, with the shape filled',
  'list-checks': 'The number of questions',
};

export function IconGuidelines() {
  const tokenCount = pathsWhere('icon.', 'component').length;
  return (
    <div className={s.page}>
      <header className={s.hero}>
        <p className={s.eyebrow}>Design system v1.0 · 03 Icons</p>
        <h1 className={s.title}>Icon set</h1>
        <p className={s.lead}>
          <b>One set of line icons for the whole product.</b> They are Lucide shapes drawn on a 24 grid with a round 2 unit line, and they take their colour from the text around them. Gateway uses the same set, drawing rules and sizes as Campus.
        </p>
      </header>

      <Section n="01" title="Anatomy" lead="Every icon follows the same drawing rules, so any two icons look like they belong together.">
        <div className={s.splitCard}>
          <div className={s.gridStage}>
            <KeylineGrid icon="book-open" shapes={false} label="The 24 grid with two units of padding, and book-open drawn on it" />
          </div>
          <Legend
            items={[
              ['Grid', 'Twenty-four by twenty-four. The live area leaves two units of padding on every side.'],
              ['Line', 'A two unit stroke with round caps and round joins. Never filled.'],
              ['Colour', 'The icon takes the colour of its text (currentColor). Set the colour on the parent.'],
              ['Size', 'Small 16, medium 20, large 24. The line scales with the icon.'],
            ]}
          />
        </div>
      </Section>

      <Section n="02" title="Grid & keylines" lead="Draw every new icon on the same grid. The keyline shapes set how big each kind of shape should be, so a circle, a square and a tall rectangle all look the same size next to each other.">
        <div className={s.splitCard}>
          <div className={s.gridStage}>
            <KeylineGrid label="The 24 grid with the four keyline shapes: circle, square, portrait and landscape" />
          </div>
          <Legend
            items={[
              ['Padding', 'Two units on every side (the shaded border). Nothing is drawn there. It is kept clear so icons never touch the edge of their box.'],
              ['Live area', 'Twenty by twenty, from 2 to 22. All artwork sits inside it.'],
              ['Keyline shapes', 'Purple outlines. Fit the icon to the shape that matches it, and let it fill the shape.'],
            ]}
          />
        </div>
        <Table
          head={['Keyline', 'Size', 'Position', 'Use for']}
          rows={[
            ['Circle', '20 diameter', 'Centred', 'Round shapes: clock, user, globe.'],
            ['Square', '18 by 18', 'From 3 to 21', 'Square shapes: grid, layout, box. It is smaller than the circle so it does not look bigger.'],
            ['Portrait', '16 wide, 20 tall', 'From 4 to 20, 2 to 22', 'Tall shapes: file, phone, book.'],
            ['Landscape', '20 wide, 16 tall', 'From 2 to 22, 4 to 20', 'Wide shapes: card, image, mail.'],
          ]}
        />
      </Section>

      <Section n="03" title="Drawing rules" lead="Follow these to draw a new icon, or to check one you have been given. If an icon breaks a rule, redraw it.">
        <Table
          head={['Rule', 'Value']}
          rows={[
            ['Canvas', 'Twenty-four by twenty-four, with a viewBox of 0 0 24 24.'],
            ['Line', 'Two units. The same on every icon and every part of an icon.'],
            ['Caps and joins', 'Round caps and round joins. No square ends and no sharp points.'],
            ['Corners', 'Outer corners have a radius of at least 2 units. Inner corners have no less than 1 unit.'],
            ['Fill', 'None. Icons are outlines only. A small dot is drawn as a line of no length with a round cap.'],
            ['Gap between lines', 'At least 2 units, so lines never merge at 16 pixels.'],
            ['Angles', 'Straight lines at 0, 45 or 90 degrees where you can. Curves follow circles and quarter circles.'],
            ['Detail', 'Only what is needed to read the icon. Few strokes, no tiny parts.'],
            ['Alignment', 'Centre the icon by its look, not its bounding box. Nudge it if it looks off.'],
            ['Colour', 'Draw in any one colour. The file is saved with currentColor.'],
            ['Name', 'The Lucide name in kebab case, such as book-open. A new icon outside Lucide follows the same style.'],
          ]}
        />
      </Section>

      <Section n="04" title="Icon set" lead="All icons in the set today. Names are the Lucide names. Every file below is built from the same source as the code, so downloads always match what is in the repository.">
        <div className={s.downloads}>
          <Button variant="primary" label="Download all" icon={btnIcons.download} onClick={downloadZip} />
          <Button variant="secondary" label="Download sprite" icon={btnIcons.download} onClick={downloadSprite} />
        </div>
        <div className={s.gallery}>
          {iconNames.map((n) => (
            <div key={n} className={s.tile}>
              <Icon name={n} size="lg" />
              <code>{n}</code>
              <Button variant="link" label="Download" icon={btnIcons.download} onClick={() => downloadIcon(n)} />
            </div>
          ))}
        </div>
        <Table
          head={['Icon', 'Name', 'Use for']}
          rows={iconNames.map((n) => [<Icon key={n} name={n} />, <code key={`${n}-c`}>{n}</code>, meaning[n]])}
        />
      </Section>

      <Section n="05" title="Sizes" lead="Three sizes. Match the icon to the text beside it.">
        <Table
          head={['Size', 'Pixels', 'Token', 'Use']}
          rows={[
            [<Icon key="a" name="link" size="sm" />, '16', <code key="a1">--gw-icon-size-sm</code>, 'Beside small text, in dense controls and chips.'],
            [<Icon key="b" name="link" size="md" />, '20', <code key="b1">--gw-icon-size-md</code>, 'Buttons, menus and the top bar. The default.'],
            [<Icon key="c" name="link" size="lg" />, '24', <code key="c1">--gw-icon-size-lg</code>, 'On its own, in empty states and tiles.'],
          ]}
        />
      </Section>

      <Section n="06" title="Colour" lead="An icon never has a colour of its own. It inherits the text colour, so it always matches its label and its state.">
        <div className={s.cardsStack}>
          <div className={s.demoCard}>
            <div className={s.colourStage}>
              <span className={s.row} style={{ color: 'var(--gw-color-text-primary)' }}><Icon name="layout-dashboard" /> Dashboard</span>
              <span className={s.row} style={{ color: 'var(--gw-color-text-secondary)' }}><Icon name="book-open" /> Courses</span>
              <span className={s.row} style={{ color: 'var(--gw-color-text-muted)' }}><Icon name="link" /> Links</span>
              <span className={s.row} style={{ color: 'var(--gw-color-text-brand)' }}><Icon name="link" /> Selected</span>
            </div>
            <h3>Inherits text colour</h3>
            <p>Set the colour on the parent. Here: primary, secondary, muted and brand text.</p>
          </div>
          <div className={s.demoCard}>
            <div className={s.colourStage}>
              <span className={s.row} style={{ color: 'var(--gw-color-text-disabled)' }}><Icon name="book-open" /> Courses</span>
            </div>
            <h3>Disabled</h3>
            <p>Disabled controls fade their text, and the icon fades with it.</p>
          </div>
        </div>
      </Section>

      <Section n="07" title="Usage guidelines" lead="Four do/don't pairs.">
        <div className={s.pairs}>
          <Pair good={<span className={s.row}><Icon name="layout-dashboard" /> Dashboard</span>} bad={<Icon name="align-start-horizontal" />} goodNote="Pair an icon with a text label so the meaning is clear." badNote="Use an icon alone when its meaning is not obvious." />
          <Pair good={<Icon name="link" label="Copy link" />} bad={<span style={{ color: 'var(--gw-color-status-error-fill)' }}><Icon name="book-open" size="lg" /></span>} goodNote="Give an icon on its own a name with label." badNote="Fill an icon or give it its own colour. It must follow the text." />
        </div>
      </Section>

      <Section n="08" title="Accessibility" lead="Keyboard, screen reader, touch.">
        <Table
          head={['Case', 'Rule']}
          rows={[
            ['Beside a text label', 'Hidden from screen readers (aria-hidden). The text already says it. This is the default.'],
            ['On its own', 'Pass label. It gets role img and that name. The control around it also needs an accessible name.'],
            ['Colour', 'Never the only signal. The icon sits next to text, or has a label.'],
            ['Contrast', 'An icon that carries meaning meets three to one against its background, the same as large text.'],
            ['Tap target', 'The icon is not the target. The button around it is at least thirty-six pixels.'],
          ]}
        />
      </Section>

      <Section n="09" title="Tokens" lead="Sizes come from semantic size tokens, which come from primitives. The line weight is one component token.">
        <Table
          head={['Part', 'Tokens']}
          rows={[
            ['Size', toks('size-sm', 'size-md', 'size-lg')],
            ['Line', toks('stroke-width')],
          ]}
        />
        <div className={s.cards3}>
          <div className={s.note}><h3>New primitive</h3><p><Code>--size-24</Code>, the large icon edge. Sixteen and twenty already existed.</p></div>
          <div className={s.note}><h3>New semantic tokens</h3><p><Code>--size-icon-set-sm</Code>, <Code>-md</Code>, <Code>-lg</Code> and <Code>-stroke</Code>. The existing <Code>--size-icon-md</Code> (16) and <Code>-lg</Code> (18) belong to the Button and keep their values.</p></div>
          <div className={s.note}><h3>Component group</h3><p><Code>--gw-icon-*</Code>, {tokenCount} tokens, the same names as Campus.</p></div>
        </div>
      </Section>

      <Section n="10" title="Spec for code">
        <pre className={s.pre}>{`import { Icon } from '@skillwiz/design-system/gateway';

<Icon name="book-open" />                        // beside text: hidden from screen readers
<Icon name="link" size="lg" label="Copy link" /> // on its own: has a name`}</pre>
        <Table
          head={['Prop', 'Type', 'Notes']}
          rows={[
            [<code key="a">name</code>, 'IconName', 'Required. Autocompletes from the set.'],
            [<code key="b">size</code>, 'sm | md | lg', 'Default md (20).'],
            [<code key="c">label</code>, 'string', 'Only when the icon stands alone.'],
          ]}
        />
        <h3 className={s.h3}>Adding an icon</h3>
        <ol className={s.steps}>
          <li><span className={s.dnum}>1</span><span>Take the icon from Lucide, 24 grid, two unit line.</span></li>
          <li><span className={s.dnum}>2</span><span>Paste its path into <code>icons.ts</code> under its Lucide name. Nothing else changes.</span></li>
          <li><span className={s.dnum}>3</span><span>Add one line to the “Use for” list on this page.</span></li>
        </ol>
      </Section>
      <Section n="11" title="Spec for code" lead="Machine-readable version of this page. Engineers and code assistants read this first: where the source is, copy-paste code, and every prop."><IconSpec /></Section>
    </div>
  );
}
