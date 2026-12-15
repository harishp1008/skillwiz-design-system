import { Fragment, type ReactNode } from 'react';
import { Avatar, type AvatarSize } from '../Avatar';
import { AvatarGroup } from '../AvatarGroup';
import type { AvatarTone } from '../tones';
import type { AvatarGroupProps } from '../AvatarGroup';
import s from './AvatarGuidelines.module.css';
import { AvatarSpec } from './AvatarSpec';

/* The Avatar page, written from the PDF: same sections, numbers, wording and order. */

/** A neutral stand-in for a profile photo: the PDF says “the photo is a placeholder”. */
const placeholderSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B6C0CF"/><stop offset="1" stop-color="#9AA6B8"/></linearGradient></defs><rect width="100" height="100" fill="url(#g)"/><circle cx="50" cy="40" r="17" fill="#E4E8EF"/><ellipse cx="50" cy="96" rx="34" ry="26" fill="#E4E8EF"/></svg>`;
export const placeholderPhoto = `data:image/svg+xml;utf8,${encodeURIComponent(placeholderSvg)}`;

const Code = ({ children }: { children: ReactNode }) => <code className={s.code}>{children}</code>;
const New = () => <em className={s.new}>NEW</em>;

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
    <div className={`${s.tableWrap} ${s.tableCard} ${cls ?? ''}`}>
      <table className={s.table}>
        <thead><tr>{head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
        <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

const Note = ({ title, children, warn }: { title: string; children: ReactNode; warn?: boolean }) => (
  <div className={`${s.note} ${warn ? s.warn : ''}`}>
    <h3>{title}</h3>
    <p>{children}</p>
  </div>
);

const A = (p: React.ComponentProps<typeof Avatar>) => <Avatar decorative {...p} />;

/* ---------- 01 Anatomy ---------- */
function AnatomyFigure() {
  const left = (n: number, y: number, to: number, label: string) => (
    <>
      <i className={s.aLeader} style={{ left: 82, top: y, width: to - 82 }} />
      <i className={s.aDot} style={{ left: to - 3, top: y - 3 }} />
      <span className={s.aPin} style={{ left: 58, top: y - 12 }}>{n}</span>
      <span className={s.aLabel} style={{ left: 91, top: y - 20 }}>{label}</span>
    </>
  );
  const right = (n: number, y: number, to: number, label: string) => (
    <>
      <i className={s.aLeader} style={{ left: to, top: y, width: 1180 - to }} />
      <i className={s.aDot} style={{ left: to - 3, top: y - 3 }} />
      <span className={s.aPin} style={{ left: 1180, top: y - 12 }}>{n}</span>
      <span className={`${s.aLabel} ${s.aLabelR}`} style={{ right: 1312 - 1170, top: y - 20 }}>{label}</span>
    </>
  );
  return (
    <div className={`${s.anatomy} ${s.dots}`}>
      <div className={s.aAv} style={{ left: 332, top: 88 }}><Avatar name="Divya K" tone="violet" size="2xl" /></div>
      <div className={s.aAv} style={{ left: 751, top: 88 }}><Avatar name="Divya K" src={placeholderPhoto} size="2xl" online /></div>
      <span className={s.aCap} style={{ left: 332 }}>Initials on art</span>
      <span className={s.aCap} style={{ left: 751 }}>Photo · online</span>
      {left(2, 119, 353, 'av-violet.webp')}
      {left(3, 149, 353, '48 · 700 · violet 800')}
      {left(1, 185, 339, '120 · radius full')}
      {right(5, 109, 851, 'cover crop')}
      {right(6, 149, 872, '1px black 10%')}
      {right(4, 198, 860, '24 · ring 2')}
      <p className={s.aCaption}>Shown at 120px (2XL). Purple = parts. The photo is a placeholder.</p>
    </div>
  );
}

const parts: { title: string; body: ReactNode }[] = [
  { title: 'Circle', body: 'Always a circle, radius full. No square avatars in Gateway.' },
  { title: 'Background art', body: 'One of eight paper-cut backgrounds, picked from the user ID. At 32px and below, the art’s centre colour as a flat fill.' },
  { title: 'Initials', body: 'Up to two letters, bold, uppercase, about 38–40% of the size, in the tone’s 800 colour. Sits on the plain centre the art leaves free.' },
  { title: 'Status dot', body: 'Optional. Online only, and only where it changes what the student does (Chat). 30% of the size, 2px white ring, bottom-right.' },
  { title: 'Photo', body: 'Replaces art and initials once it loads; cover crop, face centred. While loading or if it fails, initials show, never an empty circle.' },
  { title: 'Inner outline', body: '1px black 10% inside the edge, photos only, so a light photo doesn’t melt into a white card.' },
];

/* ---------- 02 Background set ---------- */
const toneInfo: { tone: AvatarTone; bg: string; text: string; ratio: string }[] = [
  { tone: 'blue', bg: '#D5E8FD', text: '#1B4C9C', ratio: '6.56:1' },
  { tone: 'violet', bg: '#EBDEFD', text: '#5530A8', ratio: '6.91:1' },
  { tone: 'green', bg: '#E3F7EA', text: '#11654A', ratio: '6.29:1' },
  { tone: 'orange', bg: '#FDE5D3', text: '#94400F', ratio: '5.78:1' },
  { tone: 'yellow', bg: '#FEF3CF', text: '#744E00', ratio: '6.69:1' },
  { tone: 'pink', bg: '#FDDBEE', text: '#9C1F55', ratio: '6.04:1' },
  { tone: 'teal', bg: '#CFF5F8', text: '#0C5F70', ratio: '6.26:1' },
  { tone: 'indigo', bg: '#C8D1FD', text: '#28348F', ratio: '7.07:1' },
];
const sw = (hex: string) => <span className={s.swatch} style={{ background: hex }} />;

/* ---------- 04 Sizes ---------- */
const sizeRows: { label: string; size: AvatarSize; ini: string; dot: string; bg: string; use: string; dotOn: boolean }[] = [
  { label: 'XS · 24', size: 'xs', ini: '11px', dot: '8px', bg: 'Flat fill', use: 'Avatar groups, mentions', dotOn: false },
  { label: 'S · 32', size: 'sm', ini: '12px', dot: '10px', bg: 'Flat fill', use: 'List popover rows, leaderboard rows, chips', dotOn: true },
  { label: 'M · 40', size: 'md', ini: '14px', dot: '12px', bg: 'Art', use: 'Side nav user, top performers podium, cards', dotOn: true },
  { label: 'L · 56', size: 'lg', ini: '18px', dot: '14px', bg: 'Art', use: 'Profile header, Genie thread', dotOn: true },
  { label: 'XL · 80', size: 'xl', ini: '28px', dot: '18px', bg: 'Art', use: 'Profile card, empty states', dotOn: true },
  { label: '2XL · 120', size: '2xl', ini: '48px', dot: '24px', bg: 'Art', use: 'Profile page', dotOn: true },
];

/* ---------- 05 Initials ---------- */
const initialRows: [string, ReactNode, string][] = [
  ['Divya K', <A key="a" name="Divya K" tone="violet" size="sm" />, 'First letter of the first and last name'],
  ['Harish', <A key="a" name="Harish" tone="teal" size="sm" />, 'One name, one letter. Never “HA”'],
  ['Inderjeet Singh Bedi', <A key="a" name="Inderjeet Singh Bedi" tone="blue" size="sm" />, 'First and last name; middle names skipped'],
  ['dr. meera shah', <A key="a" name="dr. meera shah" tone="pink" size="sm" />, 'Titles dropped; always uppercase'],
  ['ரவி குமார் (Ravi Kumar)', <A key="a" name="ரவி குமார் (Ravi Kumar)" tone="green" size="sm" />, 'Non-Latin script: the first character of each name, as written'],
  ['No name · divya@lpu.in', <A key="a" name="divya@lpu.in" size="sm" />, 'User icon, not “D” from the email'],
];

/* ---------- 07 In context ---------- */
const Stage = ({ children, title, note }: { title: string; note: ReactNode; children: ReactNode }) => (
  <div className={s.ctx}>
    <div className={`${s.ctxStage} ${s.dots}`}>{children}</div>
    <h3 className={s.ctxTitle}>{title}</h3>
    <p className={s.foot}>{note}</p>
  </div>
);
const board: { rank: string; name: string; tone: AvatarTone; score: number; you?: boolean; letter: string }[] = [
  { rank: '1', name: 'kaushal', tone: 'blue', score: 12, letter: 'K' },
  { rank: '2', name: 'priya', tone: 'pink', score: 11, letter: 'P' },
  { rank: '3', name: 'arjun', tone: 'green', score: 10, letter: 'A' },
  { rank: '14', name: 'You', tone: 'violet', score: 4, you: true, letter: 'DK' },
];

const group32: AvatarGroupProps['people'] = [{ name: 'Aarav N', tone: 'blue' }, { name: 'Riya K', tone: 'green' }, { name: 'Meera S', tone: 'pink' }, { name: 'Ishaan S', tone: 'teal' }, ...Array.from({ length: 5 }, (_, i) => ({ name: `Student ${i}` }))];
const group24: AvatarGroupProps['people'] = [{ name: 'Aarav N', tone: 'blue' }, { name: 'Riya K', tone: 'green' }, { name: 'Meera S', tone: 'pink' }, ...Array.from({ length: 18 }, (_, i) => ({ name: `Student ${i}` }))];

/* ---------- 08 Usage ---------- */
const Usage = ({ ok, note, children }: { ok: boolean; note: ReactNode; children: ReactNode }) => (
  <div className={s.uCell}>
    <div className={s.uWell}>{children}</div>
    <div className={`${s.uRule} ${ok ? s.uDo : s.uDont}`} />
    <p className={`${s.foot} ${s.uNote}`}><b className={ok ? s.okText : s.noText}>{ok ? 'Do.' : 'Don’t.'}</b> {note}</p>
  </div>
);

/* ---------- 11 Tokens ---------- */
const val = (hex: string, text?: string) => <span className={s.valRow}>{sw(hex)}{text ?? hex}</span>;
type Tok = [string, ReactNode, ReactNode, ReactNode, ReactNode];
const toneTokens: Tok[] = toneInfo.map((t) => [
  t.tone,
  <>--avatar-tone-{t.tone}-bg · -text</>,
  <>--color-avatar-{t.tone}-* <New /></>,
  <>--color-paper-{t.tone}-50 · -800 <New /></>,
  val(t.bg, `${t.bg} · ${t.text}`),
]);
const tokenGroups: { group: string; rows: Tok[] }[] = [
  { group: 'Tones (one pair per tone)', rows: toneTokens },
  { group: 'Shape & size', rows: [
    ['Sizes', <>--avatar-size-xs … -2xl</>, <>--size-avatar-xs … -2xl <New /></>, <>--size-24 · 32 · 40 · <>56 · 120</> <New /></>, '24 → 120px'],
    ['Shape', '--avatar-radius', '--radius-rounded', '--radius-pill', '999px'],
    ['Initials', '--avatar-font-size-* · --avatar-font-weight', <>--type-avatar-* <New /></>, '--font-size-11 … -48 · --font-weight-bold', '700 · 38–40% of size'],
    ['Art', 'Per-tone image in the component', '—', 'assets/avatars/av-{tone}.webp', '256px WebP · ≥ 40px only'],
  ] },
  { group: 'Photo, status & group', rows: [
    ['Photo outline', '--avatar-photo-outline · --avatar-outline-width', <>--border-image <New /></>, <>--black-10 <New /></>, 'black 10% · inset 0 0 0 1px'],
    ['Online dot', '--avatar-status-online · --avatar-dot-*', '--status-success-fill-step', '--green-600', val('#059669', '#059669 · 30% of size')],
    ['Ring (dot, group)', '--avatar-ring · --avatar-ring-width', '--bg-surface', '--slate-0', '0 0 0 2px #FFFFFF'],
    ['Group overlap', '--avatar-group-overlap', '--space-icon-label', '--space-2', '−8px · max 4, then +N'],
    ['+N and no-name fill', '--avatar-neutral-bg · -fg', '--bg-subtle · --text-secondary', '--slate-100 · --slate-600', val('#F1F5F9', '#F1F5F9 · #475569')],
    ['Focus (as a button)', '--avatar-focus-color · -width · -offset', '--focus-ring-soft · --size-focus-ring-width · -offset', '--violet-200 · --size-2', '2px · offset 2px'],
  ] },
];

export function AvatarGuidelines() {
  return (
    <div className={s.page}>
      <header className={s.hero}>
        <p className={s.eyebrow}>Design system v1.1 · 02 Components · Gateway</p>
        <h1 className={s.title}>Avatar</h1>
        <div className={s.heroRow}>
          <p className={s.lead}>A circle that stands for a person: their photo when they’ve uploaded one, otherwise their initials on one of eight papercut backgrounds. The same person gets the same colour on every screen. Shared with Campus, so a student looks the same to their proctor and to themselves.</p>
          <p className={s.meta}>Backgrounds from the Campus Avatar board · 14 Dec 2026 · Proposed</p>
        </div>
      </header>

      <Section n="01" title="Anatomy" lead="Initials on art (left) and a photo (right). One component; the content changes, the circle doesn’t.">
        <AnatomyFigure />
        <ol className={s.legend3}>
          {parts.map((p, i) => (
            <li key={p.title}><span className={s.pnumLight}>{i + 1}</span><div><h3>{p.title}</h3><p>{p.body}</p></div></li>
          ))}
        </ol>
      </Section>

      <Section n="02" title="Background set" lead="Eight tones. Art at 40px and up, the art’s centre colour as a flat fill below that. Every pair clears 5.7:1.">
        <div className={s.cards4}>
          {toneInfo.map((t) => (
            <div key={t.tone} className={s.toneCard}>
              <div className={s.toneAv}><A name="Divya K" tone={t.tone} size="xl" /><A name="Divya K" tone={t.tone} size="md" /><A name="Divya K" tone={t.tone} size="sm" /></div>
              <h3>{t.tone}</h3>
              <ul>
                <li>{sw(t.bg)}{t.bg} bg · paper-{t.tone}-50</li>
                <li>{sw(t.text)}{t.text} text · paper-{t.tone}-800</li>
                <li>Initials {t.ratio} · <Code>av-{t.tone}.webp</Code></li>
              </ul>
            </div>
          ))}
        </div>
        <div className={s.cards2}>
          <Note title="How a tone is picked">Sum the character codes of the user ID, take mod 8, index into blue, violet, green, orange, yellow, pink, teal, indigo. The same function as Campus, so Divya is the same colour on the proctor’s wall and on her own side nav. Never by name (two Aaravs would match) or at random (the colour would change on reload).</Note>
          <Note title="Why flat at 32px and below">At 24 and 32px the art’s corner shapes turn into a smudge behind the letters. The flat fill is the art’s own centre colour, so the person keeps the same colour at every size. Same files as Campus: 256px WebP, about 7 KB each.</Note>
        </div>
      </Section>

      <Section n="03" title="Types" lead="Photo first, initials when there’s no photo, an icon only when there’s no name.">
        <div className={s.cards4}>
          <div className={s.typeCard}><A name="Divya K" tone="violet" size="lg" /><h3>Initials on art</h3><p>The default when there’s no photo. Also shown while a photo loads, and if it fails.</p></div>
          <div className={s.typeCard}><A name="Divya K" tone="violet" size="sm" /><h3>Initials, flat</h3><p>The same tone at 32px and below. No art.</p></div>
          <div className={s.typeCard}><A name="Divya K" src={placeholderPhoto} size="lg" /><h3>Photo</h3><p>When the student or mentor has uploaded one: side nav, profile, Chat. Cover crop, 1px inner outline.</p></div>
          <div className={s.typeCard}><A size="lg" /><h3>No name</h3><p>User icon on slate 100 for invited users with no name yet and deleted accounts. Never a letter from the email.</p></div>
        </div>
      </Section>

      <Section n="04" title="Sizes" lead="Six sizes, same as Campus. M 40 is the default. Initials scale with the circle; the art switches to a flat fill at 32 and below.">
        <Table
          head={['Size', 'Preview', 'Initials', 'Dot', 'Background', 'Gateway use']}
          cls={s.sizeTable}
          rows={sizeRows.map((r) => [
            <b key="s">{r.label}</b>,
            <div key="p" className={s.previewRow}><A name="Divya K" tone="violet" size={r.size} /><A name="Divya K" src={placeholderPhoto} size={r.size} online={r.dotOn} /></div>,
            r.ini, r.dot, r.bg, r.use,
          ])}
        />
      </Section>

      <Section n="05" title="Initials" lead="How two letters are taken from a name.">
        <Table head={['Name', 'Shown', 'Rule']} rows={initialRows.map(([n, a, r]) => [n, a, r])} cls={s.initialsTable} />
      </Section>

      <Section n="06" title="Status & groups" lead="Presence only where the student can act on it, and stacks of several people.">
        <div className={s.cards3}>
          <div className={s.typeCard}>
            <div className={s.row}><A name="Anita S" tone="orange" size="md" online /><A name="Rahul M" src={placeholderPhoto} size="md" online /></div>
            <h3>Online</h3>
            <p>Green 600 dot, 30% of the size, 2px white ring. Students only see it in Chat, on mentors and classmates who can reply now. No idle or offline dots in Gateway; those stay on proctor screens (Campus · Avatar presence).</p>
          </div>
          <div className={s.typeCard}>
            <AvatarGroup size="sm" people={group32} />
            <h3>Group · 32</h3>
            <p>Up to four, overlapping by 8px with a 2px white ring, then a grey “+N”. Left-most on top. One name for the group: “Aarav, Riya, Meera and 6 more”.</p>
          </div>
          <div className={s.typeCard}>
            <AvatarGroup size="xs" people={group24} max={3} />
            <h3>Group · 24</h3>
            <p>Dense rows, such as “21 classmates submitted” on a live assessment (17c, proposal). Flat fills only.</p>
          </div>
        </div>
      </Section>

      <Section n="07" title="In context" lead="Where avatars sit on Gateway screens, and what changes on the screens that differ today.">
        <div className={s.cards3}>
          <Stage title="Side nav user · 40" note="Board 22. Art background in the student’s own tone, photo once uploaded.">
            <div className={s.card}><div className={s.navUser}><A name="Divya K" tone="violet" size="md" /><div><b>Divya K</b><span>B.Tech CSE · 2027</span></div></div></div>
          </Stage>
          <Stage title="Top performers · 32" note="Board 26. Tones spread across the list, so neighbours rarely match. Your row is highlighted; your avatar keeps your own colour.">
            <div className={`${s.card} ${s.board}`}>
              {board.map((r) => (
                <div key={r.rank} className={`${s.boardRow} ${r.you ? s.boardYou : ''}`}>
                  <span className={s.rank}>{r.rank}</span>
                  <A name={r.you ? 'Divya K' : r.letter} tone={r.tone} size="sm" />
                  <span className={s.boardName}>{r.name}</span>
                  <b>{r.score}</b>
                </div>
              ))}
            </div>
          </Stage>
          <Stage title="Chat popover · 32" note="Board 31. Flat fills at 32. The online dot only on people who can reply now.">
            <div className={`${s.card} ${s.chat}`}>
              <div className={s.chatRow}><A name="Anita S" tone="orange" size="sm" online /><div><b>Anita S · Mentor</b><span>Share your resume draft before Friday.</span></div></div>
              <div className={s.chatRow}><A name="Rahul M" src={placeholderPhoto} size="sm" /><div><b>Rahul M</b><span>Did you finish the mock test?</span></div></div>
              <div className={s.chatRow}><A name="Nisha K" tone="teal" size="sm" /><div><b>Nisha K</b><span>Sent the notes for unit 3.</span></div></div>
            </div>
          </Stage>
        </div>
        <h3 className={s.group}>Screens to align</h3>
        <Table
          head={['Screen', 'Today', 'Change']}
          rows={[
            ['Side nav (board 22)', <span key="a" className={s.valRow}>40px, {sw('#DEDAFF')}#DEDAFF violet 100 for everyone</span>, 'Student’s own tone with art; photo when uploaded'],
            ['Top performers (boards 20, 21, 26)', <span key="a" className={s.valRow}>32 / 36 / 40 / 44px, all {sw('#ECE7FF')}#ECE7FF</span>, 'Sizes 32 (list) and 40 (podium); a tone per student'],
            ['Your row on Top performers', <span key="a" className={s.valRow}>36px, filled {sw('#5B47FF')}#5B47FF with white initials</span>, 'Your tone like everyone else; the row takes the violet 50 highlight and “You”'],
            ['Chat and Messages (board 31)', <span key="a" className={s.valRow}>36px, mostly {sw('#ECE7FF')}#ECE7FF for everyone</span>, 'S 32 in the person’s tone; online dot in Chat only. Notification icons (orange, green, slate tiles) stay icons, not avatars'],
          ]}
        />
      </Section>

      <Section n="08" title="Usage guidelines" lead="Five do/don’t pairs from the Gateway screens.">
        <div className={s.usageGrid}>
          <Usage ok note="One person, one tone, at every size."><A name="Divya K" tone="violet" size="md" /><A name="Divya K" tone="violet" size="sm" /></Usage>
          <Usage ok={false} note="A tone that changes between screens or on reload."><A name="Divya K" tone="violet" size="md" /><A name="Divya K" tone="orange" size="sm" /></Usage>
          <Usage ok note="Flat fills at 24 and 32."><A name="Aarav N" tone="blue" size="xs" /><A name="Riya K" tone="green" size="xs" /><A name="Meera S" tone="pink" size="xs" /></Usage>
          <Usage ok={false} note="Art at 24: the corners smudge behind the letters."><A name="Aarav N" tone="blue" size="xs" demo={{ art: true }} /><A name="Riya K" tone="green" size="xs" demo={{ art: true }} /><A name="Meera S" tone="pink" size="xs" demo={{ art: true }} /></Usage>
          <Usage ok note="Two letters at most."><A name="Divya K" tone="violet" size="md" /><A name="Inderjeet Bedi" tone="blue" size="md" /></Usage>
          <Usage ok={false} note="Three letters, or a letter from the email."><A name="Divya K" tone="violet" size="md" demo={{ initials: 'DKR' }} /><A name="Divya K" tone="blue" size="md" demo={{ initials: 'D' }} /></Usage>
          <Usage ok note="Highlight your row; keep your avatar’s tone."><div className={s.hiRow}><A name="Divya K" tone="violet" size="sm" /><b>You</b></div></Usage>
          <Usage ok={false} note="Repaint your avatar purple; you’d look different everywhere else."><div className={s.hiRow} data-plain=""><span className={s.fakePurple}>DK</span><b>You</b></div></Usage>
          <Usage ok note="An online dot where the student can message now."><A name="Anita S" tone="orange" size="md" online /><A name="Nisha K" tone="teal" size="md" online /></Usage>
          <Usage ok={false} note="Dots on a leaderboard: presence means nothing there."><A name="Priya R" tone="pink" size="md" online /><A name="Arjun R" tone="green" size="md" online /></Usage>
        </div>
      </Section>

      <Section n="09" title="Accessibility" lead="Screen reader, keyboard, contrast.">
        <Table
          head={['Topic', 'Rule']}
          rows={[
            [<b key="t">Name</b>, <>Alone (side nav collapsed, a group): <Code>role=&quot;img&quot;</Code> with <Code>aria-label=&quot;Divya K&quot;</Code>. Next to a visible name: <Code>aria-hidden=&quot;true&quot;</Code>, so the name isn’t read twice.</>],
            [<b key="t">Status</b>, 'In the name, not the colour: “Anita S, online”. The dot is never the only cue; Chat rows also say “Online” in the tooltip.'],
            [<b key="t">Group</b>, <>One name for the stack: <Code>aria-label=&quot;Aarav, Riya, Meera and 6 more&quot;</Code>. The “+N” circle is part of it, not a separate stop.</>],
            [<b key="t">As a button</b>, <>When it opens a menu or profile: a <Code>&lt;button&gt;</Code> with the name, 2px violet 200 focus ring offset 2px, hit area ≥ 24 (WCAG 2.5.8), 44 on touch.</>],
            [<b key="t">Contrast</b>, 'Initials 800 on 50: 5.78:1 (orange) to 7.07:1 (indigo). The art keeps its centre plain, so letters never sit on the 200/400 shapes.'],
            [<b key="t">Photo</b>, <>Decorative when the name is beside it (<Code>alt=&quot;&quot;</Code>). If it fails to load, initials show; no broken-image icon.</>],
            [<b key="t">Motion</b>, 'None. A photo replaces the initials without a fade, so nothing pulses on load.'],
          ]}
        />
      </Section>

      <Section n="10" title="Against Gateway foundations" lead="What today’s boards do, and what this spec settles on.">
        <div className={s.cards3}>
          <Note warn title="Reverses a Gateway rule">The style guide (§3.6) says initials use <Code>bg/brand-wash</Code> and never hash a name. This spec hashes the user ID, not the name, into eight fixed tones with checked contrast, which meets that rule’s concern. Update §3.6 once approved.</Note>
          <Note warn title="Two violets today">Side nav uses #DEDAFF; Top performers uses #ECE7FF. Both go away: each person gets their tone.</Note>
          <Note warn title="Four sizes in one card">Top performers draws avatars at 32, 36, 40 and 44 on one board. Use 32 for list rows and 40 for the podium.</Note>
          <Note warn title="Paper ramps aren’t Gateway tokens"><Code>--color-paper-*-50 / -800</Code> come from Campus. Add them as shared primitives, not Gateway copies, so the two products can’t drift.</Note>
          <Note warn title="Online dot is new">Gateway has no presence yet. Online in Chat needs the backend to know who is active; idle and offline stay Campus-only.</Note>
          <Note warn title="Your row on the leaderboard">The inventory notes the “You” row showed the wrong name and initials on board 26. Fix with this change.</Note>
        </div>
      </Section>

      <Section n="11" title="Tokens" lead="Component → semantic → primitive. NEW: added for Gateway. Tone tokens and art files are the same names as Campus, shared, not copied.">
        <div className={`${s.tableWrap} ${s.tableCard}`}>
          <table className={s.table}>
            <thead><tr>{['Property', 'Component token', 'Semantic token', 'Primitive', 'Value'].map((h) => <th key={h}>{h}</th>)}</tr></thead>
            <tbody>
              {tokenGroups.map((g) => (
                <Fragment key={g.group}>
                  <tr className={s.groupRow}><td colSpan={5}>{g.group}</td></tr>
                  {g.rows.map((r, i) => (
                    <tr key={`${g.group}-${i}`}>
                      <td>{r[0]}</td>
                      <td><span className={s.mono}>{r[1]}</span></td>
                      <td><span className={s.mono}>{r[2]}</span></td>
                      <td><span className={s.mono}>{r[3]}</span></td>
                      <td className={s.mono}>{r[4]}</td>
                    </tr>
                  ))}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
        <p className={s.foot}>Story IDs when built: <Code>gateway-components-avatar--guidelines</Code>, <Code>--playground</Code>. Inventory row A-P04 on the SkillWiz AI Learn sheet.</p>
      </Section>
      <Section n="12" title="Spec for code" lead="Machine-readable version of this page. Engineers and code assistants read this first: where the source is, copy-paste code, and every prop."><AvatarSpec /></Section>
    </div>
  );
}
