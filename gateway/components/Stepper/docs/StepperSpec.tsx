import { SpecForCode } from '../../shared/docs/SpecForCode';

export function StepperSpec() {
  return (
    <SpecForCode
      sourceLabel="Stepper source"
      sourcePath="gateway/components/Stepper"
      code={`import { Stepper } from '@/components';

<Stepper
  label="Milestones, 4 of 11 done"
  stepNoun="Milestone"
  steps={[
    { id: 'm1', state: 'done', title: 'Arrays and strings', action: 'Revisit' },
    { id: 'm5', state: 'current', title: 'Two pointers', tag: 'In progress · you’re here' },
    { id: 'm6', state: 'locked', title: 'Sliding window' },
  ]}
/>`}
      props={[
  {
    "prop": "label",
    "type": "string",
    "notes": "Names the list with the total: “Milestones, 4 of 11 done”."
  },
  {
    "prop": "steps",
    "type": "StepperStep[]",
    "notes": "Each step: id, state, title, description?, number?, tag?, caption?, action?, href?, onActivate?, hiddenText?."
  },
  {
    "prop": "steps[].state",
    "type": "'done' | 'current' | 'upcoming' | 'gate' | 'locked'",
    "notes": "Only done and current steps can be interactive."
  },
  {
    "prop": "orientation",
    "type": "'vertical' | 'horizontal'",
    "notes": "Vertical for long sequences with detail per step. Horizontal for two to four short steps."
  },
  {
    "prop": "density",
    "type": "'default' | 'dense' | 'touch'",
    "notes": "Dense: sixteen between steps, titles only. Touch: interactive rows at least 44 tall."
  },
  {
    "prop": "stepNoun",
    "type": "string",
    "notes": "“Milestone”, for hidden text such as “Milestone 4, done”."
  },
  {
    "prop": "collapseDone, defaultExpanded",
    "type": "{ title, description? }, boolean",
    "notes": "More than three done steps at the start fold into one summary row that expands in place."
  },
  {
    "prop": "scrollToCurrent",
    "type": "boolean",
    "notes": "On load, scroll the list so the current step is visible."
  }
]}
    />
  );
}
