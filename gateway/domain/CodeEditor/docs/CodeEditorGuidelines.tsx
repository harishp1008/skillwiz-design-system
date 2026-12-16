import { Fragment, type ReactNode } from 'react';
import { CodeEditor, type CodeEditorProps } from '../CodeEditor';
import s from './CodeEditorGuidelines.module.css';
import { CodeEditorSpec } from './CodeEditorSpec';

/* The Code editor page, written from the PDF: same sections, numbers, wording and order. */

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
const Stage = ({ children, cls }: { children: ReactNode; cls?: string }) => <div className={`${s.stage} ${s.dots} ${s.cardsStage} ${cls ?? ''}`}>{children}</div>;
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

const PY = 'def nth_term(n):\n    # gaps grow by 2: 2, 4, 6, 8 …\n    return n * (n + 1)\n\nprint(nth_term(5))';
const PY3 = 'def nth_term(n):\n    # gaps grow by 2: 2, 4, 6, 8 …\n    return n * (n + 1)';
const STARTER = 'def nth_term(n):\n    # write your code here\n    pass';
const C_FULL = '#include <stdio.h>\n\nint main() {\n    int n, sum = 0;\n    scanf("%d", &n);\n    for (int i = 0; i < n; i++) {\n        int x; scanf("%d", &x);';
const C_Q8 = `${C_FULL}\n        if (x % 2 == 0) sum += x;\n    }\n    printf("%d", sum);`;
const C_ERR = '        int x; scanf("%d", &x);\n        if (x % 2 == 0) sum += x\n    }';
const AUTHOR_LANGS = [{ id: 'python', label: 'Python', result: 'pass' as const }, { id: 'java', label: 'Java', result: 'none' as const }];
const C_LANG = [{ id: 'c', label: 'C · GCC 11' }];

type Ed = Partial<CodeEditorProps>;
const Author = (p: Ed) => (
  <div className={s.edW}>
    <CodeEditor variant="author" languages={AUTHOR_LANGS} defaultValue={{ python: PY, java: '' }} status="Python passes 6/6 · Java not written yet" caret={{ line: 3, col: 23 }} {...p} />
  </div>
);
const Student = (p: Ed) => (
  <div className={s.edWs}>
    <CodeEditor variant="student" languages={C_LANG} defaultValue={{ c: C_FULL }} starter={{ c: C_FULL }} status="Saved" caret={{ line: 5, col: 22 }} {...p} />
  </div>
);
const Mini = (p: Ed) => (
  <div className={s.edWs}>
    <CodeEditor variant="author" languages={[{ id: 'python', label: 'Python', result: 'pass' }]} defaultValue={{ python: PY3 }} minHeight={96} {...p} />
  </div>
);

/* ---------- 01 Anatomy ---------- */
const parts = [
  { title: 'Header', body: 'Author: a tab per language with a status dot, Copy from, full screen. Student: language picker, reset, Run code. 40–48 tall.' },
  { title: 'Language tab', body: '13/20; active is 700 violet 800 with a 2px purple 500 underline. Dot: green passes, red fails, grey not written.' },
  { title: 'Gutter', body: '44 wide, line numbers 13/20 slate 500, right-aligned. The current line’s number turns slate 900; an error adds a red dot.' },
  { title: 'Code', body: 'JetBrains Mono 13/20 on white. The current line gets slate 100. Syntax colours below.' },
  { title: 'Status bar', body: '28 tall, slate 50. Left: Ln, Col, indent. Right: one line about the code (passes, saved, errors).' },
  { title: 'Copy from', body: 'Author only: copies another language’s solution as a starting point.' },
];
type Pin = { n: number; side: 'l' | 'r'; y: number; label: string };
/* The editor is 560 wide at 1.5x, centred, starting 50px from the top. */
const pins: Pin[] = [
  { n: 1, side: 'l', y: 64, label: '40 · white' },
  { n: 2, side: 'l', y: 120, label: '13/20 · 700 · 2px underline' },
  { n: 3, side: 'l', y: 165, label: '44 · slate 500' },
  { n: 4, side: 'r', y: 225, label: 'Mono 13/20 · line slate 100' },
  { n: 5, side: 'l', y: 312, label: '28 · slate 50' },
  { n: 6, side: 'r', y: 80, label: 'author only' },
];
function AnatomyFigure() {
  return (
    <div className={`${s.anatomy} ${s.dots}`}>
      <div className={s.aField}>
        <div className={s.zoomCE}>
          <div className={s.edW}><CodeEditor variant="author" languages={AUTHOR_LANGS} defaultValue={{ python: PY, java: '' }} status="Python passes 6/6 · Java not written yet" caret={{ line: 3, col: 23 }} forceState="focus" minHeight={120} /></div>
        </div>
      </div>
      {pins.map((p) => (
        <Fragment key={p.n}>
          {p.side === 'l' ? (
            <>
              <i className={s.aLeader} style={{ left: 40, top: p.y, right: 'calc(50% + 335px)' }} />
              <span className={s.aPin} style={{ left: 16, top: p.y - 12 }}>{p.n}</span>
              <span className={`${s.aLabel} ${p.n === 2 ? s.aLabel2 : ''}`} style={{ left: 49, top: p.y - (p.n === 2 ? 36 : 20) }}>{p.label}</span>
            </>
          ) : (
            <>
              <i className={s.aLeader} style={{ right: 40, top: p.y, left: 'calc(50% + 335px)' }} />
              <span className={s.aPin} style={{ right: 16, top: p.y - 12 }}>{p.n}</span>
              <span className={s.aLabel} style={{ right: 49, top: p.y - 20 }}>{p.label}</span>
            </>
          )}
        </Fragment>
      ))}
      <p className={s.aCaption}>Shown at 1.5× · author variant, focused on line 3. Purple = parts.</p>
    </div>
  );
}

