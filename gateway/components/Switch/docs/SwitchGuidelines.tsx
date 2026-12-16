import { Fragment, type ReactNode } from 'react';
import { Button } from '../../Button';
import { TextField } from '../../TextField';
import { Switch, type SwitchProps } from '../Switch';
import s from './SwitchGuidelines.module.css';
import { SwitchSpec } from './SwitchSpec';

/* The Switch page, written from the PDF: same sections, numbers, wording and order. */

const Code = ({ children }: { children: ReactNode }) => <code className={s.code}>{children}</code>;
const New = () => <em className={s.new}>NEW</em>;
const noop = () => {};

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
const Stage = ({ children, cls }: { children: ReactNode; cls?: string }) => <div className={`${s.stage} ${s.dots} ${cls ?? ''}`}>{children}</div>;
const Note = ({ title, children }: { title: string; children: ReactNode }) => (
  <div className={`${s.note} ${s.warn}`}><h3>{title}</h3><p>{children}</p></div>
);
const Usage = ({ ok, note, children }: { ok: boolean; note: ReactNode; children: ReactNode }) => (
  <div className={s.uCell}>
    <div className={s.uWell}>{children}</div>
    <div className={`${s.uRule} ${ok ? s.uDo : s.uDont}`} />
    <p className={`${s.foot} ${s.uNote}`}><b className={ok ? s.okText : s.noText}>{ok ? 'Do.' : 'Don’t.'}</b> {note}</p>
  </div>
);
const Sw = (p: Partial<SwitchProps>) => <Switch label="Allow going back" onChange={noop} {...p} />;

/* ---------- 01 Anatomy ---------- */
const parts: { title: string; body: string }[] = [
  { title: 'Label', body: '14/20 medium, slate 900. Names the setting, not the action: “Shuffle questions”, not “Turn on shuffle”.' },
  { title: 'Description', body: 'Optional 12/16 slate 600. Says what happens when it is on.' },
  { title: 'Track', body: '36 × 20, full radius. Off slate 500, on purple 500.' },
  { title: 'Thumb', body: '16 white circle, 2 inset; slides 16 in 150ms.' },
];
type Pin = { n: number; side: 'l' | 't'; y: number; x?: number; dotY?: number; label: string; labelSide?: 'l' | 'r' };
/* The row is 560 wide at 1.6x, centred. x is how far in from its left edge the dot sits. */
const pins: Pin[] = [
  { n: 1, side: 'l', y: 95, label: '14/20 · 500' },
  { n: 2, side: 'l', y: 123, label: '12/16 · slate 600' },
  { n: 3, side: 't', y: 150, x: 512, dotY: 105, label: '36 × 20 · purple 500', labelSide: 'r' },
  { n: 4, side: 't', y: 42, x: 544, dotY: 90, label: '16 · white · inset 2', labelSide: 'r' },
];
function AnatomyFigure() {
  return (
    <div className={`${s.anatomy} ${s.dots}`}>
      <div className={s.aField}>
        <div className={s.zoom}>
          <Switch label="Shuffle questions" description="Each student gets the questions in a different order" defaultChecked />
        </div>
      </div>
      {pins.map((p) => (
        <Fragment key={p.n}>
          {p.side === 'l' ? (
            <>
              <i className={s.aLeader} style={{ left: 82, top: p.y, right: 'calc(50% + 280px)' }} />
              <i className={s.aDot} style={{ left: 'calc(50% - 283px)', top: p.y - 3 }} />
              <span className={s.aPin} style={{ left: 58, top: p.y - 12 }}>{p.n}</span>
              <span className={s.aLabel} style={{ left: 91, top: p.y - 20 }}>{p.label}</span>
            </>
          ) : (
            <>
              <i className={s.aLeaderV} style={{ left: `calc(50% - 280px + ${p.x}px)`, top: Math.min(p.y, p.dotY ?? 0) + (p.y < (p.dotY ?? 0) ? 12 : 0), height: Math.abs((p.dotY ?? 0) - p.y) - 12 }} />
              <i className={s.aDot} style={{ left: `calc(50% - 280px + ${p.x}px - 3px)`, top: (p.dotY ?? 0) - 3 }} />
              <span className={s.aPin} style={{ left: `calc(50% - 280px + ${p.x}px - 12px)`, top: p.y - 12 }}>{p.n}</span>
              <span className={s.aLabel} style={p.labelSide === 'l' ? { right: `calc(50% + 280px - ${p.x}px + 22px)`, top: p.y - 20 } : { left: `calc(50% - 280px + ${p.x}px + 22px)`, top: p.y - 20 }}>{p.label}</span>
            </>
          )}
        </Fragment>
      ))}
      <p className={s.aCaption}>Shown at 1.6× · M, on, with description. Purple = parts.</p>
    </div>
  );
}

