import { Fragment, useEffect, useState, type ComponentProps, type ReactNode } from 'react';
import { Button } from '../../Button';
import { FileDropZone, FileRow, type FileDropZoneProps } from '../FileDropZone';
import s from './FileDropZoneGuidelines.module.css';
import { FileDropZoneSpec } from './FileDropZoneSpec';

/* The File drop zone page, written from the PDF: same sections, numbers, wording and order. */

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

const ACCEPT = '.xls,.xlsx,.docx,.zip,.gz';
const L_HELPER = 'xls, xlsx, docx, zip or gzip · up to 20 MB';
const TPL = [{ label: 'Excel', href: '#' }, { label: 'Word', href: '#' }];
const Zone = (p: Partial<FileDropZoneProps>) => (
  <FileDropZone accept={ACCEPT} maxSize={20 * 1024 * 1024} helper={L_HELPER} onFiles={noop} {...p} />
);
const AudioZone = (p: Partial<FileDropZoneProps>) => (
  <FileDropZone size="sm" title="Add an audio clip, or browse" accept=".mp3,.wav,.m4a" maxSize={10 * 1024 * 1024} helper="mp3, wav or m4a · up to 10 MB" onFiles={noop} {...p} />
);
const XRow = (p: Partial<ComponentProps<typeof FileRow>>) => (
  <FileRow name="number-series-set-3.xlsx" status="ready" size="48 KB" onReplace={noop} onRemove={noop} {...p} />
);

/* ---------- 01 Anatomy ---------- */
const parts: { title: string; body: string }[] = [
  { title: 'Zone', body: 'The whole area is one button: 1.5px dashed slate 400, radius 16, slate 50 fill, min 168 tall. Drop target and click target are the same.' },
  { title: 'Icon', body: '44 circle, violet 50 with a purple 500 upload icon (20). Fills purple while a file is dragged over.' },
  { title: 'Title', body: '14/20 medium. “Drag and drop your file, or browse”; browse is a purple 500 link, the keyboard path.' },
  { title: 'Limits', body: '12/16 slate 600: formats and maximum size, in the words people use (“up to 20 MB”).' },
  { title: 'Template links', body: 'Optional. Only where a file must follow a format (question uploads).' },
  { title: 'File row', body: 'Replaces the zone once a file is picked: type badge 40, name 14/20 medium, size and status 12/16, Replace and remove.' },
];
type Pin = { n: number; side: 'l' | 'r'; y: number; dx: number; label: string };
/* The zone is 600 wide at 1.5x, centred. dx is how far in from its left (l) or right (r) edge the dot sits. */
const pins: Pin[] = [
  { n: 1, side: 'l', y: 56, dx: 0, label: '1.5 dashed slate 400 · r16' },
  { n: 3, side: 'l', y: 179, dx: 120, label: '14/20 · 500' },
  { n: 5, side: 'l', y: 254, dx: 157, label: '12/16 · links' },
  { n: 6, side: 'l', y: 392, dx: 0, label: 'r12 · badge 40 · 12 14' },
  { n: 2, side: 'r', y: 119, dx: 267, label: '44 · violet 50 · icon 20' },
  { n: 4, side: 'r', y: 218, dx: 116, label: '12/16 · slate 600' },
];
function AnatomyFigure() {
  return (
    <div className={`${s.anatomy} ${s.dots}`}>
      <div className={s.aField}>
        <div className={s.zoom}>
          <Zone templates={TPL} />
          <div className={s.zoomGap}><XRow /></div>
        </div>
      </div>
      {pins.map((p) => (
        <Fragment key={p.n}>
          {p.side === 'l' ? (
            <>
              <i className={s.aLeader} style={{ left: 82, top: p.y, right: `calc(50% + ${300 - p.dx}px)` }} />
              <i className={s.aDot} style={{ left: `calc(50% - ${300 - p.dx + 3}px)`, top: p.y - 3 }} />
              <span className={s.aPin} style={{ left: 58, top: p.y - 12 }}>{p.n}</span>
              <span className={s.aLabel} style={{ left: 91, top: p.y - 20 }}>{p.label}</span>
            </>
          ) : (
            <>
              <i className={s.aLeader} style={{ left: `calc(50% + ${300 - p.dx}px)`, top: p.y, right: 82 }} />
              <i className={s.aDot} style={{ left: `calc(50% + ${300 - p.dx - 3}px)`, top: p.y - 3 }} />
              <span className={s.aPin} style={{ right: 58, top: p.y - 12 }}>{p.n}</span>
              <span className={s.aLabel} style={{ right: 91, top: p.y - 20 }}>{p.label}</span>
            </>
          )}
        </Fragment>
      ))}
      <p className={s.aCaption}>Shown at 1.5× · L zone, idle, with the file row it turns into below. Purple = parts.</p>
    </div>
  );
}

