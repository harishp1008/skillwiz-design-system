# Migration plan: one repo, two independent design systems

Branch: `feat/two-systems` (created from `main` at `1493b85`). `main` is not touched or merged.
Status: **Steps 1–3 done. Step 4 is waiting for the AI Learn audit values.** Approved 29 Nov 2026 with the proposed defaults.

## 0. Which system is which

The brief says AI Learn is "the existing one (indigo #5B47FF, Inter, pill buttons)". The closing note says the opposite: everything built so far belongs to Campus, and AI Learn starts empty. The repo agrees with the closing note:

| Evidence | Value in repo |
|---|---|
| Action colour | `color.blue.600` = #0071EB, focus ring `#0071EB` at 30% |
| Font | Karla, self-hosted through `@fontsource/karla` |
| Control radius | `radius.control` = 6px; buttons are not pills |
| Indigo #5B47FF or Inter | Not found anywhere in `src`, `tokens` or `docs` |

This plan follows that reading:

- **Campus** = the existing system, moved and renamed. This is the system that must stay pixel-identical.
- **AI Learn** = a new, empty system: Storybook section, folders and a placeholder only.

The "pixel-identical" rule therefore applies to Campus. Please confirm (Decision D1).

## 1. Inventory (working tree on `feat/two-systems`)

### Uncommitted work carried over from `main`

The Breadcrumb component, three icons (`chevron-right`, `arrow-left`, `ellipsis`) and the matching tokens are uncommitted. They were carried onto the branch. The baseline includes them. Proposed: commit them on this branch as the first commit, before any move (D2).

### Source

| Area | Path | Contents |
|---|---|---|
| Tokens (source) | `tokens/primitive.json`, `semantic.json`, `component.json` | 1146 tokens: primitive 143, semantic 199, component 804. 67 flagged as provisional, unresolved or retired. |
| Tokens (generated) | `src/styles/tokens.css`, `src/tokens/tokens.generated.ts` | `--sw-*` CSS variables plus typed metadata |
| Global styles | `src/styles/index.css`, `base.css`, `fonts.css` | Karla 400/500/600/700, box-sizing reset |
| Components | `src/components/` | Avatar, Badge, Breadcrumb, Button, Checkbox, Chip, ChipTagBadge (docs only), Dropdown (Select and Menu), Icon, Tabs, Tag, TextInput, Textarea, Toggle, TopNav |
| Component-shared code | `src/components/shared/` | `labelIcons.tsx`, `truncate.ts`, `docs/SourceLinks.tsx`. All use `--sw-*` tokens, so they are Campus code, not tooling. |
| Docs chrome | `src/components/Button/docs/ButtonGuidelines.module.css` | Shared by every Guidelines page through `import base from …`. Campus design values, so it stays in Campus. |
| Foundation stories | `docs/` | Colour, Typography, Spacing, Border radius, Tokens; `foundations.tsx` |
| Token build | `scripts/build-tokens.ts` (+ test, 20 tests) | Enforces Primitive → Semantic → Component. Hard-codes the `--sw-` prefix and the `tokens/` paths. |
| Storybook | `.storybook/main.ts`, `preview.ts`, `manager.ts` | `preview.ts` imports `src/styles/index.css` globally. `manager.ts` hides the addon panel on stories tagged `guidelines`. |
| Library build | `vite.config.ts`, `tsconfig.build.json` | One entry: `src/index.ts` → `dist/` |
| CI | `.github/workflows/deploy-storybook.yml` | Runs on push to `main` only: `npm run check` then `build-storybook`. It will not run on this branch. |
| Lint | none | There is no ESLint or Stylelint config and no lint script. |
| Specs | none in repo | The component PDFs were attached in chat. They are not committed. |

### Storybook stories (53)

| Title | Stories |
|---|---|
| Foundations/Colour | 2 |
| Foundations/Typography, Spacing, Border radius, Tokens | 1 each |
| Icons/Icon set | 3 |
| Components/Avatar, Breadcrumb, Checkbox, Text input | 4 each |
| Components/Button, Top navigation bar | 2 each |
| Components/Chip, tag & badge | 7 |
| Components/Select, dropdown & menu | 5 |
| Components/Tabs | 6 |
| Components/Textarea, Toggle | 3 each |

