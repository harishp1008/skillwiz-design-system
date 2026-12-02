import type { ReactNode } from 'react';
import { tokenMeta, tokenValues, type TokenPath } from '../../../tokens/tokens.generated';
import { StatusDot } from '../StatusDot';
import { Avatar } from '../../Avatar';
import { labelIcons } from '../../shared/labelIcons';
import base from '../../Button/docs/ButtonGuidelines.module.css';
import s from './StatusDotGuidelines.module.css';

function Tok({ path }: { path: TokenPath }) {
  const meta = tokenMeta[path];
  const ref = meta.references?.[0];
  return (
    <div>
      <code>{meta.cssVar}</code>
      <span className={base.mapped}>{ref ? `→ ${ref}` : String(tokenValues[path])}</span>
    </div>
  );
}

function Section({ n, title, intro, children }: { n: string; title: string; intro?: ReactNode; children: ReactNode }) {
  return (
    <section className={base.section} aria-labelledby={`sd-${n}`}>
      <h2 id={`sd-${n}`} className={base.h2}>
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

function Card({ children, title, text }: { children: ReactNode; title: string; text: ReactNode }) {
  return (
    <div className={base.card}>
      <div className={s.stage}>{children}</div>
      <div className={base.cardBody}>
        <h3 className={base.cardTitle}>{title}</h3>
        <p className={base.cardText}>{text}</p>
      </div>
    </div>
  );
}

function DoDont({ ok, text, children }: { ok: boolean; text: ReactNode; children: ReactNode }) {
  return (
    <div className={base.dd}>
      <div className={`${base.ddStage} ${s.stage}`}>{children}</div>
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

function OnAvatar({ name, size, dot, status, tip }: { name: string; size: 'xs' | 'sm' | 'md' | 'lg'; dot: 'md' | 'lg' | 'xl'; status: Parameters<typeof StatusDot>[0]['status']; tip: string }) {
  return (
    <span className={s.avWrap}>
      <Avatar name={name} size={size} />
      <StatusDot className={s.avDot} status={status} size={dot} ring tooltip={tip} />
    </span>
  );
}

const sizes = [
  ['xs', 'size-status-dot-xs', 'Logs, status bars, 12px text.'],
  ['sm', 'size-status-dot-sm', 'Default, beside 14px text.'],
  ['md', 'size-status-dot-md', 'Avatars 24–32.'],
  ['lg', 'size-status-dot-lg', 'Avatars 40.'],
  ['xl', 'size-status-dot-xl', 'Avatars 56 and up.'],
] as const;

export function StatusDotGuidelines() {
  return (
    <div className={base.page}>
      <header>
        <p className={base.eyebrow}>Components</p>
        <h1 className={base.title}>Status dot &amp; presence</h1>
        <p className={base.lead}>A small coloured circle that shows a state at a glance: who is online, how serious a log event is, what is live, what is new. It always sits next to the word it stands for.</p>
      </header>

      <Section n="01" title="Anatomy" intro="Inline, and on an avatar.">
        <div>
          <div className={s.ana}>
            <div className={s.anaFig}>
              <StatusDot status="active" label="Active now" />
              <OnAvatar name="Rohit Das" size="md" dot="lg" status="active" tip="Rohit Das · Active now" />
            </div>
            <ul className={s.legend}>
              <li><b className={base.strong}>Dot.</b> A filled circle with no text inside. Small beside 14px text, extra small beside 12px text.</li>
              <li><b className={base.strong}>Gap.</b> To the label, smaller at 12px text. The dot is centred on the label’s first line.</li>
              <li><b className={base.strong}>Label.</b> Always present, visible or as the tooltip and accessible name. The dot is a shortcut to the word, never a replacement.</li>
              <li><b className={base.strong}>On an avatar.</b> Bottom right, about a third of the avatar: medium on 24–32, large on 40, extra large on 56 and up.</li>
              <li><b className={base.strong}>Ring.</b> A ring in the surface colour separates the dot from the photo or initials behind it.</li>
            </ul>
          </div>
        </div>
      </Section>

      <Section n="02" title="Presence states" intro="Connection only, on an avatar and inline.">
        <div className={s.grid3}>
          <Card title="Active" text="Online and answering."><StatusDot status="active" label="Active now" /></Card>
          <Card title="Idle" text="No input for a while. Shows how long."><StatusDot status="idle" label="Idle 2 min" /></Card>
          <Card title="Reconnecting" text="Connection dropped, trying again."><StatusDot status="reconnecting" label="Reconnecting" /></Card>
          <Card title="Offline" text="Hollow ring, so it never reads as a colour."><StatusDot status="offline" label="Offline 1 min" /></Card>
          <Card title="Not joined" text="No dot. Text alone inline."><StatusDot status="not-joined" label="Not joined" /></Card>
          <Card title="Submitted" text="A tick in the dot. Feeds stop."><StatusDot status="submitted" size="lg" label="Submitted" /></Card>
        </div>
      </Section>

      <Section n="03" title="Severity and live" intro="Log events and things running right now.">
        <div className={s.grid3}>
          <Card title="Error" text="Needs the proctor now."><StatusDot status="error" label="Tab switched · 3rd time" /></Card>
          <Card title="Warning" text="Worth a look."><StatusDot status="warning" label="Face not visible · 8 s" /></Card>
          <Card title="Info" text="Routine event."><StatusDot status="info" label="Joined the exam" /></Card>
          <Card title="Live" text="Blue dot with a slow pulse. Only for something happening right now; static with reduced motion."><StatusDot status="live" label="Proctoring · 02:14" /></Card>
          <Card title="Unread" text="A dot on a nav item. An icon button uses a count badge instead."><StatusDot status="unread" label="Messages" /></Card>
        </div>
      </Section>

      <Section n="04" title="Placements" intro="Where status dots appear.">
        <div className={s.grid3}>
          <Card title="On an avatar" text="Live board and student lists. Dot on the avatar, the same state in words under the name.">
            <div className={s.person}><OnAvatar name="Rohit Das" size="md" dot="lg" status="active" tip="Rohit Das · Active now" /><span><b className={base.strong}>Rohit Das</b><br />ROHIT2026 · Active now</span></div>
          </Card>
          <Card title="Inline in a table" text="Status column: dot then label. Sorts and filters by the label.">
            <div className={s.rows}>
              <StatusDot status="active" label="Active" />
              <StatusDot status="reconnecting" label="Reconnecting" />
              <StatusDot status="submitted" size="lg" label="Submitted" />
            </div>
          </Card>
          <Card title="Severity in a log (xs)" text="One small dot before the time. The event text says what happened.">
            <div className={s.rows}>
              <StatusDot status="error" size="xs" label="10:42  Tab switched · 3rd time" />
              <StatusDot status="warning" size="xs" label="10:39  Face not visible · 8 s" />
              <StatusDot status="info" size="xs" label="10:30  Joined the exam" />
            </div>
          </Card>
          <Card title="Legend in a status bar (xs)" text="Counts per state. The same colours as the board, so it doubles as the key.">
            <div className={s.rows}>
              <StatusDot status="active" size="xs" label="Active 152" />
              <StatusDot status="idle" size="xs" label="Idle 21" />
              <StatusDot status="offline" size="xs" label="Offline 2" />
              <StatusDot status="submitted" size="xs" label="Submitted 4" />
            </div>
          </Card>
          <Card title="Live marker" text="Inside a chip or header for something running now. One per screen."><StatusDot status="live" label="Proctoring · 02:14" /></Card>
          <Card title="Unread" text="Nav item: a dot for something new."><StatusDot status="unread" label="Messages" /></Card>
        </div>
      </Section>

      <Section n="05" title="Sizes" intro="Two inline sizes, three on avatars.">
        <div className={s.sizes}>
          {sizes.map(([k, name, use]) => (
            <div key={k} className={s.sizeCell}>
              <div className={s.sizeStage}>
                {k === 'xs' || k === 'sm' ? <StatusDot status="active" size={k} label="Active" /> : <OnAvatar name="Rohit Das" size={k === 'md' ? 'sm' : k === 'lg' ? 'md' : 'lg'} dot={k} status="active" tip="Rohit Das · Active now" />}
              </div>
              <p className={base.cardText}><b className={base.strong}>{k.toUpperCase()}</b> · <code>{name}</code>. {use}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section n="06" title="Dot, badge or chip?" intro="Pick by whether the text has to be read.">
        <Table
          head={['Use', 'When']}
          rows={[
            ['Status dot', 'A state at a glance, next to its word. No text inside. Presence, severity, live, unread.'],
            ['Badge', 'A short label that must be read: High, Pending, Best, or a count.'],
            ['Chip', 'Something you can click or remove, like a filter. It can start with a status dot.'],
          ]}
        />
      </Section>

      <Section n="07" title="Behaviour" intro="Updates, timing, tooltips and pulse.">
        <Table
          head={['Rule', 'Behaviour']}
          rows={[
            ['Updates', 'Presence changes live, with no animation: the colour and label swap together.'],
            ['Timing', 'Idle after 2 minutes without input. Offline after 30 seconds without a heartbeat; Reconnecting in between.'],
            ['Duration', 'Idle and Offline show how long: “Idle 2 min”, “Offline 1 min”, rounded to the minute.'],
            ['Tooltip', 'A dot without a visible label (on an avatar) shows its state on hover: “Rohit Das · Active now”.'],
            ['Live pulse', 'One live marker per screen. It pulses only while the thing is running, and stops for reduced motion.'],
            ['Unread', 'Clears once the item is opened. On an icon it is always a count badge, never a dot.'],
            ['Separate meanings', 'Presence is connection only. Risk stays on the card stripe and the risk badge, never on the dot.'],
          ]}
        />
      </Section>

      <Section n="08" title="Usage guidelines" intro="Four rules for status dots.">
        <div className={s.grid2}>
          <DoDont ok text="Pair the dot with its word."><StatusDot status="idle" label="Idle 2 min" /></DoDont>
          <DoDont ok={false} text="Use a dot on its own; amber means nothing without the word."><StatusDot status="idle" tooltip="Idle" /></DoDont>
          <DoDont ok text="Keep the avatar dot for connection."><OnAvatar name="Rohit Das" size="md" dot="lg" status="active" tip="Rohit Das · Active now" /></DoDont>
          <DoDont ok={false} text="Pulse every dot on a board of 175 students. One live marker per screen."><span className={s.rows}><StatusDot status="live" label="Active" /><StatusDot status="live" label="Active" /></span></DoDont>
        </div>
      </Section>

      <Section n="09" title="Accessibility" intro="Never colour alone.">
        <Table
          head={['Topic', 'Rule']}
          rows={[
            ['Not colour alone', 'Every dot has a word: a visible label, or a tooltip plus accessible name on avatars. Offline is hollow and Submitted has a tick, so they differ by shape too.'],
            ['Markup', 'A dot beside its label is aria-hidden. A dot on an avatar is an image with the state as its name: “Rohit Das, active now”.'],
            ['Contrast', 'Every fill is at least three to one on white.'],
            ['Live changes', 'State changes are not announced one by one. Counts in the status bar sit in a polite live region, updated at most every 10 seconds.'],
            ['Unread', 'Icon button name includes it: “Notifications, 3 unread”.'],
            ['Motion', 'The pulse runs only when the person has not asked for reduced motion; otherwise a static dot.'],
          ]}
        />
      </Section>

      <Section n="10" title="Tokens" intro="Component tokens map to semantic tokens, which map to primitives.">
        <div className={s.toks}>
          {(['size-xs', 'size-sm', 'size-md', 'size-lg', 'size-xl', 'radius', 'gap', 'gap-xs', 'ring-width', 'ring-color', 'success', 'warning', 'info', 'error', 'neutral', 'offline', 'offline-fill', 'submitted', 'tick', 'unread', 'pulse-duration', 'pulse-easing', 'pulse-scale', 'label-color', 'label-size', 'label-size-xs', 'label-weight'] as const).map((k) => (
            <Tok key={k} path={`status-dot.${k}` as TokenPath} />
          ))}
        </div>
      </Section>
    </div>
  );
}