/* ---------- 03 Syntax ---------- */
const syntax: { name: string; ex: ReactNode; colour: string; ratio: string; token: string }[] = [
  { name: 'Keyword', ex: 'def return for if int', colour: 'violet 800 · 500', ratio: '9.1:1', token: 'syntax-keyword' },
  { name: 'Function', ex: 'nth_term printf', colour: 'blue 700', ratio: '6.7:1', token: 'syntax-function' },
  { name: 'String', ex: '"%d"', colour: 'green 700', ratio: '5.2:1', token: 'syntax-string' },
  { name: 'Number', ex: '0 1 2 5', colour: 'amber 700', ratio: '4.7:1', token: 'syntax-number' },
  { name: 'Comment', ex: '# write your code here', colour: 'slate 500 italic', ratio: '4.8:1', token: 'syntax-comment' },
  { name: 'Plain', ex: 'n, sum, x', colour: 'slate 900', ratio: '17.9:1', token: 'text' },
];

/* ---------- 05 Behaviour ---------- */
const behaviour: [string, string][] = [
  ['Indent', 'Tab inserts the language’s indent (4 spaces for Python, Java, C). Shift Tab outdents. Enter keeps the indent and adds one after : or {.'],
  ['Leaving the editor', 'Esc, then Tab moves focus out. The status bar shows “Esc then Tab to leave” on first focus, so keyboard users are never trapped.'],
  ['Brackets', 'Closing bracket and quote typed for you; matching bracket outlined at the caret.'],
  ['Shortcuts', 'Ctrl/⌘ ↵ run · Ctrl/⌘ / comment · Ctrl/⌘ Z undo · Ctrl/⌘ F find · Ctrl/⌘ Shift F full screen.'],
  ['Switching language', 'Each language keeps its own code. Switching never clears; Reset returns only the current language to its starter.'],
  ['Saving', 'Autosaved as you type; the status bar says “Saved” or “Saving…”. Nothing is lost on refresh.'],
  ['Autocomplete', 'Off in tests by default (proposal; product to confirm). On for trainers.'],
  ['Height', 'Min 240, grows to 480, then scrolls inside. Full screen fills the viewport with the console below.'],
];

/* ---------- 08 Accessibility ---------- */
const a11y: [string, ReactNode][] = [
  ['Element', <>A code editor library with accessibility on (CodeMirror 6): <Code>role=&quot;textbox&quot;</Code>, <Code>aria-multiline</Code>, named “Code, Python”.</>],
  ['No keyboard trap', 'Tab indents, so Esc then Tab leaves. Said in the status bar and in the field’s description.'],
  ['Line numbers', 'Not read aloud; Ctrl/⌘ G “Go to line” and the status bar give position.'],
  ['Errors', 'Announced politely with the line number; Go to line moves the caret there.'],
  ['Tabs', 'Language tabs follow Tabs (34): arrow keys move, the dot’s meaning is in the tab’s name (“Java, not written”).'],
  ['Contrast', 'Every syntax colour ≥ 4.5:1 on white; line numbers slate 500 4.8:1; selection violet 100 keeps text at full contrast.'],
  ['Zoom', 'Respects browser zoom; Ctrl/⌘ + and − change only the editor font in full screen (13 to 18).'],
];

