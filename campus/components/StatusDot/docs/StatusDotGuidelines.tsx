import type { ReactNode } from 'react';
import { tokenMeta, tokenValues, type TokenPath } from '../../../tokens/tokens.generated';
import { StatusDot, type StatusDotProps } from '../StatusDot';
import { Avatar } from '../../Avatar';
import { Icon } from '../../Icon';
import base from '../../Button/docs/ButtonGuidelines.module.css';
import s from './StatusDotGuidelines.module.css';

function Tok({ path }: { path: TokenPath }) {
  const meta = tokenMeta[path];
  const ref = meta.references?.[0];
  return <code title={ref ? `→ ${ref}` : String(tokenValues[path])}>{meta.cssVar}</code>;
}
const sd = (...k: string[]) => k.map((x, i) => <span key={x}>{i ? ' ' : ''}<Tok path={`status-dot.${x}` as TokenPath} /></span>);
const C = ({ children }: { children: ReactNode }) => <code className={s.code}>{children}</code>;

function Section({ n, title, intro, children }: { n: string; title: string; intro?: ReactNode; children: ReactNode }) {
  return (
    <section className={s.section} aria-labelledby={`sd-${n}`}>
      <h2 id={`sd-${n}`} className={s.h2}>
        <span className={s.num}>{n}</span>
        {title}
      </h2>
      {intro ? <p className={s.intro}>{intro}</p> : null}
      {children}
    </section>
  );
}