/* ---------- 03 Zone states ---------- */
const zoneStates: { name: string; note: string; zone: ReactNode }[] = [
  { name: 'Idle', note: 'Dashed slate 400 on slate 50.', zone: <Zone /> },
  { name: 'Hover', note: 'Purple 500 dashed, violet 50 fill. Pointer only.', zone: <Zone forceState="hover" /> },
  { name: 'Focused', note: '2px white gap + 2px purple 500 ring (focus-shadow).', zone: <Zone forceState="focus" /> },
  { name: 'Dragging a file over', note: 'Solid purple 500, filled icon, title “Drop to upload” and the file name.', zone: <Zone forceState="drag" dragFileName="number-series-set-3.xlsx" /> },
  { name: 'Dragging a wrong file', note: 'Solid red, “can’t be added”, says what is allowed. Dropping does nothing.', zone: <Zone forceState="reject" rejectHelper="Use xls, xlsx, docx, zip or gzip" /> },
  { name: 'Disabled', note: 'Slate 200 border, slate 400 text. Says why.', zone: <Zone disabled helper="Uploads are off while a check is running" /> },
];

/* ---------- 04 File row states ---------- */
const rowStates: { name: string; row: ReactNode; note: string }[] = [
  { name: 'Ready', row: <XRow />, note: 'Picked, not yet sent. Replace opens the picker again; × goes back to the zone.' },
  { name: 'Uploading', row: <XRow status="uploading" progress={64} onCancel={noop} />, note: 'Purple 500 bar, % in the status. Cancel stops it and returns to the zone.' },
  { name: 'Uploaded', row: <XRow status="done" />, note: 'Green check and “uploaded”. Remove still available.' },
  { name: 'Failed', row: <XRow status="error" error="Upload failed · check your connection" onRetry={noop} />, note: 'Red border, icon + reason. Try again keeps the file.' },
  { name: 'Too large', row: <FileRow name="all-units-2026.zip" status="error" error="34 MB · files can be up to 20 MB" onReplace={noop} onRemove={noop} />, note: 'Reason names the limit. Replace instead of Try again.' },
  { name: 'Audio · ready', row: <FileRow name="blank-1-number-series.mp3" status="ready" size="1.2 MB · 0:42" hideStatus onReplace={noop} onRemove={noop} />, note: 'Audio shows its length; a play button can sit before Replace.' },
];

/* ---------- 05 Behaviour ---------- */
const steps: [string, string][] = [
  ['Choose', 'Zone, idle'],
  ['File added', 'File row · ready'],
  ['Upload and check', 'Row · uploading, then the check step'],
  ['Review', 'Errors per row, nothing added until confirmed'],
];
const rules: [string, string][] = [
  ['Check early', 'Type and size are checked the moment a file is dropped or picked, before any upload. Content (answers, duplicates) is checked after, in its own step (A-D23 Upload check).'],
  ['One file or many', 'Question uploads take one file (zip for many). If a zone takes several, rows stack under it 8 apart and the zone stays.'],
  ['Where it goes', 'Say the destination above the zone (“Adding to Quantitative Aptitude › Number Series · Change”), not inside it.'],
  ['Leaving mid-upload', 'Closing the dialog while uploading asks to confirm; nothing partial is kept.'],
];

/* ---------- 05 Motion ---------- */
type Demo = { step: 'zone' | 'uploading' | 'done' | 'error'; name: string; pct: number; fails: boolean };
const START: Demo = { step: 'zone', name: 'number-series-set-3.xlsx', pct: 0, fails: false };

