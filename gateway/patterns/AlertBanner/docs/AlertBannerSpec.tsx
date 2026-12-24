import { SpecForCode } from '../../../components/shared/docs/SpecForCode';

export function AlertBannerSpec() {
  return (
    <SpecForCode
      sourceLabel="Alert banner source"
      sourcePath="gateway/patterns/AlertBanner"
      code={`import { AlertBanner } from '@/patterns/AlertBanner';

// Already on the page: no role, no motion
<AlertBanner appearance="warning" title="2 flagged questions still in the test"
  actions={<Button size="sm" label="Review" />}>
  <p>Q2 possible duplicate · Q4 difficulty mismatch. You can publish anyway.</p>
</AlertBanner>

// Appears after an action
<AlertBanner appearance="error" role="alert" title="Couldn’t enroll you."
  actions={<Button size="sm" label="Retry" />}>
  Check your connection and try again. Nothing was changed.
</AlertBanner>`}
      props={[
        { prop: 'title', type: 'string', notes: 'Required. One sentence.' },
        { prop: 'children', type: 'ReactNode', notes: 'Inline runs after the title; a <p> goes under it.' },
        { prop: 'role', type: "'alert' | 'status'", notes: 'Native attribute. Only when it appears after page load.' },
        { prop: 'other props', type: 'see Properties', notes: 'Full list in Properties.' },
      ]}
    />
  );
}
