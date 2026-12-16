import { SpecForCode } from '../../../components/shared/docs/SpecForCode';

export function AssessmentCoverSpec() {
  return (
    <SpecForCode
      sourceLabel="Assessment cover source"
      sourcePath="gateway/domain/AssessmentCover"
      code={`import { AssessmentCover, HeaderBanner } from '@/domain';

// Card cover: 16:9, at the top of an assessment card.
<AssessmentCover color="indigo" icon="list-checks" tag="Practice" />

// Header banner: same colour, opens the detail page. You place the content.
<HeaderBanner color="indigo" icon="list-checks">
  <p>Assessments › Details</p>
  <h1>proctor_4</h1>
  {/* author, stats and the action */}
</HeaderBanner>

// A card joined under the banner: only the top corners are round.
<HeaderBanner color="indigo" joined>…</HeaderBanner>`}
      props={[
        { prop: 'AssessmentCover · color', type: "'violet' | 'indigo' | 'blue' | 'teal' | 'green' | 'yellow' | 'orange' | 'pink'", notes: 'One colour per subject, stored with the subject. Never random per card.' },
        { prop: 'AssessmentCover · icon', type: 'IconName', notes: 'The subject icon in the white 64px tile. Default list-checks. The icon takes the colour’s ink.' },
        { prop: 'AssessmentCover · tag', type: 'string', notes: 'The type tag at the top-left, 12px in from the corner, such as “Practice”. Leave out for none.' },
        { prop: 'HeaderBanner · color', type: "same eight colours", notes: 'The colour of the card the student clicked.' },
        { prop: 'HeaderBanner · icon', type: 'IconName', notes: 'The subject icon in the white 72px tile, top-left of the content.' },
        { prop: 'HeaderBanner · joined', type: 'boolean', notes: 'Round the top corners only when a card is joined underneath. Default false.' },
        { prop: 'HeaderBanner · children', type: 'ReactNode', notes: 'Breadcrumb, title (the page’s only h1), tags, author, stats, action. Keep text out of the right 360px; only a button may sit over the blob.' },
      ]}
    />
  );
}
