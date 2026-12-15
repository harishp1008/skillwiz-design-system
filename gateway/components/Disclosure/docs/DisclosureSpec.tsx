import { SpecForCode } from '../../shared/docs/SpecForCode';

export function DisclosureSpec() {
  return (
    <SpecForCode
      sourceLabel="Disclosure source"
      sourcePath="gateway/components/Disclosure"
      code={`import { Disclosure, DisclosureCard, Accordion } from '@/components';

<Disclosure label="Show the AI review" openLabel="Hide the AI review">…</Disclosure>
<DisclosureCard title="4 question types" meta="40 questions" chips={chips}>…</DisclosureCard>
<Accordion items={sections} defaultOpen={['verbal']} headingLevel={3} />      // several open at once
<Accordion items={sections} exclusive />`}
      props={[
  {
    "prop": "Disclosure label, openLabel",
    "type": "string",
    "notes": "Words when closed and when open: “Show the AI review” / “Hide the AI review”."
  },
  {
    "prop": "open, defaultOpen, onOpenChange",
    "type": "boolean, boolean, (open) => void",
    "notes": "Controlled or uncontrolled."
  },
  {
    "prop": "disabled",
    "type": "boolean",
    "notes": "Only when the content isn’t ready yet. Say why next to it."
  },
  {
    "prop": "DisclosureCard title, meta",
    "type": "string",
    "notes": "Bold title and quiet meta next to it."
  },
  {
    "prop": "DisclosureCard chips",
    "type": "{ label, value?, marker? }[]",
    "notes": "Text chips that answer the common question. They are text, not filters."
  },
  {
    "prop": "DisclosureCard label, openLabel",
    "type": "string",
    "notes": "Words when closed and when open."
  },
  {
    "prop": "Accordion items",
    "type": "AccordionItem[]",
    "notes": "Each item: id, label, value?, marker?, icon?, content, disabled?."
  },
  {
    "prop": "Accordion exclusive",
    "type": "boolean",
    "notes": "Any number open at once (default). Use exclusive only when two open panels wouldn’t fit."
  },
  {
    "prop": "Accordion defaultOpen, open, onOpenChange",
    "type": "string[], string[], (open) => void",
    "notes": "Ids of the open rows."
  },
  {
    "prop": "Accordion headingLevel",
    "type": "2 | 3 | 4",
    "notes": "Heading level wrapped around each trigger."
  }
]}
    />
  );
}
