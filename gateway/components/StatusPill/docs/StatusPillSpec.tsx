import { SpecForCode } from '../../shared/docs/SpecForCode';

export function StatusPillSpec() {
  return (
    <SpecForCode
      sourceLabel="Status pill source"
      sourcePath="gateway/components/StatusPill"
      code={`import { StatusPill, Tag } from '@/components';

<StatusPill tone="success" label="Attempted" />                    // Done, on an assessments list card
<StatusPill tone="live" label="Live now" />                        // the only solid pill
<StatusPill tone="progress" label="Opens today, 2:00 pm" size="sm" />
<Tag label="Exam · proctored" />                                  // a type, not a status`}
      props={[
  {
    "prop": "tone",
    "type": "'neutral' | 'brand' | 'live' | 'progress' | 'success' | 'danger' | 'ended'",
    "notes": "One of seven: Neutral, Yours, Live, In progress, Done, Needs attention, Closed. Pick it by what the student can do. Each tone owns its background, border and indicator."
  },
  {
    "prop": "label",
    "type": "string",
    "notes": "Free text, one to three words, sentence case. The only part the screen writes. Never a sentence."
  },
  {
    "prop": "size",
    "type": "'sm' | 'md' | 'lg'",
    "notes": "20 · 24 · 28. Default md. Small for dense rows and table cells, large for page headers and legends."
  },
  {
    "prop": "Tag label",
    "type": "string",
    "notes": "A type or category, in a white tag with radius 6 and no indicator. Never a tone."
  }
]}
    />
  );
}
