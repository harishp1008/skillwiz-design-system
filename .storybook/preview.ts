import type { Preview } from '@storybook/react-vite';
import { withSystemStyles } from '../tooling/storybook/system-styles';
import { gatewayStorybook } from '../gateway/storybook';
import { campusStorybook } from '../campus/storybook';

const preview: Preview = {
  // Each story gets only its own system's tokens and font, picked from its title's first segment.
  decorators: [withSystemStyles([gatewayStorybook, campusStorybook])],
  parameters: {
    controls: { matchers: { color: /(background|color)$/i, date: /Date$/i } },
    options: { storySort: { order: ['Gateway', ['Read me', 'Foundations', 'Icons', 'Components', 'Patterns', ['Top navigation', ['Top navigation bar', 'Streak popover', 'Search popover'], 'Table', ['Table cell', 'Data table'], 'Dialog', ['Dialog', 'Confirmation dialog']], 'Alert banner', 'Domain'], 'Campus', ['Foundations', 'Icons', 'Components', 'Domain']] } },
  },
};
export default preview;
