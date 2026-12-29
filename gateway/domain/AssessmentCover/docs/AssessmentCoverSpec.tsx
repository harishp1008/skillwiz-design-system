import { SpecForCode } from '../../../components/shared/docs/SpecForCode';

export function AssessmentCoverSpec() {
  return (
    <SpecForCode
      sourceLabel="Assessment cover source"
      sourcePath="gateway/domain/AssessmentCover"
      code={`import { AssessmentCover, HeaderBanner } from '@/domain';

// Card cover: 148 high. The card clips the corners.
<AssessmentCover color="indigo" icon="list-checks" tag="Practice" />
<AssessmentCover color="indigo" imageUrl={test.coverUrl} tag="Exam · proctored" />
<AssessmentCover color="indigo" size="ongoing" icon="building" />

// Header banner: same colour on the details page.
<HeaderBanner color="indigo" action={<Button label="Enroll now" />}>
  <Breadcrumbs>{trail}</Breadcrumbs>
  <h1>proctor_4</h1>
  {/* details and facts */}
</HeaderBanner>`}
      props={[
        { prop: 'color', type: 'CoverColor', notes: 'Required. Saved with the test.' },
        { prop: 'imageUrl', type: 'string', notes: 'Card only. Falls back to the colour if it fails to load.' },
        { prop: 'action', type: 'ReactNode', notes: 'Banner only. One primary button.' },
        { prop: 'other props', type: 'see Properties', notes: 'Full list in Properties.' },
      ]}
    />
  );
}
