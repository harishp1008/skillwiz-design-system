import { SpecForCode } from '../../shared/docs/SpecForCode';

export function BreadcrumbSpec() {
  return (
    <SpecForCode
      sourceLabel="Breadcrumb source"
      sourcePath="gateway/components/Breadcrumb"
      code={`import { Breadcrumbs, LocationPicker } from '@/components/Breadcrumb';

// Trail: more than 3 levels fold into “…”
<Breadcrumbs>{[
  { text: 'Question Bank', href: '/bank' },
  { text: 'Quantitative Aptitude', href: '/bank/qa' },
  { text: 'Number Series', isCurrent: true },
]}</Breadcrumbs>

// Large: the current page is the page’s h1
<Breadcrumbs size="large">{[
  { text: 'Question Bank', href: '/bank' },
  { text: 'Add questions', isCurrent: true },
]}</Breadcrumbs>

// Location picker: give back the path, keep the values yourself
<LocationPicker
  levels={[
    { label: 'Subject', options: subjects, value: path[0] },
    { label: 'Unit', options: units, value: path[1] },
    { label: 'Topic', options: topics, value: path[2] },
  ]}
  onChange={setPath}
/>`}
      props={[
        { prop: 'children', type: 'BreadcrumbsItem[]', notes: 'Required. Top level first.' },
        { prop: 'size', type: "'medium' | 'large'", notes: 'Large when there’s no separate title.' },
        { prop: 'levels · onChange', type: 'LocationPicker', notes: 'Required. Picking a level clears the ones after it.' },
        { prop: 'other props', type: 'see Properties', notes: 'Full list in Properties.' },
      ]}
    />
  );
}
