import { SpecForCode } from '../../shared/docs/SpecForCode';

export function CountBadgeSpec() {
  return (
    <SpecForCode
      sourceLabel="Count badge source"
      sourcePath="gateway/components/CountBadge"
      code={`import { CountBadge } from '@/components/CountBadge';

// A total beside a title
<CountBadge>{24}</CountBadge>

// New things on an icon button: the number is part of the button’s name
<button aria-label="Notifications, 3 new">
  <Icon name="bell" />
  <CountBadge appearance="brand" placement="corner">{3}</CountBadge>
</button>`}
      props={[
        { prop: 'children', type: 'number', notes: 'Required. Render nothing until it has loaded. After that keep the badge mounted and pass 0: a brand badge hides itself, fades out, and pops up when the next one arrives.' },
        { prop: 'appearance, max, placement', type: 'see Properties', notes: 'Full list in Properties.' },
        { prop: 'capped names', type: 'text', notes: '“9+” is named “more than 9 new” on the control.' },
      ]}
    />
  );
}
