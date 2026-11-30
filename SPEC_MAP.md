# Spec map

AI Learn and Campus are two separate design systems. They share no tokens and no components. This file maps every spec to its code and stories.

**Columns**

- **Spec** is a file under `specs/<system>/`. "missing" means the spec isn't in the repo yet; its stories set `source: null`.
- **Version** is the date the spec itself states ("Added …" or "Split out …"). "undated" means the spec states none; its stories set `version: null`.
- **Status:**
  - `built`: component, Guidelines page and playgrounds exist.
  - `placeholder`: a section with no design values yet.

Every story sets `parameters.spec = { source, version }` to match its row. `npm run lint` checks this.

## AI Learn (`ai-learn/`, CSS prefix `--ail-`)

| Item | Spec | Version | Code | Story IDs | Status | Gaps |
|---|---|---|---|---|---|---|
| Overview | missing | — | `ai-learn/foundations/Overview.stories.tsx` | `ai-learn-overview--overview` | placeholder | Only two tokens so far: `color.indigo.5b47ff` and `color.action.default`, from the AI Learn brief. No font or components. The rest of the foundations are waiting for the AI Learn audit. |

## Campus (`campus/`, CSS prefix `--cmp-`)

### Foundations

| Item | Spec | Version | Code | Story IDs | Status | Gaps |
|---|---|---|---|---|---|---|
| Colour | missing | — | `campus/foundations/Colour.stories.tsx` | `campus-foundations-colour--primitive`, `campus-foundations-colour--semantic` | built | Style guide source not in the repo |
| Typography | missing | — | `campus/foundations/Typography.stories.tsx` | `campus-foundations-typography--type-scale-story` | built | Style guide source not in the repo |
| Spacing | missing | — | `campus/foundations/Spacing.stories.tsx` | `campus-foundations-spacing--scale` | built | Style guide source not in the repo |
| Border radius | missing | — | `campus/foundations/Radius.stories.tsx` | `campus-foundations-border-radius--radius` | built | Style guide source not in the repo |
| All tokens | — | — | `campus/foundations/Tokens.stories.tsx` | `campus-foundations-tokens--all-tokens` | built | Generated from `campus/tokens`: 1154 tokens, 73 flagged: 4 tokens are still `unresolved` (2 directly, 2 through a reference) |

### Components