/** The whole flow with a pretend upload. Nothing leaves the page. */
function MotionDemo() {
  const [d, setD] = useState(START);
  useEffect(() => {
    if (d.step !== 'uploading') return;
    const t = window.setTimeout(() => {
      const pct = Math.min(100, d.pct + 20);
      setD(d.fails && pct > 60 ? { ...d, step: 'error' } : pct === 100 ? { ...d, pct, step: 'done' } : { ...d, pct });
    }, 500);
    return () => window.clearTimeout(t);
  }, [d]);
  const send = (name = START.name, fails = false) => setD({ step: 'uploading', name, pct: 0, fails });
  return (
    <div className={s.sizeCard}>
      <Stage cls={s.sizeStage}>
        <div className={s.sizeL}>
          {d.step === 'zone'
            ? <Zone onFiles={(files) => { if (files[0]) send(files[0].name); }} />
            : <FileRow name={d.name} status={d.step} size="48 KB" progress={d.pct} error="Upload failed · check your connection" onCancel={() => setD(START)} onRemove={() => setD(START)} onRetry={() => send(d.name)} />}
        </div>
      </Stage>
      <div className={s.demoActions}>
        <Button size="sm" label="Upload" disabled={d.step !== 'zone'} onClick={() => send()} />
        <Button size="sm" label="Fail" disabled={d.step !== 'zone'} onClick={() => send(undefined, true)} />
      </div>
      <h3>Try it</h3>
      <p>Drag a file from your computer over the zone, or press Upload. Press Fail to see an error, then Try again. The upload is pretend: nothing is sent.</p>
    </div>
  );
}
const motion: [string, string, string, ReactNode][] = [
  ['Hover', 'Border, fill and icon circle change colour. Nothing moves.', '140ms', <Code key="a">--dropzone-duration</Code>],
  ['File held over', 'The zone rises 3px to catch it, and its icon rises 4px more.', '140ms', <Code key="b">--dropzone-lift · -icon-lift</Code>],
  ['Wrong file held over', 'Turns red and says what to use. No lift and no shake.', '140ms', <Code key="c">--dropzone-duration</Code>],
  ['File added', 'The row rises 4px and fades in where the zone was.', '200ms, enter', <Code key="d">--filerow-rise · -duration</Code>],
  ['Uploading', 'The bar moves to each real percentage. It never guesses or runs ahead.', '200ms a move', <Code key="e">--filerow-duration</Code>],
  ['Uploaded', 'The bar reaches the end, then it folds away while the tick draws.', '200ms, then 200ms', <Code key="f">--filerow-duration</Code>],
  ['Failed', 'The border turns red and the bar folds away. No shake.', '140ms · 200ms', <Code key="g">--filerow-duration-fast · -duration</Code>],
  ['Try again', 'The bar starts from 0. It never runs backwards.', '200ms', <Code key="h">--filerow-duration</Code>],
  ['Removed', 'The row fades out, then the zone comes back.', '140ms, exit', <Code key="i">--filerow-duration-fast</Code>],
  ['Reduced motion', 'Everything changes at once. The bar still shows the real percentage.', 'None', '—'],
];

/* ---------- 07 Usage ---------- */
const Usage = ({ ok, note, children }: { ok: boolean; note: ReactNode; children: ReactNode }) => (
  <div className={s.uCell}>
    <div className={s.uWell}>{children}</div>
    <div className={`${s.uRule} ${ok ? s.uDo : s.uDont}`} />
    <p className={`${s.foot} ${s.uNote}`}><b className={ok ? s.okText : s.noText}>{ok ? 'Do.' : 'Don’t.'}</b> {note}</p>
  </div>
);

/* ---------- 08 Accessibility ---------- */
const a11y: [string, ReactNode][] = [
  ['Element', <>The zone is a <Code>&lt;button&gt;</Code> (or a <Code>&lt;label&gt;</Code> for a hidden <Code>&lt;input type=&quot;file&quot;&gt;</Code>) named by its title. Enter and Space open the picker. Drag is never the only way.</>],
  ['Accept list', <>Set <Code>accept</Code> on the input so the system picker filters to the allowed types; still check after picking.</>],
  ['Announcements', <>File added, upload progress at 25% steps, done and errors go to an <Code>aria-live=&quot;polite&quot;</Code> region. Errors move focus to the file row’s Try again or Replace.</>],
  ['Contrast', 'Title slate 900 on slate 50 15.4:1, limits slate 600 7.2:1, browse purple 500 6.1:1. The dashed slate 400 edge is 2.4:1; the zone is identified by its icon and text, which pass.'],
  ['Not colour alone', 'Rejected and failed states change the icon and the words, not just the colour.'],
  ['Touch', 'On touch screens the title reads “Choose a file” (no drag); the whole zone is the target, well over 44.'],
];

