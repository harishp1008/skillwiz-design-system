import type { Preview } from '@storybook/react-vite';
import { withSystemStyles } from '../tooling/storybook/system-styles';
import { aiLearnStorybook } from '../ai-learn/storybook';
import { campusStorybook } from '../campus/storybook';

const preview: Preview = {
  // Each story gets only its own system's tokens and font, picked from its title's first segment.
  decorators: [withSystemStyles([aiLearnStorybook, campusStorybook])],
  parameters: {
    controls: { matchers: { color: /(background|color)$/i, date: /Date$/i } },
    options: { storySort: { order: ['AI Learn', ['Read me', 'Foundations', 'Components'], 'Campus', ['Foundations', 'Icons', 'Components', 'Domain']] } },
  },
};
export default preview;