/* ---------- 10 Tokens ---------- */
const tokenGroups: { group: string; rows: ReactNode[][] }[] = [
  { group: 'Frame', rows: [
    ['Border / focus', '--code-border · -border-focus', '--color-border-default · --color-border-brand', '--slate-300 · purple-500', '#CBD5E1'],
    ['Radius', '--code-radius', '--radius-field', '--radius-12', '12px'],
    ['Header / status bg', '--code-header-bg · -status-bg', '--color-bg-surface · --color-bg-canvas', '--slate-0 · 50', '#F8FAFC'],
  ] },
  { group: 'Code', rows: [
    ['Font', '--code-font', '--font-family-mono', 'JetBrains Mono 13/20', '13/20'],
    ['Background · read-only', '--code-bg · -bg-readonly', '--color-bg-surface · --color-bg-canvas', '--slate-0 · 50', '#FFFFFF'],
    ['Current line', '--code-line-active', '--color-bg-subtle', '--slate-100', '#F1F5F9'],
    ['Selection', '--code-selection', <>--color-bg-brand-wash-strong <New /></>, '--violet-100', '#DEDAFF'],
    ['Line numbers', '--code-gutter-fg', '--color-text-muted', '--slate-500', '#64748B'],
    ['Error line · marker', '--code-error-bg · -error-fg', '--color-bg-danger · --color-text-danger', '--red-50 · red-600', '#FEF2F2'],
  ] },
  { group: 'Syntax', rows: [
    ['Keyword', <>--syntax-keyword <New /></>, '—', '--violet-800', '#3A23B3'],
    ['Function', <>--syntax-function <New /></>, '—', '--blue-700 (proposal)', '#1D4ED8'],
    ['String', <>--syntax-string <New /></>, '—', '--green-700', '#047857'],
    ['Number', <>--syntax-number <New /></>, '—', '--amber-700', '#B45309'],
    ['Comment', <>--syntax-comment <New /></>, '—', '--slate-500', '#64748B'],
  ] },
  { group: 'Tabs', rows: [
    ['Status dot', '--code-dot-pass · -fail · -none', '--color-success · -danger · --color-border-default', '--green-600 · red-600 · slate-300', '#16A34A'],
  ] },
];