/* ---------- 10 Tokens ---------- */
const tokenGroups: { group: string; rows: ReactNode[][] }[] = [
  {
    group: 'Zone',
    rows: [
      ['Min height L / S height', <>--dropzone-h-lg · -h-sm</>, <>--size-dropzone-l · -s <New /></>, <>--size-168 · 64 <New /></>, '168 · 64'],
      ['Radius L / S', '--dropzone-radius-lg · -sm', <>--radius-dropzone <New /> · --radius-field</>, '--radius-16 · 12', '16 · 12'],
      ['Border', '--dropzone-border', '--color-border-strong', '--slate-400 · 1.5px dashed', '#94A3B8'],
      ['Background', '--dropzone-bg', '--color-bg-canvas', '--slate-50', '#F8FAFC'],
      ['Hover / drag border', '--dropzone-border-active', '--color-border-brand', '--purple-500', '#5E27F5'],
      ['Hover / drag fill', '--dropzone-bg-active', '--color-bg-brand-wash-light', '--purple-50', '#F5F1FF'],
      ['Reject border / fill', '--dropzone-border-danger · -bg-danger', '--color-status-error-fill · -wash', '--red-600 · 50', '#DC2626'],
      ['Icon circle', '--dropzone-icon-bg · -fg', '--color-bg-brand-wash-light · --color-action-primary', '--purple-50 · purple-500', '#F5F1FF'],
    ],
  },
  {
    group: 'File row',
    rows: [
      ['Row', '--filerow-border · -radius · -pad-*', '--color-border-subtle · --radius-field', '--slate-200 · 12 · 12 14', '#E2E8F0'],
      ['Type badge', '--filerow-badge-size · -radius', <>--size-file-badge · --radius-file-badge <New /></>, '--size-40 · --radius-md', '40 · 10'],
      ['Progress', '--filerow-progress-fill · -track', <>--color-action-primary · --color-bg-progress-track <New /></>, '--purple-500 · slate-200', '#5E27F5'],
      ['Done', '--filerow-done', '--color-status-success-text', '--green-700', '#047857'],
      ['Error', '--filerow-error · -border-error', '--color-status-error-text · -fill', '--red-700 · red-600', '#B91C1C'],
    ],
  },
  {
    group: 'Type',
    rows: [
      ['Title', '--dropzone-title-*', <>--type-dropzone-title-* <New /></>, '14/20 · 500', '--font-size-14 500'],
      ['Limits, status', '--dropzone-limits-*', <>--type-dropzone-limits-* <New /></>, '12/16 · 400', '--font-size-12 400'],
    ],
  },
  {
    group: 'Motion',
    rows: [
      ['Zone', '--dropzone-duration · -easing', '--motion-duration-fast · --motion-easing-standard', '--duration-140', '140ms'],
      ['Zone lift · icon lift', '--dropzone-lift · -icon-lift', '—', '—', '3px · 4px'],
      ['Row in, bar, fold, tick', '--filerow-duration · -easing · -easing-in', '--motion-duration-base · --motion-easing-standard · -enter', '--duration-200', '200ms'],
      ['Row out, error border', '--filerow-duration-fast · -easing-out', '--motion-duration-fast · --motion-easing-exit', '--duration-140', '140ms'],
      ['Row rise', '--filerow-rise', '—', '—', '4px'],
    ],
  },
];