/* ---------- 02 Sizes ---------- */
const sizes: { size: 'md' | 'sm'; name: string; spec: string; use: string }[] = [
  { size: 'md', name: 'M · 36 × 20', spec: 'Thumb 16 · label 14/20', use: 'Settings lists, dialogs' },
  { size: 'sm', name: 'S · 28 × 16', spec: 'Thumb 12 · label 13/20', use: 'Inside answer rows (case sensitive per blank), table cells' },
];

/* ---------- 03 States ---------- */
const states: { name: string; note: string; node: ReactNode }[] = [
  { name: 'Off', note: 'Slate 500 track (4.76:1 on white).', node: <Sw /> },
  { name: 'On', note: 'Purple 500 track, thumb right.', node: <Sw defaultChecked /> },
  { name: 'Hover · off', note: 'Track to slate 600.', node: <Sw forceState="hover" /> },
  { name: 'Hover · on', note: 'Track to purple 600 (action hover).', node: <Sw defaultChecked forceState="hover" /> },
  { name: 'Focused', note: '2px white gap + 2px purple 500 ring.', node: <Sw forceState="focus" /> },
  { name: 'Saving', note: 'Spinner in the thumb while a remote save runs; row is inert.', node: <Sw label="Notify students" saving /> },
  { name: 'Disabled · off', note: 'Slate 200 track, label slate 400; description says why.', node: <Sw label="Timer per section" description="Needs 2 or more sections" disabled /> },
  { name: 'Disabled · on', note: 'Violet 200 track.', node: <Sw label="Timer per section" description="Set by your college" disabled defaultChecked /> },
];

/* ---------- 05 Switch, checkbox or radio? ---------- */
const compare: [string, string, string][] = [
  ['Switch', 'One setting, on or off, applied as soon as it changes (or saved with the settings panel it lives in)', 'Shuffle questions, Notify students'],
  ['Checkbox (16)', 'Picking items, or a choice that only counts when a form is submitted', 'Select questions, More than one correct answer'],
  ['Radio (27)', 'One of several named options', 'Show results: Right away · After the window closes · Never'],
];

/* ---------- 08 Accessibility ---------- */
const a11y: [string, ReactNode][] = [
  ['Element', <><Code>&lt;button role=&quot;switch&quot; aria-checked&gt;</Code> (or <Code>&lt;input type=&quot;checkbox&quot; role=&quot;switch&quot;&gt;</Code>), named by its label; description via <Code>aria-describedby</Code>.</>],
  ['Keys', 'Space toggles; Enter also toggles when it is a button. Tab moves on. No arrow-key behaviour.'],
  ['Not colour alone', 'Thumb position carries the state too; add On/Off text where position is hard to read.'],
  ['Saving', <>While saving, <Code>aria-busy=&quot;true&quot;</Code>; if the save fails, the switch flips back and an error toast says so.</>],
  ['Contrast', 'Off track slate 500 4.76:1 and on track purple 500 6.1:1 against white (need 3:1). Disabled tracks are exempt but the description says why.'],
  ['Target size', 'The whole row is clickable, at least 44 tall in M settings rows.'],
  ['Motion', 'Thumb slides 150ms ease-out; with reduced motion it jumps.'],
];

/* ---------- 10 Tokens ---------- */
const tokenGroups: { group: string; rows: ReactNode[][] }[] = [
  { group: 'Track', rows: [
    ['Size M / S', <>--switch-w · -h <New /></>, '—', '36 × 20 · 28 × 16', '36 × 20'],
    ['Off', '--switch-track-off', '--color-border-strong', '--slate-500', '#64748B'],
    ['Off hover', '--switch-track-off-hover', '--color-border-hover', '--slate-600', '#475569'],
    ['On', '--switch-track-on', '--color-action-primary', '--purple-500', '#5E27F5'],
    ['On hover', '--switch-track-on-hover', '--color-action-hover', '--purple-600', '#4F1BD6'],
    ['Disabled off / on', '--switch-track-disabled · -on-disabled', <>--color-bg-disabled · --color-border-brand-subtle <New /></>, '--slate-200 · violet-200', '#E2E8F0'],
  ] },
  { group: 'Thumb', rows: [
    ['Thumb', '--switch-thumb · -size · -inset', '--color-bg-surface', '--slate-0 · 16 · 2', '#FFFFFF'],
    ['Shadow', '--switch-thumb-shadow', '--shadow-1', '0 1px 2px / 6%', '—'],
    ['Motion', '--switch-motion', '--dur-fast · ease-out', '150ms', '150ms'],
  ] },
  { group: 'Text', rows: [
    ['Label / description', '--switch-label · -desc', '--color-text-primary · -secondary', '--slate-900 · 600', '#0F172A'],
  ] },
];

