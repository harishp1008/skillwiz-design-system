import { registerPanelByStory } from '../tooling/storybook/panel-by-story';
import { registerSystemSwitcher } from '../tooling/storybook/system-switcher';
import { tokenValues as campusTokens } from '../campus/tokens/tokens.generated';
import { tokenValues as aiLearnTokens } from '../ai-learn/tokens/tokens.generated';

registerPanelByStory();

/** Each tab takes its colour from its own system's action token; AI Learn names its primary 'action.primary'. */
const accent = (values: Record<string, string>) => values['color.action.default'] ?? values['color.action.primary'];

registerSystemSwitcher([
  { label: 'AI Learn', idPrefix: 'ai-learn-', home: 'ai-learn-read-me--read-me', accent: accent(aiLearnTokens) },
  { label: 'Campus', idPrefix: 'campus-', home: 'campus-foundations-colour--primitive', accent: accent(campusTokens) },
]);