export function FileDropZoneGuidelines() {
  return (
    <div className={s.page}>
      <header className={s.hero}>
        <p className={s.eyebrow}>Design system v1.1 · 02 Components · Gateway</p>
        <h1 className={s.title}>File drop zone</h1>
        <div className={s.heroRow}>
          <p className={s.lead}>Where a trainer adds a file: drag it in or browse. Two sizes, six zone states, and a file row that takes over once a file is picked, through uploading, done and failed. Used for question uploads (xls, xlsx, docx, zip, gzip up to 20 MB) and audio clips on fill-in-the-blanks (mp3, wav, m4a up to 10 MB).</p>
          <p className={s.meta}>From QB boards Q04, Q10 · 15 Dec 2026 · Proposed</p>
        </div>
      </header>

      <Section n="01" title="Anatomy" lead="Five parts in the zone, one file row after. The zone and the row never show together for a single-file upload.">
        <AnatomyFigure />
        <ol className={s.legend3}>
          {parts.map((p, i) => <li key={p.title}><span className={s.pnumLight}>{i + 1}</span><div><h3>{p.title}</h3><p>{p.body}</p></div></li>)}
        </ol>
      </Section>

      <Section n="02" title="Sizes" lead="Two sizes. Choose L when the file is the point of the screen, S when it is one field in a form.">
        <div className={s.cards2}>
          <div className={s.sizeCard}>
            <Stage cls={s.sizeStage}><div className={s.sizeL}><Zone templates={TPL} /></div></Stage>
            <h3>L · zone, min 168</h3>
            <p>The main action of a dialog or page: Upload questions (Q10). Centred, icon above, fills the dialog width.</p>
          </div>
          <div className={s.sizeCard}>
            <Stage cls={s.sizeStage}><div className={s.sizeS}><AudioZone /></div></Stage>
            <h3>S · inline, 64 tall</h3>
            <p>One field among others: the audio clip on fill in the blanks (Q04). Icon left, text right, same states.</p>
          </div>
        </div>
      </Section>

      <Section n="03" title="Zone states" lead="Six states before a file is accepted. The drag states only show while a file is over the zone.">
        <div className={s.cards3}>
          {zoneStates.map((z) => (
            <div key={z.name} className={s.sizeCard}>
              <Stage cls={s.stateStage}>{z.zone}</Stage>
              <h3>{z.name}</h3>
              <p>{z.note}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section n="04" title="File row states" lead="Once a file is picked, the zone hands over to this row. One file per zone; uploads that take many files list one row each under the zone.">
        <div className={`${s.tableWrap} ${s.plain}`}>
          <table className={s.table}>
            <thead><tr>{['State', 'Preview', 'Behaviour'].map((h) => <th key={h}>{h}</th>)}</tr></thead>
            <tbody>
              {rowStates.map((r) => (
                <tr key={r.name}>
                  <td className={s.strong}>{r.name}</td>
                  <td><div className={s.rowPrev}>{r.row}</div></td>
                  <td>{r.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section n="05" title="Behaviour & motion" lead="How the zone and file row move through the upload flow on Q10. The zone catches the file, the bar carries it, and the tick says it is done.">
        <div className={s.steps}>
          {steps.map(([t, b], i) => (
            <div key={t} className={s.step}><span className={s.pnumLight}>{i + 1}</span><h3>{t}</h3><p>{b}</p></div>
          ))}
        </div>
        <div className={`${s.tableWrap} ${s.plain}`}>
          <table className={s.table}>
            <thead><tr><th>Rule</th><th>Detail</th></tr></thead>
            <tbody>{rules.map(([r, d]) => <tr key={r}><td className={s.strong}>{r}</td><td>{d}</td></tr>)}</tbody>
          </table>
        </div>
        <MotionDemo />
        <div className={`${s.tableWrap} ${s.plain}`}>
          <table className={s.table}>
            <thead><tr>{['Moment', 'What moves', 'Time', 'Token'].map((h) => <th key={h}>{h}</th>)}</tr></thead>
            <tbody>{motion.map(([m, w, t, k]) => <tr key={m}><td className={s.strong}>{m}</td><td>{w}</td><td>{t}</td><td>{k}</td></tr>)}</tbody>
          </table>
        </div>
      </Section>

      <Section n="06" title="In context" lead="The two places the zone appears today.">
        <div className={s.cards2}>
          <div className={s.sizeCard}>
            <Stage cls={s.ctxStage}>
              <div className={s.modal}>
                <h3>Upload questions</h3>
                <p className={s.dest}>Adding to Quantitative Aptitude › Number Series · <a className={s.tlink} href="#">Change</a></p>
                <Zone templates={TPL} />
              </div>
            </Stage>
            <h3>Upload questions dialog · Q10</h3>
            <p>L zone with destination above and template links inside.</p>
          </div>
          <div className={s.sizeCard}>
            <Stage cls={s.ctxStage}>
              <div className={s.modal}>
                <h3>Blank 1 · audio (optional)</h3>
                <p className={s.dest}>Students can play this before they answer.</p>
                <AudioZone />
                <FileRow name="blank-1-number-series.mp3" status="ready" size="1.2 MB · 0:42" hideStatus onReplace={noop} onRemove={noop} />
              </div>
            </Stage>
            <h3>Fill in the blanks audio · Q04</h3>
            <p>S zone, then the file row once a clip is added (shown together here only to compare).</p>
          </div>
        </div>
      </Section>

      <Section n="07" title="Usage guidelines" lead="Two do/don’t pairs.">
        <div className={s.usageGrid2}>
          <Usage ok note="Formats and size limit before anyone tries.">
            <div className={s.uZone}><FileDropZone accept=".xlsx,.docx" helper="xlsx, docx · up to 20 MB" onFiles={noop} /></div>
          </Usage>
          <Usage ok={false} note="No limits, no browse: keyboard and touch users are stuck.">
            <div className={s.uZone}><FileDropZone title="Drop files here" onFiles={noop} /></div>
          </Usage>
          <Usage ok note="Error on the file, naming the limit.">
            <div className={s.uRow}><FileRow name="all-units.zip" status="error" error="34 MB · limit 20 MB" onReplace={noop} onRemove={noop} /></div>
          </Usage>
          <Usage ok={false} note="A generic error with no reason and no way forward.">
            <div className={s.uRow}><FileRow name="all-units.zip" status="error" error="Upload error" onRemove={noop} /></div>
          </Usage>
        </div>
      </Section>

      <Section n="08" title="Accessibility" lead="Keyboard, screen reader and touch.">
        <div className={`${s.tableWrap} ${s.plain}`}>
          <table className={s.table}>
            <thead><tr><th>Topic</th><th>Rule</th></tr></thead>
            <tbody>{a11y.map(([t, r]) => <tr key={t}><td className={s.strong}>{t}</td><td>{r}</td></tr>)}</tbody>
          </table>
        </div>
      </Section>

      <Section n="09" title="Against Gateway foundations" lead="Where the QB boards differ, and what this spec settles.">
        <div className={s.cards2n}>
          <Note title="Not in v1.0 tokens">The v1.0 inventory lists a “File drop zone” but no tokens or states; this spec adds the zone, drag and file row states.</Note>
          <Note title="Two upload looks">Q10’s dialog and Q04’s audio upload drew different zones (large dashed box vs a button). Both become this component, L and S.</Note>
          <Note title="Radius 8 and 600 weight on QB">QB v1.0 uses 8px corners and 600 labels. Gateway: zone 16, file row 12, weights 500/700.</Note>
          <Note title="Dashed edge below 3:1">Slate 400 dashed is 2.4:1. Accepted because the icon and text identify the zone; if Storybook a11y checks flag it, use slate 500.</Note>
          <Note title="File type badges use colour">XLSX green and DOCX blue badges come from outside the Gateway palette. Proposal: keep them as the only exception, or move all badges to slate.</Note>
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
        <p className={s.foot}>Story IDs when built: <Code>gateway-components-file-drop-zone--guidelines</Code>, <Code>--playground</Code>. Props: <Code>size</Code> (sm · lg), <Code>accept</Code>, <Code>maxSize</Code>, <Code>multiple</Code>, <Code>title</Code>, <Code>helper</Code>, <Code>templates</Code>, <Code>disabled</Code>, <Code>onFiles</Code>; file row: <Code>status</Code> (ready · uploading · done · error), <Code>progress</Code>, <Code>error</Code>. Inventory row A-P29.</p>
      </Section>
      <Section n="11" title="Spec for code" lead="Machine-readable version of this page. Engineers and code assistants read this first: where the source is, copy-paste code, and every prop."><FileDropZoneSpec /></Section>
    </div>
  );
}