Nine components have more than the two conventional stories (Guidelines + Playground). Their extra stories are Composer, Search, Password, Collapsed, Back, Group and similar (D6). The full story ID list is in `.baseline/manifest.json`.

### Raw values in component CSS (not docs)

These are the hits a "no raw design values" lint rule would find today. All are structural, not design values:

| Kind | Where |
|---|---|
| `1px` hairline borders | Chip, Tag |
| `1px` inset ring | Toggle disabled track |
| `1px` screen-reader-only boxes | Tag, Badge, TopNav, Textarea |
| `margin-top: 1px` icon nudge | Checkbox, TextInput, Textarea |
| Breakpoints `480px`, `640px` | TextInput, Breadcrumb |
| Reduced-motion `0s` / `2s` | Chip, TopNav, Dropdown, Toggle |
| Spinner `700ms` | Toggle |

Docs CSS (`*/docs/*.module.css`) has 6–14 raw values per file. It is page layout, not component design.

## 2. Checks run (all pass)

| Check | Result |
|---|---|
| `tokens:check` | Up to date, 1146 tokens |
| `test:tokens` | 20 pass, 0 fail |
| `typecheck` (`tsc --noEmit`) | Pass |
| Library build (`vite build` + `.d.ts`) | Pass, `dist/index.js` 472 kB |
| `build-storybook` | Pass |
| Lint | Not run: no linter is configured |

## 3. Visual baseline

All 53 stories were screenshotted:

- **Setup:** headless Chrome, 1280 × 900, full page, scale 1.
- **Stable rendering:** animations and transitions off, caret hidden, fonts loaded before capture.
- **Saved to:** `.baseline/`, excluded locally through `.git/info/exclude` and not committed:
  - `baseline.tgz` with the PNGs
  - `manifest.json` with story ID → title, name and SHA-256
  - `storybook-static-baseline.tgz`, the built Storybook

**Stability.** Two runs were compared. 52 of 53 stories are byte-identical between runs. `components-top-navigation-bar--playground` differs by 98 pixels, at most 2/255 per channel. That is anti-aliasing on the badge counts, so the comparison will allow ≤ 2/255 on that one story only.

**Comparing after the move.** Story IDs change after the move: `components-button--guidelines` becomes `campus-components-button--guidelines`. The comparison uses an explicit old → new ID map. Every baseline story must map to exactly one new story with a zero pixel diff.

## 4. Target structure

```
ai-learn/
  tokens/foundation/        (empty, README: "no values yet")
  tokens/semantic/          (empty)
  components/               (empty)
  styles/                   tokens.css generated from the empty set, no font yet
  stories/Overview.stories.tsx   placeholder page, AI Learn section
  index.ts
campus/
  tokens/foundation/primitive.json      ← git mv tokens/primitive.json
  tokens/semantic/semantic.json         ← git mv tokens/semantic.json
  tokens/component/component.json       ← git mv tokens/component.json   (D3)
  styles/ tokens.css (generated, --cmp-*), fonts.css, base.css, index.css
  tokens/tokens.generated.ts
  components/<Name>/…                    ← git mv src/components/<Name>
  components/shared/…                    ← git mv src/components/shared
  foundations/*.stories.tsx, foundations.tsx  ← git mv docs/*
  index.ts                               ← git mv src/index.ts
tooling/                      no design values
  tokens/build-tokens.ts (+ .test.ts)    ← git mv scripts/*, takes --system ai-learn|campus
  storybook/panel-by-story.ts            ← from .storybook/manager.ts
  storybook/spec.ts                      `parameters.spec` type and a check that every story sets it
  lint/boundaries.ts                     blocks imports between ai-learn/ and campus/
  lint/raw-values.ts                     blocks hex, rgb(), px, ms, rem in component CSS outside var()
  visual/compare.py                      baseline diff
specs/
  campus/*.pdf                           (D5)
  ai-learn/
.storybook/   main.ts (both story globs), manager.ts, preview.ts (no global CSS)
SPEC_MAP.md
MIGRATION_PLAN.md
```

