import type { ReactNode } from 'react';
import { SearchField } from '../TopNavigation';
import { SearchPopover, type SearchResult } from '../SearchPopover';
import { TopNavigationLive, sampleRecent, sampleTry, searchSample } from '../demo';
import { Cards, Code, Legend, Note, Page, Pinned, Section, Table } from './docsKit';
import s from './TopNavigationDocs.module.css';

/* The Search popover page, laid out like the PDF: six numbered sections. The figures are the real component. */

const python: SearchResult = { id: 'python-basics', kind: 'course', title: 'Python Basics', meta: '16 lessons · 100% done', label: 'Course' };
const dyna = searchSample('dyna');

const State = ({ title, note, children }: { title: string; note: string; children: ReactNode }) => (
  <div className={s.state}>
    <h3>{title}</h3>
    <p>{note}</p>
    {children}
  </div>
);

export function SearchPopoverGuidelines() {
  return (
    <Page
      title="Search popover"
      lead="Opens under the search field when it’s focused. Shows recent searches, then live results from the Courses and Assessments modules as the student types. Built on 29 · Popover."
      meta="Popover · Listbox · 9 Dec 2026"
    >
      <Section n="01" title="In context" lead="Open from the top navigation (board 28). Shell, placement, motion and closing follow board 29 · Popover.">
        <div className={`${s.frame} ${s.leftOnly}`}>
          <TopNavigationLive fixed open="search" query="dyna" focusSearch />
          <div className={s.frameBody} style={{ height: 540 }} />
        </div>
      </Section>

      <Section n="02" title="Anatomy">
        <Pinned pins={[18, 196, 167, 114, 340, 380]}>
          <SearchField value="dyna" focused open />
          <div style={{ marginTop: 10 }}>
            <SearchPopover state="results" query="dyna" results={dyna} activeId={dyna[0]?.id} />
          </div>
        </Pinned>
        <Legend
          items={[
            { title: 'Field (trigger)', body: 'Focused: white fill, violet-500 border, 3px violet-200 ring. Clear button appears once something is typed.' },
            { title: 'Group label', body: '“Courses”, “Assessments”. Shown only when the group has results.' },
            { title: 'Result row', body: 'Type tile 32, title 14/20 with the match in bold, meta 12/16 (progress, length or schedule), type label on the right.' },
            { title: 'Highlighted row', body: 'Slate-100 fill and an Enter hint. The first result is highlighted by default.' },
            { title: 'See all', body: 'Link to the full results page with the query.' },
            { title: 'Key hints', body: '↑ ↓ to move, Enter to open, Esc to close. Hidden under 1024px.' },
          ]}
        />
      </Section>

      <Section n="03" title="States">
        <div className={`${s.statesGrid} ${s.statesGrid2}`}>
          <State title="Focus, nothing typed" note="recent searches and suggestions">
            <SearchPopover state="recent" recent={sampleRecent} suggestions={sampleTry} />
          </State>
          <State title="Typing" note="grouped results">
            <SearchPopover state="results" query="dyna" results={dyna} activeId={dyna[0]?.id} />
          </State>
          <State title="One result" note="groups with nothing are hidden">
            <SearchPopover state="results" query="python" results={[python]} activeId={python.id} />
          </State>
          <State title="Loading" note="over 300ms, skeleton rows">
            <SearchPopover state="loading" query="dyna" />
          </State>
          <State title="No results" note="say what was searched, suggest a fix">
            <SearchPopover state="empty" query="dynamc" didYouMean="dynamic" />
          </State>
        </div>
      </Section>

      <Section n="04" title="Content rules">
        <Cards cols={3}>
          <Note title="Scope">Courses and assessments the student can open. Nothing else is indexed yet; the placeholder should say so.</Note>
          <Note title="Order">Courses first, then Assessments. Inside a group: in-progress first, then by best match.</Note>
          <Note title="Limits">Max 4 per group. “See all results” always shows when there are results.</Note>
          <Note title="Matching">From the start of any word; matched part in bold. Results from 2 characters, 150ms after the last keystroke.</Note>
          <Note title="Recent">Last 5 searches per student, removable. Not saved for 1-character queries.</Note>
          <Note title="Typos">No results: offer the closest course or assessment name as “Did you mean”.</Note>
        </Cards>
      </Section>

      <Section n="05" title="Behaviour" lead="Only what differs from or adds to board 29.">
        <Table
          head={['Topic', 'Rule']}
          rows={[
            ['Opening', 'On focus or Ctrl K (⌘K). Empty focus shows recent searches.'],
            ['Choosing', 'Enter or click opens the course or assessment and closes the popover; the query is saved to recent.'],
            ['Clearing', 'The × clears the text and keeps focus; Esc with text clears it, Esc when empty closes.'],
            ['Mobile', 'Under 1024px search opens as a full-screen page.'],
          ]}
        />
      </Section>

      <Section n="06" title="Accessibility" lead="WCAG 2.2 AA.">
        <Table
          head={['Requirement', 'How']}
          rows={[
            ['Role', <>Field: <Code>role=&quot;combobox&quot;</Code>, <Code>aria-expanded</Code>, <Code>aria-controls</Code>, <Code>aria-activedescendant</Code>. Panel: <Code>role=&quot;listbox&quot;</Code> with options.</>],
            ['Label', <><Code>aria-label=&quot;Search courses and assessments&quot;</Code>; the placeholder isn’t a label.</>],
            ['Announcements', 'Polite live region: “5 results”, “No results for dynamc”.'],
            ['Focus', 'Stays in the field; the highlight moves with ↑ ↓.'],
          ]}
        />
      </Section>
    </Page>
  );
}
