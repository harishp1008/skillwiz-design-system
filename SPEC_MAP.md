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
| Read me | `specs/ai-learn/read-me.pdf` | v1.0 | `ai-learn/foundations/ReadMe.stories.tsx` | `ai-learn-read-me--read-me` | built | Top-level page, above Foundations. Describes layers, naming and growth only. No components yet. |
| Colour | `specs/ai-learn/color-system.pdf` | v1.0 | `ai-learn/foundations/Colour.stories.tsx` | `ai-learn-foundations-colour--colour` | built | Replaces the brief's indigo `#5B47FF`: the PDF makes purple 500 the primary and indigo 500 the focus ring. Emerald ramp unpublished ("needs source"). Orange and gold are primitives only. Placeholder and disabled text (slate 400) are below 4.5:1, as in the PDF. Dark, brand and theme remaps are not built. |
| Typography | `specs/ai-learn/typography.pdf` | v1.0 | `ai-learn/foundations/Typography.stories.tsx` | `ai-learn-foundations-typography--typography` | built | Four tokens per style (size, line height, weight, tracking), not one `font` shorthand. Inter via `@fontsource/inter`. Tabular figures, balanced wrapping and the 65-character measure are rules, not tokens. |
| Layout, shape and motion | `specs/ai-learn/layout-shape-motion.pdf` | v1.0 | `ai-learn/foundations/Layout.stories.tsx` | `ai-learn-foundations-layout-shape-and-motion--layout` | built | Field (12px) and card (16px) radius are not on the radius scale: documented component tokens `field.radius`, `card.radius`. No shadow values in the PDF, so no shadow tokens. `data-density` switch and reduced motion not wired. No xs breakpoint value given. |
| Button | `specs/ai-learn/button.pdf` | undated | `ai-learn/components/Button` | `ai-learn-components-button--guidelines`, `--playground` | built | First AI Learn component. Adds the Workbench Violet ramp (12 steps), red 550/650, black, transparent, sizes 16/18 and eight shadow composites as primitives; semantic action/brand/focus/shadow/control/icon/label tokens; a `btn` component group. Existing values unchanged; `--action-primary` stays purple-500. The PDF's section 05, 11 and 12 (including the machine-readable spec) are not in the file, so they are not built. Gaps: shadow geometry (offsets, blur) and gradient direction are not in the PDF and are measured from its render (provisional); vertical padding 9/10/14 is not tokenised (height sets it); border width 1px is measured; spinner speed is a guess; the PDF's `--radius-focus-inline` reuses the existing `radius.focus`; destructive hover white-on-red-550 is 4.26:1 (the PDF flags it); the anatomy figure lacks the dashed spacing guides. |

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
| Date & time input | `specs/campus/date-time-input.pdf` | 2026-11-26 | `campus/components/DateTimeInput` | `campus-components-date-time-input--guidelines`, `--playground`, `--time`, `--date-and-time`, `--date-range` | built | Field is the Text input; calendar and time list are new. No primitive or semantic tokens changed: the PDF's names map to existing Campus tokens (table on the page); bold uses `type.heading.h5.weight`. The spec's format hint is shown always (it is also the accessibility rule), not only until a value is entered. A bare typed number is read on the 24-hour clock (`2` is 02:00; `2pm` for afternoon), because the spec doesn't say. `aria-selected` sits on the day's grid cell, not the button. Not built: presets row, student time zone in the summary, native pickers on phones, the Reschedule dialog itself. Today is hidden on the range footer. The range is one field holding both dates (“19 Oct 2026 – 25 Oct 2026”), not the PDF’s separate From and To fields, at the user’s request; the PDF should be updated to match. Added Lucide icons: calendar, clock, chevron-left, check. |
| Status dot | `specs/campus/status-dot.pdf` | 2026-11-25 | `campus/components/StatusDot` | `campus-components-status-dot--guidelines`, `--playground` | built | New tokens (Campus only): primitives `size.6/8/10/12/14`, `duration.1600`; semantics `size.status-dot.*`, `motion.duration.pulse`, `color.feedback.neutral.solid`, `color.feedback.warning.indicator` (orange 600, three to one on white; `feedback.warning.solid` is below it), `space.status-dot-gap(-sm)`; component group `status-dot`. PDF names map to existing tokens: status-success/info/error to `feedback.*.solid`, text-secondary to `text.muted`, bg-surface to `surface.default`, status-success-text to `feedback.success.text`, action-primary to `action.default`. Neutral uses grey 8a94a3 because Campus has no grey 500. Not built: tooltip on focus (title only), High contrast and Text size rules, dark-media pill, Avatar still uses its own dot tokens, count badge. |
| Assessment card | `specs/campus/assessment-card.pdf` | n/a | `campus/domain/AssessmentCard` | `campus-domain-assessment-card--guidelines`, `--playground` | built | First Domain component. New tokens (Campus only): primitives `size.112`, `size.260`; semantics `size.card.*`, `shadow.card(-hover)`, `color.surface.inverse` (grey 950), `space.card-grid-gap`, `space.card-text-gap`, `space.card-inset`; component group `assessment-card`. Cover art uses the Avatar tone art because `cover-{tone}.svg` is not in the repo. Icon chip is the surface colour, not frosted. Title line height is the h4 role (20), not 21. Added Lucide icons: shield, code, list-checks. Not built: subject-to-icon mapping beyond `code`, rotate icon for attempts, empty state, Attempted section. |
| Top navigation bar | `specs/campus/top-navigation-bar.pdf` | 2026-11-19 | `campus/components/TopNav` | `campus-components-top-navigation-bar--guidelines`, `--playground` | built | Not yet using the shared Avatar or Icon components |

## Rules this map relies on

- **Imports:** `ai-learn/` and `campus/` never import from each other, and `tooling/` imports from neither. `npm run lint` enforces this (boundaries).
- **Raw values:** component CSS takes every value from its own system's tokens. A line carries `/* raw-ok: <reason> */` only where CSS can't use a custom property: media queries, the visually hidden pattern, and reduced-motion overrides. `npm run lint` enforces this (raw values).
- **Stories:** each component's story file has a Guidelines story (tagged `guidelines`, addon panel hidden) and a Playground story. Multi-part pages use one `<Part>Playground` per part. Extra example stories are allowed.