### Renames: Campus only, names change and values do not

- **CSS variables:** `--sw-*` → `--cmp-*`. The generator writes them. Component CSS and TSX are rewritten with one scripted `sed` pass that renames every `--sw-` to `--cmp-`. No value changes, so the output should be pixel-identical.
- **Story titles:** `Foundations/…` → `Campus/Foundations/…`, `Components/…` → `Campus/Components/…`, `Icons/…` → `Campus/Icons/…`.
- **Package exports:** `@skillwiz/design-system/campus` and `@skillwiz/design-system/ai-learn` replace the single root export (D7).

### Storybook split

- **`main.ts`:** loads `../ai-learn/**/*.stories.tsx` and `../campus/**/*.stories.tsx`. Root order: AI Learn, then Campus.
- **No global CSS in `preview.ts`.** Each system has a decorator applied through its stories' `meta`, or through a title-based global decorator in `preview.ts`.
- **Campus decorator:** imports only `campus/styles/index.css`, which brings in the `--cmp-*` tokens and Karla.
- **AI Learn decorator:** imports only `ai-learn/styles/index.css`, which is empty for now.
- **CSS scoping, so one system's styles can't leak into the other's stories in the same Storybook tab:** each system's token file is scoped to a root class (`.cmp-root`, `.ail-root`) that its decorator wraps around the story. `:root` is not used. Campus components still resolve the same values inside `.cmp-root`, so they stay pixel-identical; this is checked by the diff.
- **`manager.ts`:** keeps the "Guidelines hides the addon panel" rule, moved to `tooling/storybook/`.
- **`parameters.spec = { source, version }`:** added to every story's `meta`. A tooling test fails if any story lacks it.

### Lint (new, tooling only)

- `npm run lint` runs two small Node scripts. No ESLint or Stylelint dependency is added (D8).
  - **`boundaries`:** fails on any import from `ai-learn/` that resolves into `campus/`, or the reverse. Also fails if `tooling/` imports from either system.
  - **`raw-values`:** fails on hex, `rgb()`/`hsl()`, or a number with `px`/`ms`/`s`/`rem`/`em` in `*/components/**/*.module.css`, outside `var()` and `calc()` token arguments. Docs CSS (`*/docs/`) is excluded (D4).
- `npm run check` becomes: tokens check (both systems), token tests, lint, typecheck, build, then the spec-parameter test.

### SPEC_MAP.md

One row per component: system, spec file, code path, story IDs, status (stable / provisional / placeholder) and gaps. The gaps come from the "choices to check" notes recorded for each component. Generated once from the story index, then kept by hand.

## 5. Steps and commits (all on `feat/two-systems`)

1. Commit the carried-over Breadcrumb work (if D2 = yes).
2. **Step 2: move.** `git mv` everything into `campus/`. Rename the prefix `--sw-` → `--cmp-`. Retitle the stories. Update paths in the token build. Then:
   - Run typecheck, token tests and Storybook build.
   - Run the visual diff against the baseline.
   - **Pass condition:** zero pixel difference on 52 stories, ≤ 2/255 on TopNav Playground.
3. **Step 3: tooling and Storybook.**
   - Move the scripts and the manager addon into `tooling/`.
   - Make the token build take a system argument.
   - Add the lint scripts.
   - Split the Storybook decorators and scope each system's CSS.
   - Add `parameters.spec` to every story.
   - Create the `ai-learn/` placeholder section.
   - Write SPEC_MAP.md.
   - Re-run the visual diff.
4. **Step 4: foundation scaffold.** Per the brief this is "Campus foundation tokens and Foundation stories from the audit values I'll provide". Campus already has foundations, so this probably means AI Learn (D9). **Stop and report.**

## Decisions needed