export function CodeEditorGuidelines() {
  return (
    <div className={s.page}>
      <header className={s.hero}>
        <p className={s.eyebrow}>Design system v1.1 · 02 Components · Gateway</p>
        <h1 className={s.title}>Code editor</h1>
        <div className={s.heroRow}>
          <p className={s.lead}>Where code is written and read: trainers write reference solutions and starter templates in the Question Bank, students answer coding questions in the test screen. A light editor with line numbers, syntax colours and a status bar; a header that holds language tabs (author) or a language picker and Run code (student). Results live in the Code console (A-T30) underneath.</p>
          <p className={s.meta}>From QB boards Q05, Q07, Q08 · 16 Dec 2026 · Proposed</p>
        </div>
      </header>

      <Section n="01" title="Anatomy" lead="Six parts. The frame matches the other fields: 1px border, radius 12, purple border and ring on focus.">
        <AnatomyFigure />
        <ol className={s.legend3}>
          {parts.map((p, i) => <li key={p.title}><span className={s.pnumLight}>{i + 1}</span><div><h3>{p.title}</h3><p>{p.body}</p></div></li>)}
        </ol>
      </Section>

      <Section n="02" title="Variants" lead="Three variants share the frame, gutter and status bar.">
        <div className={s.cards3x}>
          <div className={s.sizeCard}>
            <Stage><Mini caret={{ line: 3, col: 23 }} status="Python passes 6/6" languages={[{ id: 'python', label: 'Python', result: 'pass' }, { id: 'java', label: 'Java', result: 'none' }]} /></Stage>
            <h3>Author · language tabs</h3>
            <p>Question Bank solution and starter template. One tab per language picked; dots show which pass (Q07 option B).</p>
          </div>
          <div className={s.sizeCard}>
            <Stage><Student minHeight={96} /></Stage>
            <h3>Student · picker and Run</h3>
            <p>Student coding question. Language picker, reset to starter, Run code with Ctrl ↵.</p>
          </div>
          <div className={s.sizeCard}>
            <Stage>
              <div className={s.edWs}>
                <CodeEditor variant="readOnly" languages={[{ id: 'python', label: 'Python' }]} defaultValue={{ python: PY3 }} statusLeft="Python" status="View only" minHeight={96} />
              </div>
            </Stage>
            <h3>Read-only</h3>
            <p>Viewing a submission or the starter a student will see. No caret, selectable, slate 50 background.</p>
          </div>
        </div>
      </Section>

      <Section n="03" title="Syntax colours" lead="Six colours on white, each at least 4.5:1, so code reads the same in the editor and the student screen. One theme, light; no dark code box.">
        <div className={`${s.tableWrap} ${s.plain}`}>
          <table className={`${s.table} ${s.cmpTable}`}>
            <thead><tr>{['Token', 'Example', 'Colour', 'Contrast'].map((h) => <th key={h}>{h}</th>)}</tr></thead>
            <tbody>
              {syntax.map((r) => (
                <tr key={r.name}>
                  <td className={s.strong}>{r.name}</td>
                  <td><span className={s.mono} style={{ color: `var(--gw-code-${r.token})`, fontWeight: r.name === 'Keyword' ? 500 : undefined, fontStyle: r.name === 'Comment' ? 'italic' : undefined }}>{r.ex}</span></td>
                  <td>{r.colour}</td>
                  <td>{r.ratio}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section n="04" title="States" lead="Six states for the code area. Results states (running, passed, failed) belong to the Code console.">
        <div className={s.cards3x}>
          <div className={s.sizeCard}><Stage><Mini variant="readOnly" languages={[{ id: 'python', label: 'Python' }]} /></Stage><h3>Default</h3><p>Slate 300 frame at rest (the code area, not a form field).</p></div>
          <div className={s.sizeCard}><Stage><Mini forceState="focus" caret={{ line: 3, col: 23 }} /></Stage><h3>Focused</h3><p>Purple 500 border + violet 200 ring; current line highlighted.</p></div>
          <div className={s.sizeCard}><Stage><Mini defaultValue={{ python: STARTER }} caret={{ line: 2, col: 5 }} status="Starter template" /></Stage><h3>Starter code</h3><p>Comment marks where to write. Reset brings it back.</p></div>
          <div className={s.sizeCard}><Stage><Mini forceState="focus" selection={{ line: 3, from: 4, to: 22 }} /></Stage><h3>Selection</h3><p>Violet 100 behind selected text.</p></div>
          <div className={s.sizeCard}>
            <Stage>
              <div className={s.edWs}>
                <CodeEditor variant="student" languages={C_LANG} defaultValue={{ c: C_ERR }} startLine={7} errors={[{ line: 8, message: 'expected ; before }' }]} caret={{ line: 8, col: 30 }} status="1 compile error" minHeight={96} />
              </div>
            </Stage>
            <h3>Error on a line</h3><p>Red dot in the gutter, red line tint, wavy underline, message under the line.</p>
          </div>
          <div className={s.sizeCard}><Stage><Mini disabled statusLeft="Time is up" status="Submitted" /></Stage><h3>Disabled</h3><p>Slate 50, code greyed. Status says why.</p></div>
        </div>
      </Section>

      <Section n="05" title="Behaviour" lead="Editing rules, for authors and students alike.">
        <div className={`${s.tableWrap} ${s.plain}`}>
          <table className={s.table}>
            <thead><tr><th>Rule</th><th>Detail</th></tr></thead>
            <tbody>{behaviour.map(([t, r]) => <tr key={t}><td className={s.strong}>{t}</td><td>{r}</td></tr>)}</tbody>
          </table>
        </div>
      </Section>

      <Section n="06" title="In context" lead="The trainer’s solution in Add questions, and the student’s answer in the test screen.">
        <div className={s.cards2}>
          <div className={s.sizeCard}>
            <Stage>
              <div className={s.ctxPanel}>
                <h4>Solution</h4>
                <p>One reference solution per language. Each must pass every test case.</p>
                <Author minHeight={120} />
              </div>
            </Stage>
            <h3>Solution · Add questions Q05 / Q07</h3>
            <p>Author variant with tabs and status dots.</p>
          </div>
          <div className={s.sizeCard}>
            <Stage>
              <div className={s.ctxRow}>
                <div className={s.ctxQ}><p>QUESTION 9 OF 12</p><h4>Sum of even numbers</h4><p>Read n, then n integers. Print the sum of the even ones.</p></div>
                <Student defaultValue={{ c: C_Q8 }} minHeight={160} />
              </div>
            </Stage>
            <h3>Coding question · student Q08</h3>
            <p>Student variant beside the question; the console sits below (A-T30).</p>
          </div>
        </div>
      </Section>

      <Section n="07" title="Usage guidelines" lead="Two do/don’t pairs.">
        <div className={s.usageGrid2}>
          <Usage ok note="Light editor with a tab per language and a pass dot: authors see what students will see."><Mini status="Python passes 6/6" /></Usage>
          <Usage ok={false} note="A dark code box with one language label (Q07 option A): no status, no tabs, and it looks nothing like the test screen.">
            <div className={s.badBox}><b>Python</b><pre>{'def nth_term(n):\n    return n * (n + 1)'}</pre></div>
          </Usage>
          <Usage ok note="Errors pinned to their line, in words.">
            <div className={s.edWs}><CodeEditor variant="student" languages={C_LANG} defaultValue={{ c: C_ERR }} startLine={7} errors={[{ line: 8, message: 'expected ; before }' }]} caret={{ line: 8, col: 30 }} status="1 compile error" minHeight={96} /></div>
          </Usage>
          <Usage ok={false} note="Only a raw compiler log, away from the code.">
            <div className={s.edWs}>
              <CodeEditor variant="student" languages={C_LANG} defaultValue={{ c: C_ERR }} startLine={7} caret={{ line: 8, col: 1 }} status="" minHeight={96} />
              <p className={s.rawLog}>main.c:8:30: error: expected &apos;;&apos; before &apos;{'}'}&apos; token</p>
            </div>
          </Usage>
        </div>
      </Section>

      <Section n="08" title="Accessibility" lead="Keyboard, screen reader and contrast.">
        <div className={`${s.tableWrap} ${s.plain}`}>
          <table className={s.table}>
            <thead><tr><th>Topic</th><th>Rule</th></tr></thead>
            <tbody>{a11y.map(([t, r]) => <tr key={t}><td className={s.strong}>{t}</td><td>{r}</td></tr>)}</tbody>
          </table>
        </div>
      </Section>

      <Section n="09" title="Against Gateway foundations" lead="Where the QB boards differ.">
        <div className={s.cards2n}>
          <Note title="Dark and light editors">Q05 shows a dark solution box; Q08 and Q07 B–D are light. One light theme everywhere, matching the student screen.</Note>
          <Note title="Blue for functions">Blue 700 (#1D4ED8) is outside the Gateway palette; proposed as the only syntax exception. Alternative: functions in slate 900, 500 weight.</Note>
          <Note title="Radius 8, no focus ring">QB editors use radius 8 and no focus state. Gateway: radius 12, purple border + violet 200 ring like the other fields.</Note>
          <Note title="Mono font">JetBrains Mono is already the Student file’s --font-family-mono; the QB boards also use Menlo and Courier. One font.</Note>
          <Note title="Option C or D on Q07">This spec assumes option B (tabs) with C’s Check solution in the console. Option D (solution + starter side by side) needs 900+ px and is left open.</Note>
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
        <p className={s.foot}>Story IDs when built: <Code>gateway-components-code-editor--guidelines</Code>, <Code>--playground</Code>. Props: <Code>variant</Code> (author · student · readOnly), <Code>languages</Code>, <Code>value</Code> (per language), <Code>starter</Code>, <Code>onRun</Code>, <Code>status</Code>, <Code>errors</Code> (line, message), <Code>autocomplete</Code>, <Code>disabled</Code>. Inventory row A-T29.</p>
      </Section>
      <Section n="11" title="Spec for code" lead="Machine-readable version of this page. Engineers and code assistants read this first: where the source is, copy-paste code, and every prop."><CodeEditorSpec /></Section>
    </div>
  );
}
