import { SpecForCode } from '../../shared/docs/SpecForCode';

export function SelectSpec() {
  return (
    <SpecForCode
      sourceLabel="Select source"
      sourcePath="gateway/components/Select"
      code={`import { Select } from '@/components';

<Select variant="pill" prefix="Sort:" options={sortOptions} value={sort} onChange={setSort} />
<Select variant="pill" prefix="Subject:" options={subjects} value={subject} neutralValue="all" onChange={setSubject} />
<Select variant="bar" icon="map-pin" options={locations} value={place} menuHeader="Your locations" />
<Select variant="field" label="Target role" options={roles} placeholder="Choose a role" error="Pick a role to build your plan" />`}
      props={[
  {
    "prop": "options",
    "type": "SelectOption[]",
    "notes": "Each option: value, label, count?, meta?, disabled?."
  },
  {
    "prop": "variant",
    "type": "'pill' | 'bar' | 'field'",
    "notes": "Pill filter on a list, top bar location, or a field in a form. Default pill."
  },
  {
    "prop": "value, defaultValue, onChange",
    "type": "string, string, (value) => void",
    "notes": "Controlled or uncontrolled. A select is never empty: the default is a value too."
  },
  {
    "prop": "prefix",
    "type": "string",
    "notes": "Pill only: what is being chosen, “Sort:”, “Subject:”."
  },
  {
    "prop": "label, helper, error",
    "type": "string",
    "notes": "Field only: label above, helper or error below. The error says what to do."
  },
  {
    "prop": "placeholder",
    "type": "string",
    "notes": "Field only, while nothing is chosen."
  },
  {
    "prop": "neutralValue, clearLabel",
    "type": "string",
    "notes": "Pill only: the default value. Anything else looks applied, with a clear button named by clearLabel."
  },
  {
    "prop": "icon",
    "type": "IconName",
    "notes": "Top bar: the leading icon."
  },
  {
    "prop": "searchable, searchPlaceholder",
    "type": "boolean, string",
    "notes": "Search above the options. On by default over 7 options."
  },
  {
    "prop": "loading",
    "type": "boolean",
    "notes": "Options come from the server: skeleton rows after 300 ms."
  },
  {
    "prop": "menuHeader, menuAlign",
    "type": "string, 'start' | 'end'",
    "notes": "Small header above the options; the top bar menu right-aligns by default."
  },
  {
    "prop": "open, defaultOpen, onOpenChange",
    "type": "boolean, boolean, (open) => void",
    "notes": "Menu state."
  },
  {
    "prop": "disabled",
    "type": "boolean",
    "notes": "Only while the list it filters is loading."
  }
]}
    />
  );
}