| # | Question | Proposed default |
|---|---|---|
| D1 | Existing system = **Campus**, new empty system = **AI Learn**? | Yes, as the repo shows |
| D2 | Commit the uncommitted Breadcrumb work on this branch before moving? | Yes, as its own commit |
| D3 | The brief lists `tokens/foundation` and `tokens/semantic` only. Campus also has 804 component tokens. Where do they go? | `campus/tokens/component/` as a third tier, keeping Primitive → Semantic → Component |
| D4 | The raw-value lint flags structural `1px` hairlines and screen-reader boxes, breakpoints (`480`, `640`), reduced-motion `0s`/`2s`, the spinner `700ms`, and icon nudges `1px`. Tokenise these (adds tokens, no visual change) or allow-list them? | Tokenise the design ones: hairline width, breakpoints, spinner duration, icon nudge. Allow-list `1px` inside the sr-only pattern and `0s` under reduced motion. |
| D5 | Spec PDFs are not in the repo. The Checkbox, Text input, Toggle, Textarea and Breadcrumb PDFs are in this chat. Button, Tabs, Select, Chip, Top nav, Avatar and the Icon references are not. | Commit the five I have to `specs/campus/`. Mark the rest "spec missing" in SPEC_MAP.md with `version: 'unknown'` until you send them. |
| D6 | Nine components have extra stories beyond Guidelines + Playground. Keep them, or fold them into Playground controls? | Keep them for now, tagged `example`. Removing them would drop baseline coverage. Revisit after the split. |
| D7 | Package exports: two sub-paths (`/campus`, `/ai-learn`) or two packages? | Two sub-paths in one package. The root export is removed. |
| D8 | Lint as two small Node scripts (no new deps), or add ESLint `no-restricted-imports` + Stylelint? | Node scripts: fewer dependencies, same rules. |
| D9 | Step 4 says "Campus foundation tokens from the Campus audit values". Campus already has them. Do you mean **AI Learn** foundations (#5B47FF, Inter, pill radius) from an AI Learn audit? | AI Learn. I'll wait for the audit file and invent no values. |
| D10 | AI Learn font: Inter is not installed. Add `@fontsource/inter` now (self-hosted, like Karla) or in step 4? | Step 4, with the audit |
| D11 | Your screenshot shows a custom sidebar: an AI Learn / Campus switch, a "Find in AI Learn" field, category groups (Foundations, Action, Form, Progress) and a spec badge on each page. Storybook's native sidebar gives two root sections, not a switch. Build a custom manager switcher that filters the sidebar, or use native sections? | Native sections in step 3, plus a spec badge in each Guidelines page header read from `parameters.spec`. The switcher is a follow-up if you want it. |
| D12 | Group Campus components by category (Action / Form / Navigation / Display) as in the screenshot, or keep the flat `Components/` list? | Keep flat until the split is verified. Categories change story IDs a second time. |
| D13 | CI deploys Storybook only from `main`. Should the branch get a check-only workflow (no deploy)? | Yes: `npm run check` on push to `feat/two-systems` |

## Progress

| Step | Commits | Result |
|---|---|---|
| 1 | — | Inventory, checks, baseline (53 stories) |
| 2 | `Move the existing design system into campus/` (pure `git mv`, history kept), `Rename Campus CSS variables to --cmp-*…` | 53 of 53 stories pixel-identical once renamed labels are mapped back |
| 3 | `Split tooling and Storybook into AI Learn and Campus` | 52 of 53 pixel-identical. The All tokens page differs only by its new rows: 8 tokens added under D4. |

**Deviations from the plan**

- **CSS scoping:** tokens stay on `:root`, not on `.cmp-root` / `.ail-root`. Each story's decorator puts only its own system's stylesheet in the page and removes the other, and the `--cmp-` / `--ail-` prefixes keep the systems apart in an app. A wrapper class would have added nothing and risked layout changes.
- **Spec badge:** not added to the Guidelines headers yet. It would change every Guidelines page, and step 3 had to stay pixel-identical. It is a follow-up.
- **Visual harness:** fresh page per story. Shooting stories in one long-lived page caused 1–2/255 anti-aliasing noise that depended on which stories rendered before. The baseline was re-shot the same way from the saved baseline build (`.baseline/storybook-static-baseline.tgz`).
