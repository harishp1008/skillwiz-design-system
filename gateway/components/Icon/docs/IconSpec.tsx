import { SpecForCode } from '../../shared/docs/SpecForCode';

export function IconSpec() {
  return (
    <SpecForCode
      sourceLabel="Icon source"
      sourcePath="gateway/components/Icon"
      code={`import { Icon, iconNames } from '@/components';

<Icon name="search" />                          // 20, hidden from screen readers
<Icon name="circle-alert" size="sm" />          // 16
<Icon name="x" size="lg" label="Close" />       // 24, named`}
      props={[
  {
    "prop": "name",
    "type": "IconName",
    "notes": "One of iconNames. Lucide line icons on a 24 grid."
  },
  {
    "prop": "size",
    "type": "'sm' | 'md' | 'lg'",
    "notes": "Small 16, medium 20 (default), large 24."
  },
  {
    "prop": "label",
    "type": "string",
    "notes": "Accessible name. Leave out when the icon sits beside text that says the same thing: it is then hidden from screen readers."
  }
]}
    />
  );
}
