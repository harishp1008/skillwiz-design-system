import { SpecForCode } from '../../shared/docs/SpecForCode';

export function TabsSpec() {
  return (
    <SpecForCode
      sourceLabel="Tabs source"
      sourcePath="gateway/components/Tabs"
      code={`import { Tabs } from '@/components';

<Tabs label="Assessment sections" items={[{ id: 'overview', label: 'Overview', panel: <Overview /> },
                                         { id: 'marking', label: 'Marking', count: 4, panel: <Marking /> }]} />
<Tabs label="Chart view" variant="segmented" items={views} value={view} onChange={setView} />
<Tabs label="Panel" variant="compact" items={items} syncHash />`}
      props={[
  {
    "prop": "label",
    "type": "string",
    "notes": "Names the tab list: “Assessment sections”."
  },
  {
    "prop": "items",
    "type": "TabItem[]",
    "notes": "Each tab: id, label (a short noun, sentence case), count?, disabled?, disabledReason?, panel?."
  },
  {
    "prop": "variant",
    "type": "'page' | 'compact' | 'segmented'",
    "notes": "Page: sections of a page, 52 tall. Compact: inside popovers and panels, 36 tall. Segmented: two or three views of one chart."
  },
  {
    "prop": "value, defaultValue, onChange",
    "type": "string, string, (id) => void",
    "notes": "Controlled or uncontrolled."
  },
  {
    "prop": "activation",
    "type": "'automatic' | 'manual'",
    "notes": "Automatic: the panel changes as focus moves. Manual: Enter or Space selects."
  },
  {
    "prop": "syncHash",
    "type": "boolean",
    "notes": "Keep the choice in the URL hash, so refresh, back and a deep link open on the same tab."
  }
]}
    />
  );
}