| Component | Spec | Version | Code | Story IDs | Status | Gaps |
|---|---|---|---|---|---|---|
| Icon set | missing (Lucide SVGs sent in chat) | — | `campus/components/Icon` | `campus-icons-icon-set--guidelines`, `--playground`, `--gallery` | built | No spec page in the repo |
| Avatar | `specs/campus/avatar.pdf` | 2026-11-19 | `campus/components/Avatar` | `campus-components-avatar--guidelines`, `--playground`, `--eight-tones`, `--group` | built | Tone art is 160px, extracted from the PDF; the 256px originals are needed. Sample photo is a placeholder. "Not joined" and "submitted" presence states are not built. |
| Breadcrumb | `specs/campus/breadcrumb.pdf` | undated | `campus/components/Breadcrumb` | `campus-components-breadcrumb--guidelines`, `--playground`, `--collapsed`, `--back` | built | Pressed link colour is the same as the link colour (both are blue-700 in the spec). `keepState` only marks intent. No Step indicator component yet. The spec's 20 "screens to align" are not migrated. |
| Button | `specs/campus/button.pdf` | undated | `campus/components/Button` | `campus-components-button--guidelines`, `--playground` | built | — |
| Checkbox | `specs/campus/checkbox.pdf` | 2026-11-23 | `campus/components/Checkbox` | `campus-components-checkbox--guidelines`, `--playground`, `--group-with-select-all`, `--option-cards` | built | Spec gives two values for the input border (#D9DCE1 and #8A94A3); #8A94A3 is used. Motion is 120ms in the spec, mapped to 150ms. Small dash width is observed. The checkbox inside the Select menu is not yet this component. |
| Chip, tag & badge | `specs/campus/chip-tag-badge.pdf` | 2026-11-19 | `campus/components/Chip`, `Tag`, `Badge`, `ChipTagBadge` (docs) | `campus-components-chip-tag-badge--guidelines`, `--badge-playground`, `--count-badge-playground`, `--tag-playground`, `--chip-playground`, `--chip-group-playground`, `--input-chip-playground` | built | One page for several components, so it has one playground per part |
| Select, dropdown & menu | `specs/campus/select-dropdown-menu.pdf` | 2026-11-22 | `campus/components/Dropdown` | `campus-components-select-dropdown-menu--guidelines`, `--select-playground`, `--multi-select-playground`, `--searchable-playground`, `--menu-playground` | built | Its multi-select checkbox uses the strong border (1.5:1), not the Checkbox component |
| Tabs | missing | — | `campus/components/Tabs` | `campus-components-tabs--guidelines`, `--playground`, `--pill-playground`, `--card-playground`, `--vertical-playground`, `--controlled` | built | Spec PDF not in the repo |
| Text input | `specs/campus/text-input.pdf` | 2026-11-27 | `campus/components/TextInput` | `campus-components-text-input--guidelines`, `--playground`, `--search`, `--password` | built | Hover border uses muted text, because the spec's strong border is lighter than the resting border. Search debounce belongs to a future Search field. Gained a `trailing` slot and `inputRef` for the Date & time input; its look is unchanged. |
| Textarea | `specs/campus/textarea.pdf` | 2026-11-27 | `campus/components/Textarea` | `campus-components-textarea--guidelines`, `--playground`, `--composer` | built | Resize grip colour can't be set reliably in browsers. Drafts and "submit explains" are left to the form. |
| Toggle | `specs/campus/toggle.pdf` | 2026-11-25 | `campus/components/Toggle` | `campus-components-toggle--guidelines`, `--playground`, `--settings-list` | built | `border-input-hover` from the spec doesn't exist, so muted text is used. The thumb shadow value is not in the spec. The "Proctor all students?" confirm and the failure toast are not built. |
| Date & time input | `specs/campus/date-time-input.pdf` | 2026-11-26 | `campus/components/DateTimeInput` | `campus-components-date-time-input--guidelines`, `--playground`, `--time`, `--date-and-time`, `--date-range` | built | Field is the Text input; calendar and time list are new. No primitive or semantic tokens changed: the PDF's names map to existing Campus tokens (table on the page); bold uses `type.heading.h5.weight`. The spec's format hint is shown always (it is also the accessibility rule), not only until a value is entered. A bare typed number is read on the 24-hour clock (`2` is 02:00; `2pm` for afternoon), because the spec doesn't say. `aria-selected` sits on the day's grid cell, not the button. Not built: presets row, student time zone in the summary, native pickers on phones, the Reschedule dialog itself. Today is hidden on the range footer. Added Lucide icons: calendar, clock, chevron-left, check. |
| Top navigation bar | `specs/campus/top-navigation-bar.pdf` | 2026-11-19 | `campus/components/TopNav` | `campus-components-top-navigation-bar--guidelines`, `--playground` | built | Not yet using the shared Avatar or Icon components |

## Rules this map relies on

- **Imports:** `ai-learn/` and `campus/` never import from each other, and `tooling/` imports from neither. `npm run lint` enforces this (boundaries).
- **Raw values:** component CSS takes every value from its own system's tokens. A line carries `/* raw-ok: <reason> */` only where CSS can't use a custom property: media queries, the visually hidden pattern, and reduced-motion overrides. `npm run lint` enforces this (raw values).
- **Stories:** each component's story file has a Guidelines story (tagged `guidelines`, addon panel hidden) and a Playground story. Multi-part pages use one `<Part>Playground` per part. Extra example stories are allowed.