function Table({ head, rows, cols }: { head: ReactNode[]; rows: ReactNode[][]; cols?: string }) {
  return (
    <div className={base.tableWrap}>
      <table className={base.table} style={cols ? { tableLayout: 'fixed' } : undefined}>
        {cols ? <colgroup>{cols.split(' ').map((w, i) => <col key={i} style={{ width: w }} />)}</colgroup> : null}
        <thead>
          <tr>{head.map((h, i) => <th key={i}>{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>{r.map((c, j) => <td key={j}>{j === 0 ? <b className={s.strong}>{c}</b> : c}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

type Av = 'xs' | 'sm' | 'md' | 'lg';
type DotSize = 'md' | 'lg' | 'xl';
function OnAvatar({ id, size = 'md', dot = 'lg', status, tip }: { id: string; size?: Av; dot?: DotSize; status: StatusDotProps['status']; tip: string }) {
  return (
    <span className={s.avWrap}>
      <Avatar name={tip.split(' · ')[0]} userId={id} size={size} />
      <StatusDot className={s.avDot} status={status} size={dot} ring tooltip={tip} />
    </span>
  );
}

/** A card with a stage on top and a caption underneath, as in the spec. */
function Card({ children, title, text }: { children: ReactNode; title?: string; text: ReactNode }) {
  return (
    <div className={s.card}>
      <div className={s.stage}>{children}</div>
      <p className={s.cap}>{title ? <b className={s.strong}>{title}: </b> : null}{text}</p>
    </div>
  );
}
function Big({ title, text, children, tall }: { title: string; text: ReactNode; children: ReactNode; tall?: boolean }) {
  return (
    <div className={s.card}>
      <div className={`${s.stage} ${s.grey} ${tall ? s.tall : ''}`}>{children}</div>
      <div className={s.bigCap}><h3 className={s.h3}>{title}</h3><p className={s.capP}>{text}</p></div>
    </div>
  );
}

function DoDont({ ok, text, children }: { ok: boolean; text: ReactNode; children: ReactNode }) {
  return (
    <div className={`${s.dd} ${ok ? s.ddOk : s.ddBad}`}>
      <div className={`${s.stage} ${s.grey}`}>{children}</div>
      <div className={s.ddFoot}>
        <span className={s.ddIcon} aria-hidden="true">{ok ? '✓' : '✕'}</span>
        <span><b className={s.strong}>{ok ? 'Do.' : 'Don’t.'}</b> {text}</span>
      </div>
    </div>
  );
}

const legend: [string, ReactNode][] = [
  ['Dot', 'A filled circle, no text inside. 8px next to 14px text, 6px next to 12px text.'],
  ['Gap', <>spacing-8 to the label (spacing-6 at 12px text). The dot is centred on the label’s first line.</>],
  ['Label', 'Always present, visible or as the tooltip and accessible name. The dot is a shortcut to the word, never a replacement.'],
  ['On an avatar', 'Bottom-right, about 30% of the avatar: 10 on 24–32, 12 on 40, 14 on 56 and up.'],
  ['Ring', 'A 2px bg-surface ring separates the dot from the photo or initials behind it.'],
];

const sizes: [string, string, string, string][] = [
  ['XS · 6', 'xs', 'size-status-dot-xs', 'Logs, status bars, 12px text.'],
  ['SM · 8', 'sm', 'size-status-dot-sm', 'Default, beside 14px text.'],
  ['MD · 10', 'md', 'size-status-dot-md', 'Avatars 24–32.'],
  ['LG · 12', 'lg', 'size-status-dot-lg', 'Avatars 40.'],
  ['XL · 14', 'xl', 'size-status-dot-xl', 'Avatars 56 and up.'],
];

const LiveChip = () => (
  <span className={s.liveChip}><StatusDot status="live" size="xs" label="Proctoring · 02:14" /></span>
);

export function StatusDotGuidelines() {
  return (
    <div className={s.page}>
      <header>
        <p className={s.crumb}>SkillWiz design system · Components</p>
        <h1 className={s.title}>Status dot &amp; presence</h1>
        <p className={s.lead}>A small coloured circle that shows a state at a glance: who is online, how serious a log event is, what is live, what is new. It always sits next to the word it stands for.</p>
        <p className={s.added}><b>Added 25 Nov 2026.</b> From the live board, avatar presence, activity log and nav. All values are tokens.</p>
      </header>

      <Section n="01" title="Anatomy" intro="Inline at 4× and on a 40 avatar at 3×.">
        <div className={s.anaStage}>
          <div className={s.figA}>
            <div className={s.zoomA}><StatusDot status="active" label="Active now" /></div>
            <div className={`${s.cl} ${s.c1}`}><span className={s.cn}>1</span>Dot · size-status-dot-sm · radius-full</div>
            <div className={`${s.cl} ${s.c2}`}><span className={s.cn}>2</span>Gap · spacing-8</div>
            <div className={`${s.cl} ${s.c3}`}><span className={s.cn}>3</span>Label · 14 / 20 · says the state</div>
          </div>
          <div className={s.figB}>
            <div className={s.zoomB}><OnAvatar id="RD" size="md" dot="lg" status="active" tip="Rohit Das · Active now" /></div>
            <div className={`${s.cl} ${s.c4}`}><span className={s.cn}>4</span>Dot · size-status-dot-lg on a 40 avatar</div>
            <div className={`${s.cl} ${s.c5}`}><span className={s.cn}>5</span>Ring · border-width-2 · bg-surface</div>
          </div>
        </div>
        <div className={s.anaCols}>
          <ol className={s.parts}>
            {legend.map(([k, v], i) => (
              <li key={k}><span className={s.cn}>{i + 1}</span><span><b className={s.strong}>{k}</b> — {v}</span></li>
            ))}
          </ol>
          <div className={s.spec}>
            <div className={s.specHead}><b>Component spec · Status dot</b><span>8px inline is the default</span></div>
            <Table
              head={['Property', 'Value']}
              cols="26% 74%"
              rows={[
                ['Shape', <>{sd('radius')} · filled · no border except Offline</>],
                ['Size · inline', <>{sd('size-sm')} (8) beside 14px text · {sd('size-xs')} (6) beside 12px text</>],
                ['Size · avatar', <>{sd('size-md')} (10) on 24–32 · {sd('size-lg')} (12) on 40 · {sd('size-xl')} (14) on 56+</>],
                ['Gap', <>{sd('gap')} · {sd('gap-xs')} at 12px</>],
                ['Ring', <>{sd('ring-width', 'ring-color')}, on avatars and icons only</>],
                ['Presence', <>Active {sd('success')} · Idle {sd('warning')} · Reconnecting {sd('info')} · Offline hollow {sd('offline')} · Submitted {sd('submitted')} + tick</>],
                ['Severity', <>Error {sd('error')} · Warning {sd('warning')} · Info {sd('neutral')}</>],
                ['Live', <>{sd('info')} + one pulse ring, {sd('pulse-duration')}</>],
                ['Unread', <>{sd('unread')} on a nav item · icons use a count badge</>],
                ['Label', <>14/20 {sd('label-color')} · 12/18 in logs and status bars</>],
              ]}
            />
          </div>
        </div>
      </Section>

      <Section n="02" title="Presence states" intro="Connection only, on an avatar and inline.">
        <div className={s.grid3}>
          <Card title="Active" text="Online and answering."><OnAvatar id="RD" size="sm" dot="md" status="active" tip="Rohit Das · Active now" /><StatusDot status="active" label="Active now" /></Card>
          <Card title="Idle" text="No input for 2 minutes. Shows how long."><OnAvatar id="AK" size="sm" dot="md" status="idle" tip="Ananya Kapoor · Idle 2 min" /><StatusDot status="idle" label="Idle 2 min" /></Card>
          <Card title="Reconnecting" text="Connection dropped, trying again."><OnAvatar id="SN" size="sm" dot="md" status="reconnecting" tip="Sana Noor · Reconnecting" /><StatusDot status="reconnecting" label="Reconnecting" /></Card>
          <Card title="Offline" text="Hollow ring, so it never reads as a colour."><OnAvatar id="PM" size="sm" dot="md" status="offline" tip="Pranav Mehta · Offline 1 min" /><StatusDot status="offline" label="Offline 1 min" /></Card>
          <Card title="Not joined" text="No dot. Dashed outline on the avatar; text alone inline."><span className={s.dashed} aria-hidden="true">VJ</span><StatusDot status="not-joined" label="Not joined" /></Card>
          <Card title="Submitted" text="Tick in the dot. Feeds stop."><OnAvatar id="MR" size="sm" dot="md" status="submitted" tip="Meera Rao · Submitted" /><StatusDot status="submitted" label="Submitted" /></Card>
        </div>
      </Section>

      <Section n="03" title="Severity & live" intro="Log events and things running right now.">
        <div className={s.grid4}>
          <Card title="Error" text={<>{sd('error')}. Needs the proctor now.</>}><StatusDot status="error" size="xs" label="Tab switched · 3rd time" /></Card>
          <Card title="Warning" text={<>{sd('warning')}. Worth a look.</>}><StatusDot status="warning" size="xs" label="Face not visible · 8 s" /></Card>
          <Card title="Info" text={<>{sd('neutral')}. Routine event.</>}><StatusDot status="info" size="xs" label="Joined the exam" /></Card>
          <Card title="Live" text="Blue dot with a slow pulse. Only for something happening right now; static with reduced motion."><LiveChip /></Card>
        </div>
      </Section>

      <Section n="04" title="Placements" intro="Where status dots appear.">
        <div className={s.grid2}>
          <Big title="On an avatar" text="Live board and student lists. Dot on the avatar, the same state in words under the name." tall>
            <div className={s.panel}>
              {[['RD', 'Rohit Das', 'ROHIT2026 · Active now', 'active'], ['AK', 'Ananya Kapoor', 'ANANYA11 · Idle 2 min', 'idle'], ['PM', 'Pranav Mehta', 'PRANAV07 · Offline 1 min', 'offline']].map(([id, name, sub, st]) => (
                <div key={id} className={s.prow}>
                  <OnAvatar id={id!} size="md" dot="lg" status={st as StatusDotProps['status']} tip={`${name} · ${sub!.split(' · ')[1]}`} />
                  <span><b className={s.strong}>{name}</b><br /><small className={s.small}>{sub}</small></span>
                </div>
              ))}
            </div>
          </Big>
          <Big title="Inline in a table" text="Status column: dot then label. Sorts and filters by the label." tall>
            <div className={s.panel}>
              <div className={`${s.trow} ${s.thead}`}><span>Student</span><span>Status</span><span>Score</span></div>
              <div className={s.trow}><span>Rohit Das</span><StatusDot status="active" label="Active" /><span>4 / 6</span></div>
              <div className={s.trow}><span>Sana Noor</span><StatusDot status="reconnecting" label="Reconnecting" /><span>2 / 6</span></div>
              <div className={s.trow}><span>Meera Rao</span><StatusDot status="submitted" size="xs" label="Submitted" /><span>6 / 6</span></div>
            </div>
          </Big>
          <Big title="Severity in a log (xs)" text="Activity log rows: one 6px dot before the time. The event text says what happened." tall>
            <div className={s.panel}>
              {[['error', '10:42', 'Tab switched · 3rd time'], ['warning', '10:39', 'Face not visible · 8 s'], ['info', '10:30', 'Joined the exam']].map(([st, t, e]) => (
                <div key={t} className={s.log}><StatusDot status={st as StatusDotProps['status']} size="xs" label={t!} /><span>{e}</span></div>
              ))}
            </div>
          </Big>
          <Big title="Live marker" text="Inside a chip or header for something running now. One per screen." tall><LiveChip /></Big>
          <Big title="Legend in a status bar (xs)" text="Counts per state. The same colours as the board, so it doubles as the key." tall>
            <div className={`${s.panel} ${s.bar}`}>
              <StatusDot status="active" size="xs" label="Active" /><b>152</b>
              <StatusDot status="idle" size="xs" label="Idle" /><b>21</b>
              <StatusDot status="offline" size="xs" label="Offline" /><b>2</b>
              <StatusDot status="submitted" size="xs" label="Submitted" /><b>4</b>
            </div>
          </Big>
          <Big title="Unread" text="Nav item: a dot for something new. Icon button: a count badge in the primary colour, as on Messages and Notifications." tall>
            <div className={s.unread}>
              <span className={s.bell}><Icon name="bell" size="md" label="Notifications, 3 unread" /><span className={s.count}>3</span></span>
              <span className={s.nav}>Messages <StatusDot status="unread" tooltip="Messages, new" /></span>
            </div>
          </Big>
        </div>
      </Section>

      <Section n="05" title="Sizes" intro="Two inline sizes, three on avatars.">
        <div className={s.grid5}>
          {sizes.map(([h, k, name, use]) => (
            <Card key={k} title={h} text={<><C>{name}</C>. {use}</>}>
              {k === 'xs' || k === 'sm' ? <StatusDot status="active" size={k} label="Active" /> : <OnAvatar id="RD" size={k === 'md' ? 'sm' : k === 'lg' ? 'md' : 'lg'} dot={k as DotSize} status="active" tip="Rohit Das · Active now" />}
            </Card>
          ))}
        </div>
      </Section>

      <Section n="06" title="Dot, badge or chip?" intro="Pick by whether the text has to be read.">
        <div className={s.grid3}>
          <Big title="Status dot" text="A state at a glance, next to its word. No text inside. Presence, severity, live, unread."><StatusDot status="active" label="Active now" /></Big>
          <Big title="Badge" text="A short label that must be read: High, Pending, Best, or a count. See Chip, tag & badge."><span className={s.badge}>High</span></Big>
          <Big title="Chip" text="Something you can click or remove, like a filter. It can start with a status dot."><span className={s.chip}><StatusDot status="active" size="xs" label="Active · 152" /></span></Big>
        </div>
      </Section>

      <Section n="07" title="Behaviour" intro="Updates, timing, tooltips and pulse.">
        <Table
          head={['Rule', 'Behaviour']}
          cols="22% 78%"
          rows={[
            ['Updates', 'Presence changes live, with no animation: the colour and label swap together.'],
            ['Timing', 'Idle after 2 minutes without input. Offline after 30 seconds without a heartbeat; Reconnecting in between.'],
            ['Duration', 'Idle and Offline show how long: “Idle 2 min”, “Offline 1 min”, rounded to the minute.'],
            ['Tooltip', 'A dot without a visible label (on an avatar) shows its state on hover and focus: “Rohit Das · Active now”.'],
            ['Live pulse', 'One live marker per screen. It pulses only while the thing is running, and stops for reduced motion.'],
            ['Unread', <>Clears once the item is opened. On an icon it is always a count badge in <C>action-primary</C>, never a dot.</>],
            ['Separate meanings', 'Presence is connection only. Risk stays on the card stripe and the risk badge, never on the dot.'],
          ]}
        />
      </Section>

      <Section n="08" title="Usage guidelines" intro="Four rules for status dots.">
        <div className={s.grid4}>
          <DoDont ok text="Pair the dot with its word."><StatusDot status="idle" label="Idle 2 min" /></DoDont>
          <DoDont ok={false} text="Use a dot on its own; amber means nothing without the word."><StatusDot status="idle" tooltip="Idle" /></DoDont>
          <DoDont ok text="Keep the avatar dot for connection."><OnAvatar id="RD" size="sm" dot="md" status="active" tip="Rohit Das · Active now" /></DoDont>
          <DoDont ok={false} text="Put risk on the avatar dot; a red dot reads as “offline” or “error”."><OnAvatar id="RD" size="sm" dot="md" status="error" tip="Rohit Das · High risk" /></DoDont>
          <DoDont ok text="Pulse one live marker."><LiveChip /></DoDont>
          <DoDont ok={false} text="Pulse every dot on a board of 175 students.">
            <span className={s.row5}>{[0, 1, 2, 3, 4].map((i) => <StatusDot key={i} status="live" tooltip="Live" />)}</span>
          </DoDont>
          <DoDont ok text="Use one colour per state on every screen."><span className={s.stack}><StatusDot status="active" label="Active" /><StatusDot status="active" size="xs" label="Active" /></span></DoDont>
          <DoDont ok={false} text="Show Active in blue here and teal there."><span className={s.stack}><StatusDot status="reconnecting" label="Active" /><StatusDot status="active" size="xs" label="Active" /></span></DoDont>
        </div>
      </Section>

      <Section n="09" title="Accessibility" intro="Never colour alone.">
        <Table
          head={['Topic', 'Rule']}
          cols="18% 82%"
          rows={[
            ['Not colour alone', 'Every dot has a word: a visible label, or a tooltip plus accessible name on avatars. Offline is hollow and Submitted has a tick, so they differ by shape too.'],
            ['Markup', <>Decorative dot: <C>aria-hidden="true"</C> next to its visible label. Avatar dot: the avatar’s name includes the state, “Rohit Das, active now”.</>],
            ['Contrast', 'Every fill is at least 3:1 on white: success, warning, info, error and neutral.'],
            ['Live changes', 'State changes are not announced one by one. Counts in the status bar sit in a polite live region, updated at most every 10 s.'],
            ['Unread', 'Icon button name includes it: “Notifications, 3 unread”.'],
            ['Motion', <>Pulse only under <C>prefers-reduced-motion: no-preference</C> and when the in-test Reduce motion switch is off; otherwise a static dot.</>],
            ['High contrast', 'With the test’s High contrast on, every dot gets a 1px text-primary ring and its word turns text-primary. The colour never carries the state on its own.'],
            ['Text size', 'At 150% text and up, dots step up one size (xs → sm, sm → md) so they stay in scale with the word.'],
            ['On dark media', 'On a webcam or call overlay, the dot sits on a grey-950 pill with text-inverse words, never straight on the video.'],
          ]}
        />
      </Section>

      <Section n="10" title="Screens to align" intro="Where dots differ today.">
        <Table
          head={['Screen', 'Today', 'Change']}
          cols="26% 37% 37%"
          rows={[
            ['Avatar · presence board', 'Active in its own raw green, not the token', 'Active uses the success fill, same as every other success'],
            ['Avatar system', 'Dot sizes 10 / 12 / 14 as raw px', 'Now size-status-dot-md / -lg / -xl'],
            ['Live wall · activity log', '8px .dot beside 12px text, nudged with a 6px margin', 'xs 6px, centred on the first line'],
            ['Live wall badges · Card', '6px live dot in raw px', 'size-status-dot-xs + pulse token'],
            ['Live proctoring · student page (6c, 6c-a → 6c-s)', 'Online, Paused and Ended pills: 7px dot in raw hex', 'size-status-dot-sm · Active success · Paused warning · Ended text-secondary'],
            ['Live proctoring · webcam and screen tiles', '“LIVE · Webcam” 7px raw red dot; “LOCKED · Screen” grey', 'Live info + pulse on the main feed only; locked text-secondary dot'],
            ['6c-f · Talk (voice call)', '10px raw green dot with a raw 4px halo', 'size-status-dot-md live dot, success, pulse token instead of the halo'],
            ['6c-s · Questions tab', '“On now · draft” 7px raw blue dot', 'size-status-dot-sm info, static'],
            ['Proctor header · bell', '7px .dot in currentColor with a raw white border', 'Count badge in action-primary (“Notifications, 3 unread”)'],
            ['Student test · SE-06 v2 footer', '“● Draft saved” uses a text bullet', 'size-status-dot-sm success beside the word'],
            ['Student test · Accessibility & display (07)', 'High contrast and Reduce motion do not mention dots', 'Follow the High contrast, Text size and Motion rules above'],
          ]}
        />
      </Section>

      <Section n="11" title="Tokens" intro="Existing tokens plus new ones. Hover a token to see what it points to.">
        <Table
          head={['Element', 'Campus tokens']}
          cols="22% 78%"
          rows={[
            ['Presence', <>{sd('success', 'warning', 'info', 'offline', 'submitted')}</>],
            ['Severity', <>{sd('error', 'warning', 'neutral')} (new: neutral)</>],
            ['Live · unread', <>{sd('info', 'pulse-duration', 'pulse-easing', 'pulse-scale', 'unread')} (new: pulse duration)</>],
            ['Sizes', <>{sd('size-xs', 'size-sm', 'size-md', 'size-lg', 'size-xl')} (new)</>],
            ['Ring · shape', <>{sd('ring-width', 'ring-color', 'radius')}</>],
            ['Text', <>{sd('label-size', 'label-size-xs', 'label-weight', 'label-color', 'gap', 'gap-xs')}</>],
          ]}
        />
      </Section>
    </div>
  );
}
