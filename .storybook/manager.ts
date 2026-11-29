import { registerPanelByStory } from '../tooling/storybook/panel-by-story';
import { registerSystemSwitcher } from '../tooling/storybook/system-switcher';
import { tokenValues as campusTokens } from '../campus/tokens/tokens.generated';
import { tokenValues as aiLearnTokens } from '../ai-learn/tokens/tokens.generated';

registerPanelByStory();

/** Each tab takes its colour from its own system's action token; AI Learn has none until its audit lands. */
const accent = (values: Record<string, string>) => values['color.action.default'];

registerSystemSwitcher([
  { label: 'AI Learn', idPrefix: 'ai-learn-', home: 'ai-learn-overview--overview', accent: accent(aiLearnTokens) },
  { label: 'Campus', idPrefix: 'campus-', home: 'campus-foundations-colour--primitive', accent: accent(campusTokens) },
]);
