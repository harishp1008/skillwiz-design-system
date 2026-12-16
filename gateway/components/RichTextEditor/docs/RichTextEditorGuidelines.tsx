import { Fragment, type ReactNode } from 'react';
import { InsertImage, InsertMaths, InsertTable, MathChip, RichTextEditor, ToolButton, toolMeta, type RichTextTool } from '../RichTextEditor';
import s from './RichTextEditorGuidelines.module.css';
import { RichTextEditorSpec } from './RichTextEditorSpec';

/* The Rich-text editor page, written from the PDF: same sections, numbers, wording and order. */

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
const Stage = ({ children, cls }: { children: ReactNode; cls?: string }) => <div className={`${s.stage} ${s.dots} ${cls ?? ''}`}>{children}</div>;
const Table = ({ head, children, card, cls }: { head: string[]; children: ReactNode; card?: boolean; cls?: string }) => (
  <div className={`${s.tableWrap} ${card ? s.tableCard : s.plain} ${cls ?? ''}`}>
    <table className={s.table}>
      <thead><tr>{head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
      <tbody>{children}</tbody>
    </table>
  </div>
);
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

const Q = 'What comes next in the series <b>3, 8, 15, 24, 35, …</b>?';
const QP = 'Type the question students will see';
const Field = (p: Partial<React.ComponentProps<typeof RichTextEditor>>) => <RichTextEditor label="Question" value={Q} {...p} />;
const chip = (latex: string) => `<span data-latex="${latex}" class="chip">${latex}</span>`;
void chip;

/* ---------- 01 Anatomy ---------- */
const parts: { title: string; body: string }[] = [
  { title: 'Label', body: '13/16 medium above the field, like Text field.' },
  { title: 'Toolbar', body: 'Slate 50 strip, 1px slate 200 under it. 32 buttons, 2 apart; groups split by a 20 divider: text · lists · inserts.' },
  { title: 'Tool button', body: '32 square, radius 8, 18 icon slate 600. On: violet 50 fill, violet 800 icon, aria-pressed.' },
  { title: 'More', body: 'Text button, opens a menu: numbered list, indent, outdent, align, superscript, subscript, link, clear formatting.' },
  { title: 'Full screen', body: 'Opens the editor over the page for long passages and code.' },
  { title: 'Content', body: '14/22, padding 14 16, min 140. Grows with the text to 400, then scrolls inside.' },
  { title: 'Helper / error', body: '12/16 below, same rules as Text field.' },
  { title: 'Word count', body: 'Optional, right. Shown when a limit applies (descriptive answers).' },
];
type Pin = { n: number; at: 'l' | 'top' | 'r'; x?: number; y: number; label: string };
/* The field is 740 wide at 1.6x, centred; x is measured from its left edge. */
const pins: Pin[] = [
  { n: 1, at: 'l', y: 83, label: '13/16 · 500' },
  { n: 2, at: 'l', y: 137, label: 'slate 50 strip' },
  { n: 6, at: 'l', y: 284, label: '14/22 · min 140' },
  { n: 7, at: 'l', y: 416, label: '12/16' },
  { n: 3, at: 'top', x: 248, y: 137, label: '32 · r8 · icon 18' },
  { n: 4, at: 'top', x: 645, y: 137, label: 'menu' },
  { n: 5, at: 'top', x: 704, y: 137, label: 'full screen' },
  { n: 8, at: 'r', x: 700, y: 416, label: '12/16 · tabular' },
];
function AnatomyFigure() {
  return (
    <div className={`${s.anatomy} ${s.dots}`}>
      <div className={s.aField}>
        <div className={s.zoom}>
          <Field forceState="focus" activeTools={['bold']} showCount helper="Students see this exactly as written"
            value={'What comes next in the series <b>3, 8, 15, 24, 35, …</b>? Use <span class="math">n² + 2n</span> for the n-th term.'} />
        </div>
      </div>
      {pins.map((p) => (
        <Fragment key={p.n}>
          {p.at === 'l' ? (
            <>
              <i className={s.aLeader} style={{ left: 82, top: p.y, right: 'calc(50% + 370px - 3px)' }} />
              <i className={s.aDot} style={{ left: 'calc(50% - 373px)', top: p.y - 3 }} />
              <span className={s.aPin} style={{ left: 58, top: p.y - 12 }}>{p.n}</span>
              <span className={s.aLabel} style={{ left: 20, top: p.y - 36 }}>{p.label}</span>
            </>
          ) : p.at === 'top' ? (
            <>
              <i className={s.aLeaderV} style={{ left: `calc(50% - 370px + ${p.x}px)`, top: 38, height: (p.y ?? 0) - 38 }} />
              <i className={s.aDot} style={{ left: `calc(50% - 373px + ${p.x}px)`, top: (p.y ?? 0) - 3 }} />
              <span className={s.aPin} style={{ left: `calc(50% - 382px + ${p.x}px)`, top: 14 }}>{p.n}</span>
              <span className={s.aLabel} style={{ left: `calc(50% - 346px + ${p.x}px)`, top: 18 }} data-n={p.n}>{p.label}</span>
            </>
          ) : (
            <>
              <i className={s.aLeader} style={{ left: `calc(50% - 370px + ${p.x}px)`, top: p.y, right: 82 }} />
              <i className={s.aDot} style={{ left: `calc(50% - 373px + ${p.x}px)`, top: p.y - 3 }} />
              <span className={s.aPin} style={{ right: 58, top: p.y - 12 }}>{p.n}</span>
              <span className={s.aLabel} style={{ right: 58, top: p.y - 36 }}>{p.label}</span>
            </>
          )}
        </Fragment>
      ))}
      <p className={s.aCaption}>Shown at 1.6× · full size, focused, Bold on. Purple = parts.</p>
    </div>
  );
}

/* ---------- 03 Field states ---------- */
const states: { name: string; note: string; field: ReactNode }[] = [
  { name: 'Empty', note: 'Placeholder in slate 500 says what goes here.', field: <Field value="" placeholder={QP} /> },
  { name: 'Hover', note: 'Border to slate 600.', field: <Field value="" placeholder={QP} forceState="hover" /> },
  { name: 'Focused', note: 'Purple 500 border + violet 200 ring. Tools reflect the text at the caret.', field: <Field forceState="focus" /> },
  { name: 'Error', note: 'Red border, message below. Shown on save, not while typing.', field: <Field value="" error="Write the question before saving" /> },
  { name: 'Disabled', note: 'Slate 100 fill, tools greyed. Helper says why.', field: <Field disabled helper="Locked: 1,240 students have attempted this" /> },
  { name: 'Read-only', note: 'No toolbar; text stays selectable.', field: <Field readOnly helper="Shared from Question Bank · view only" /> },
];

/* ---------- 04 Toolbar ---------- */
const toolStates: { name: string; show: (t: RichTextTool) => ReactNode; note: string }[] = [
  { name: 'Rest', show: (t) => <ToolButton tool={t} />, note: 'Transparent, slate 600 icon.' },
  { name: 'Hover', show: (t) => <ToolButton tool={t} state="hover" />, note: 'Slate 100 fill, slate 900 icon. Tooltip with name and shortcut after 500ms.' },
  { name: 'On', show: (t) => <ToolButton tool={t} state="on" />, note: 'Violet 50 fill, violet 800 icon. The text at the caret has this format.' },
  { name: 'Focused', show: (t) => <ToolButton tool={t} state="focus" />, note: 'Focus ring. Arrow keys move between tools (one tab stop for the toolbar).' },
  { name: 'Unavailable', show: (t) => <ToolButton tool={t} state="off" />, note: 'Slate 300 icon. E.g. Bold inside a code block.' },
];
const shortcuts: [string, string][] = [
  [toolMeta.bold.name, toolMeta.bold.shortcut], [toolMeta.italic.name, toolMeta.italic.shortcut], [toolMeta.list.name, toolMeta.list.shortcut],
  [toolMeta.maths.name, toolMeta.maths.shortcut], [toolMeta.code.name, toolMeta.code.shortcut], ['Full screen', 'Ctrl/⌘ Shift F'], ['Leave full screen', 'Esc'],
];

/* ---------- 06 Content styles ---------- */
const styles: [string, string][] = [
  ['Text', '14/22 regular, slate 900. Bold is 700, never 600.'],
  ['Lists', '20 indent, 4 between items, 8 above and below.'],
  ['Maths chip', 'Violet 50 tint, violet 800, serif italic 15. Rendered with KaTeX in the student screen.'],
  ['Inline code', 'Slate 100, radius 6, JetBrains Mono 13. Blocks get a full-width slate 50 panel.'],
  ['Table', 'Slate 300 cell lines, slate 50 header, 13/20. Scrolls sideways under 768, never shrinks text.'],
  ['Image', 'Max width 100%, radius 8, alt text shown on hover in the editor.'],
];
const styled =
  'What comes next in the series <b>3, 8, 15, 24, 35, …</b>?<ul><li>Each step adds the next odd number</li><li>Write the rule as <span class="math">n² + 2n</span></li></ul>' +
  'In code: <code>arr[i+1]</code> returns the next value.<table><tbody><tr><th>n</th><th>1</th><th>2</th><th>3</th></tr><tr><td>Term</td><td>3</td><td>8</td><td>15</td></tr></tbody></table>';

/* ---------- 09 Accessibility ---------- */
const a11y: [string, ReactNode][] = [
  ['Element', <>A contenteditable region with <Code>role=&quot;textbox&quot;</Code>, <Code>aria-multiline=&quot;true&quot;</Code>, named by the label and described by helper and error.</>],
  ['Toolbar', <><Code>role=&quot;toolbar&quot;</Code> with one tab stop; ← → move between tools, Home and End jump. Toggles use <Code>aria-pressed</Code>; More uses <Code>aria-haspopup=&quot;menu&quot;</Code>.</>],
  ['Shortcuts', <>Every tool has a shortcut, shown in its tooltip and in the <Code>aria-keyshortcuts</Code> attribute.</>],
  ['Maths', 'Each chip carries its spoken form (“n squared plus 2 n”) as its accessible name; KaTeX MathML in the student screen.'],
  ['Images', 'Alt text required on insert; decorative images marked by a checkbox, not left empty by accident.'],
  ['Contrast', 'Tool icons slate 600 on slate 50 7.2:1; on state violet 800 on violet 50 9.1:1; field border slate 500 4.76:1.'],
  ['Full screen', 'A dialog: focus moves in, Esc leaves, focus returns to the full-screen button.'],
];

/* ---------- 11 Tokens ---------- */
const tokenGroups: { group: string; rows: ReactNode[][] }[] = [
  { group: 'Container', rows: [
    ['Border / focus / error', '--rte-border · -border-focus · -border-error', '--color-border-strong · -brand · -danger', '--slate-500 · purple-500 · red-600', '#64748B'],
    ['Radius', '--rte-radius', '--radius-field', '--radius-12', '12px'],
    ['Content padding', '--rte-pad', '--space-*', '14 16 · compact 10 12', '14 16'],
    ['Min / max height', '--rte-min-h · -max-h', <>— <New /></>, '140 · 64 / 400', '140 / 400'],
  ] },
  { group: 'Toolbar', rows: [
    ['Background', '--rte-toolbar-bg', '--color-bg-canvas', '--slate-50', '#F8FAFC'],
    ['Divider', '--rte-toolbar-border', '--color-border-subtle', '--slate-200', '#E2E8F0'],
    ['Button size / radius', '--rte-tool-size · -radius', <>— <New /></>, '32 · 28 / 8', '32 · 8'],
    ['Icon', '--rte-tool-fg', '--color-text-secondary', '--slate-600', '#475569'],
    ['Hover', '--rte-tool-bg-hover', '--color-bg-hover', '--slate-100', '#F1F5F9'],
    ['On', '--rte-tool-bg-on · -fg-on', '--color-bg-brand-wash · --color-text-on-brand-wash', '--violet-50 · violet-800', '#F5F1FF'],
    ['Unavailable', '--rte-tool-fg-off', '--color-text-disabled', '--slate-300', '#CBD5E1'],
  ] },
  { group: 'Content', rows: [
    ['Body', '--rte-text', '--color-text-primary · 14/22', '--slate-900', '#0F172A'],
    ['Maths chip', '--rte-math-bg · -fg', '--color-bg-brand-wash · --color-text-on-brand-wash', '--violet-50 · 800', '#F5F1FF'],
    ['Code', '--rte-code-bg', '--color-bg-subtle', '--slate-100', '#F1F5F9'],
    ['Table lines', '--rte-table-border', '--color-border-default', '--slate-300', '#CBD5E1'],
  ] },
];

export function RichTextEditorGuidelines() {
  return (
    <div className={s.page}>
      <header className={s.hero}>
        <p className={s.eyebrow}>Design system v1.1 · 02 Components · Gateway</p>
        <h1 className={s.title}>Rich-text editor</h1>
        <div className={s.heroRow}>
          <p className={s.lead}>Where trainers write questions, instructions, explanations, options and match pairs. A field with a formatting toolbar: seven tools that students’ test screen can render (bold, italic, list, maths, code, image, table) and a More menu for the rest. Two sizes, seven field states, five button states, and the maths, image and table inserts.</p>
          <p className={s.meta}>From QB boards Q04, Q05, Q06 · 16 Dec 2026 · Proposed</p>
        </div>
      </header>

      <Section n="01" title="Anatomy" lead="Eight parts. The container follows Text field: same border, radius 12 and focus ring.">
        <AnatomyFigure />
        <ol className={s.legend4}>
          {parts.map((p, i) => <li key={p.title}><span className={s.pnumLight}>{i + 1}</span><div><h3>{p.title}</h3><p>{p.body}</p></div></li>)}
        </ol>
      </Section>

      <Section n="02" title="Sizes" lead="Two sizes. Compact keeps long option lists calm: one quiet field until a trainer works in it.">
        <div className={s.cards2}>
          <div className={s.sizeCard}>
            <Stage cls={s.sizeStage}><Field value="What comes next in the series <b>3, 8, 15, 24, 35, …</b>?" /></Stage>
            <h3>Full · toolbar 44, content min 140</h3>
            <p>Question text, instruction, explanation, descriptive model answer. All seven tools.</p>
          </div>
          <div className={s.sizeCard}>
            <Stage cls={s.sizeStage}><RichTextEditor label="Option A" size="compact" value="2 × 4 + 7 = <b>15</b>" forceState="focus" forceToolbar /></Stage>
            <h3>Compact · toolbar 36, content min 64</h3>
            <p>Answer options, match pairs, blank hints. Toolbar shows only while focused; no image or table.</p>
          </div>
        </div>
      </Section>

      <Section n="03" title="Field states" lead="Six states for the field. Only focus and error change the border colour.">
        <div className={s.cards3}>
          {states.map((z) => (
            <div key={z.name} className={s.sizeCard}>
              <Stage cls={s.stateStage}><div className={s.stateZoom}>{z.field}</div></Stage>
              <h3>{z.name}</h3>
              <p>{z.note}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section n="04" title="Toolbar" lead="Five button states, and the shortcuts each tool shows in its tooltip.">
        <div className={s.toolGrid}>
          <Table head={['State', 'Preview', 'What changes']}>
            {toolStates.map((r) => (
              <tr key={r.name}>
                <td className={s.strong}>{r.name}</td>
                <td><span className={s.prevRow}>{(['bold', 'maths', 'table'] as RichTextTool[]).map((t) => <Fragment key={t}>{r.show(t)}</Fragment>)}</span></td>
                <td>{r.note}</td>
              </tr>
            ))}
          </Table>
          <Table head={['Tool', 'Shortcut']}>
            {shortcuts.map(([t, k]) => <tr key={t}><td>{t}</td><td className={s.mono}>{k}</td></tr>)}
          </Table>
        </div>
      </Section>

      <Section n="05" title="Inserts" lead="Maths, image and table open a popover (29) under their button; code wraps the selection or starts a block.">
        <div className={s.cards3}>
          <div className={s.sizeCard}>
            <Stage cls={s.insStage}><InsertMaths latex="n^2 + 2n" forceFocus /></Stage>
            <h3>Maths</h3>
            <p>LaTeX with a live preview; inserted as a tinted chip. Click a chip to edit it.</p>
          </div>
          <div className={s.sizeCard}>
            <Stage cls={s.insStage}><InsertImage alt="Bar chart of sales by quarter" forceFocus /></Stage>
            <h3>Image</h3>
            <p>Uses the File drop zone (42). Alt text is required before Insert is enabled.</p>
          </div>
          <div className={s.sizeCard}>
            <Stage cls={s.insStage}><InsertTable rows={2} cols={3} /></Stage>
            <h3>Table</h3>
            <p>Pick a size on the grid (up to 6 × 8); header row on by default. Tab moves between cells.</p>
          </div>
        </div>
      </Section>

      <Section n="06" title="Content styles" lead="What formatted text looks like inside the editor, and the same in the student test screen.">
        <div className={s.styleRow}>
          <Stage cls={s.styleStage}><Field value={styled} /></Stage>
          <Table head={['Element', 'Style']} cls={s.styleTable}>
            {styles.map(([e, d]) => <tr key={e}><td className={s.strong}>{e}</td><td>{d}</td></tr>)}
          </Table>
        </div>
      </Section>

      <Section n="07" title="In context" lead="Two places the editor appears on the Question Bank boards.">
        <div className={s.cards2}>
          <div className={s.sizeCard}>
            <Stage cls={s.ctxStage}>
              <div className={s.ctxCol}>
                <Field />
                {[['A', '46', false], ['B', '48', true], ['C', '50', false]].map(([k, v, f]) => (
                  <div key={String(k)} className={s.optRow}>
                    <span className={s.optKey} data-on={f ? '' : undefined}>{k}</span>
                    <RichTextEditor label={`Option ${k}`} size="compact" value={String(v)} forceState={f ? 'focus' : undefined} forceToolbar={!!f} className={s.optField} />
                  </div>
                ))}
              </div>
            </Stage>
            <h3>Add questions · MCQ · Q04</h3>
            <p>Full editor for the question, compact ones for options. Only the focused option shows its toolbar.</p>
          </div>
          <div className={s.sizeCard}>
            <Stage cls={s.ctxStage}>
              <div className={s.ctxCol}>
                <RichTextEditor label="Model answer" forceState="focus" wordLimit={150} helper="Graders compare answers to this"
                  value="Recursion is when a function calls itself with a smaller input until it reaches a base case…" />
              </div>
            </Stage>
            <h3>Descriptive · model answer · Q05</h3>
            <p>Full editor with a word count; the limit is set in scoring.</p>
          </div>
        </div>
      </Section>

      <Section n="08" title="Usage guidelines" lead="Two do/don’t pairs.">
        <div className={s.usageGrid2}>
          <Usage ok note="Compact options with no toolbar until focused.">
            <div className={s.uCol}>{['46', '48', '50'].map((v) => <RichTextEditor key={v} label={`Option ${v}`} size="compact" value={v} className={s.hideLabel} />)}</div>
          </Usage>
          <Usage ok={false} note="A full toolbar on every option: the list turns into chrome.">
            <div className={s.uCol}>{['46', '48'].map((v) => <RichTextEditor key={v} label={`Option ${v}`} size="compact" value={v} forceToolbar className={s.hideLabel} />)}</div>
          </Usage>
          <Usage ok note="Maths as a maths chip, so it renders the same for students.">
            <div className={s.uCol}><Field value={'Find the value of <span class="math">n² + 2n</span> when n = 3.'} /></div>
          </Usage>
          <Usage ok={false} note="Maths typed as plain text with ^ and *.">
            <div className={s.uCol}><Field value="Find the value of n^2 + 2n when n = 3." /></div>
          </Usage>
        </div>
      </Section>

      <Section n="09" title="Accessibility" lead="Keyboard, screen reader and content.">
        <Table head={['Topic', 'Rule']} card>
          {a11y.map(([t, r]) => <tr key={t}><td className={s.strong}>{t}</td><td>{r}</td></tr>)}
        </Table>
      </Section>

      <Section n="10" title="Against Gateway foundations" lead="Where the QB boards differ, and what this spec settles.">
        <div className={s.cards2n}>
          <Note title="24px icons with a 16 gap">The QB toolbar uses 24 icons in 32 buttons with 16 between them. Gateway: 18 icons, 2 apart, grouped by dividers, so the strip is shorter and reads as groups.</Note>
          <Note title="More menu offers Font and Text size">Those break the type scale and won’t render the same in the student screen. Remove them; More keeps numbered list, indent, align, super/subscript, link, clear formatting.</Note>
          <Note title="Border slate 300">The QB editors use slate 300 (1.48:1). Fields need 3:1, so the editor follows Text field (41): slate 500.</Note>
          <Note title="600 weight on More and labels">Uses 500, by the three-weight rule.</Note>
          <Note title="No toolbar on options today">Q04 option rows are plain inputs, so options can’t hold maths or code. Compact editors fix that; product to confirm options may be formatted.</Note>
        </div>
      </Section>

      <Section n="11" title="Tokens" lead="Component → semantic → primitive.">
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
        <p className={s.foot}>Story IDs when built: <Code>gateway-components-rich-text-editor--guidelines</Code>, <Code>--playground</Code>. Props: <Code>size</Code> (full · compact), <Code>tools</Code>, <Code>label</Code>, <Code>helper</Code>, <Code>error</Code>, <Code>wordLimit</Code>, <Code>disabled</Code>, <Code>readOnly</Code>, <Code>value</Code> (HTML or JSON). Inventory row A-T28.</p>
      </Section>
      <Section n="12" title="Spec for code" lead="Machine-readable version of this page. Engineers and code assistants read this first: where the source is, copy-paste code, and every prop."><RichTextEditorSpec /></Section>
    </div>
  );
}
void MathChip;