export function SwitchGuidelines() {
  return (
    <div className={s.page}>
      <header className={s.hero}>
        <p className={s.eyebrow}>Design system v1.1 · 02 Components · Gateway</p>
        <h1 className={s.title}>Switch</h1>
        <div className={s.heroRow}>
          <p className={s.lead}>Turns one setting on or off, and the change takes effect straight away. Two sizes, eight states, label on the left with the switch on the right in settings lists. Used in the Question Bank for answer options (case sensitive, partial marks) and assessment settings (shuffle, allow going back, notify students).</p>
          <p className={s.meta}>From QB boards Q05, Q12 · 16 Dec 2026 · Proposed</p>
        </div>
      </header>

      <Section n="01" title="Anatomy" lead="Four parts. The whole row is the click target, not just the track.">
        <AnatomyFigure />
        <ol className={s.legend3}>
          {parts.map((p, i) => <li key={p.title}><span className={s.pnumLight}>{i + 1}</span><div><h3>{p.title}</h3><p>{p.body}</p></div></li>)}
        </ol>
      </Section>

      <Section n="02" title="Sizes" lead="Two sizes. M by default; S inside dense rows.">
        <div className={`${s.tableWrap} ${s.plain}`}>
          <table className={`${s.table} ${s.sizeTable}`}>
            <thead><tr>{['Size', 'Off', 'On', 'Spec', 'Use'].map((h) => <th key={h}>{h}</th>)}</tr></thead>
            <tbody>
              {sizes.map((z) => (
                <tr key={z.name}>
                  <td className={s.strong}>{z.name}</td>
                  <td><Switch size={z.size} label="" labelPosition="end" onChange={noop} /></td>
                  <td><Switch size={z.size} label="" labelPosition="end" defaultChecked onChange={noop} /></td>
                  <td>{z.spec}</td>
                  <td>{z.use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section n="03" title="States" lead="Eight states. Saving only appears when the change goes to the server on its own.">
        <div className={s.cards4}>
          {states.map((z) => (
            <div key={z.name} className={s.sizeCard}>
              <Stage cls={s.swStage}>{z.node}</Stage>
              <h3>{z.name}</h3>
              <p>{z.note}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section n="04" title="Layouts" lead="Label first in settings; switch first only in short inline rows.">
        <div className={s.cards3}>
          <div className={s.sizeCard}>
            <Stage cls={s.layStage}>
              <div className={s.rows}>
                <Sw label="Shuffle questions" description="Different order for each student" defaultChecked />
                <Sw label="Shuffle options" />
                <Sw label="Allow going back" description="Students can revisit earlier questions" />
              </div>
            </Stage>
            <h3>Settings row</h3>
            <p>Label left, switch right, rows 12 apart with dividers. The default.</p>
          </div>
          <div className={s.sizeCard}>
            <Stage cls={s.layStage}>
              <div className={s.inline}>
                <Sw size="sm" labelPosition="end" label="Case sensitive" defaultChecked />
                <Sw size="sm" labelPosition="end" label="Trim spaces" />
              </div>
            </Stage>
            <h3>Inline</h3>
            <p>Switch first, S size, when it sits beside a field (accepted answers).</p>
          </div>
          <div className={s.sizeCard}>
            <Stage cls={s.layStage}><div className={s.uSw}><Sw label="Notify students" showStateText defaultChecked /></div></Stage>
            <h3>With state text</h3>
            <p>Adds “On / Off” only where colour and position alone are a risk (projected screens, very long lists).</p>
          </div>
        </div>
      </Section>

      <Section n="05" title="Switch, checkbox or radio?" lead="Switches are for things that take effect now.">
        <div className={`${s.tableWrap} ${s.plain}`}>
          <table className={`${s.table} ${s.cmp}`}>
            <thead><tr><th>Use</th><th>When</th><th>Example</th></tr></thead>
            <tbody>{compare.map(([u, w, e]) => <tr key={u}><td className={s.strong}>{u}</td><td>{w}</td><td>{e}</td></tr>)}</tbody>
          </table>
        </div>
      </Section>

      <Section n="06" title="In context" lead="Two places on the Question Bank boards.">
        <div className={s.cards2}>
          <div className={s.sizeCard}>
            <Stage cls={s.ctxS}>
              <div className={s.panel}>
                <h4>Settings</h4>
                <div className={s.rows}>
                  <Sw label="Shuffle questions" defaultChecked />
                  <Sw label="Allow going back" defaultChecked />
                  <Sw label="Timer per section" description="Needs 2 or more sections" disabled />
                  <Sw label="Notify students" description="Email and app notification when it opens" defaultChecked />
                </div>
              </div>
            </Stage>
            <h3>Assessment settings · Q12</h3>
            <p>Settings rows; the disabled one says why.</p>
          </div>
          <div className={s.sizeCard}>
            <Stage cls={s.ctxS}>
              <div className={s.panel}>
                <p className={s.cap}>Blank 1 · accepted answers</p>
                <div className={s.ansRow}>
                  <TextField label="" aria-label="Accepted answer 1" size="sm" defaultValue="32" />
                  <TextField label="" aria-label="Accepted answer 2" size="sm" defaultValue="thirty-two" />
                </div>
                <div className={s.inline} style={{ flexDirection: 'row', gap: 20, marginTop: 12 }}>
                  <Sw size="sm" labelPosition="end" label="Case sensitive" defaultChecked />
                  <Sw size="sm" labelPosition="end" label="Trim spaces" defaultChecked />
                </div>
              </div>
            </Stage>
            <h3>Fill in the blanks · Q05</h3>
            <p>S switches inline under the answers.</p>
          </div>
        </div>
      </Section>

      <Section n="07" title="Usage guidelines" lead="Two do/don’t pairs.">
        <div className={s.usageGrid2}>
          <Usage ok note="Label names the setting; on means it’s happening."><div className={s.uSw}><Sw label="Shuffle questions" defaultChecked /></div></Usage>
          <Usage ok={false} note="A negative label: off means on, and everyone has to think twice."><div className={s.uSw}><Sw label="Don’t shuffle questions" defaultChecked /></div></Usage>
          <Usage ok note="Applies now, or with the settings it sits in."><div className={s.uSw}><Sw label="Notify students" description="Sent when the assessment opens" defaultChecked /></div></Usage>
          <Usage ok={false} note="A switch for agreeing before submitting: that’s a checkbox.">
            <div className={s.uAgree}><Sw label="I agree to the proctoring rules" /><Button variant="primary" label="Start test" /></div>
          </Usage>
        </div>
      </Section>

      <Section n="08" title="Accessibility" lead="Keyboard and screen reader.">
        <div className={`${s.tableWrap} ${s.plain}`}>
          <table className={s.table}>
            <thead><tr><th>Topic</th><th>Rule</th></tr></thead>
            <tbody>{a11y.map(([t, r]) => <tr key={t}><td className={s.strong}>{t}</td><td>{r}</td></tr>)}</tbody>
          </table>
        </div>
      </Section>

      <Section n="09" title="Against Gateway foundations" lead="Where the QB boards differ.">
        <div className={s.cards2n}>
          <Note title="Off track slate 300">QB switches use a slate 300 off track (1.48:1). Moves to slate 500 for 3:1.</Note>
          <Note title="Three sizes on the boards">Q05 and Q12 draw 32 × 18, 36 × 20 and 40 × 24 tracks. Two sizes: 36 × 20 and 28 × 16.</Note>
          <Note title="Checkboxes for settings">Some Q12 settings are checkboxes and some are switches. Settings that apply on their own are switches; choices submitted with a form stay checkboxes.</Note>
          <Note title="Thumb shadow">Uses shadow-1, the only Gateway shadow small enough for a thumb; no custom shadows.</Note>
        </div>
      </Section>

      <Section n="10" title="Tokens" lead="Component → semantic → primitive.">
        <div className={`${s.tableWrap} ${s.tableCard}`}>
          <table className={s.table}>
            <thead><tr>{['Property', 'Component token', 'Semantic token', 'Primitive', 'Value'].map((h) => <th key={h}>{h}</th>)}</tr></thead>
            <tbody>
              {tokenGroups.map((g) => (
                <Fragment key={g.group}>
                  <tr className={s.groupRow}><td colSpan={5}>{g.group.toUpperCase()}</td></tr>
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
        <p className={s.foot}>Story IDs when built: <Code>gateway-components-switch--guidelines</Code>, <Code>--playground</Code>. Props: <Code>checked</Code>, <Code>onChange</Code>, <Code>label</Code>, <Code>description</Code>, <Code>size</Code> (sm · md), <Code>labelPosition</Code> (start · end), <Code>showStateText</Code>, <Code>saving</Code>, <Code>disabled</Code>. Inventory row A-P25.</p>
      </Section>
      <Section n="11" title="Spec for code" lead="Machine-readable version of this page. Engineers and code assistants read this first: where the source is, copy-paste code, and every prop."><SwitchSpec /></Section>
    </div>
  );
}
