import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  stories: ['../ai-learn/**/*.stories.@(ts|tsx)', '../campus/**/*.stories.@(ts|tsx)'],
  addons: ['@storybook/addon-a11y', '@storybook/addon-docs'],
  framework: '@storybook/react-vite',
  // The built-in onboarding checklist is not part of the design system.
  features: { sidebarOnboardingChecklist: false } as StorybookConfig['features'],
  core: { disableWhatsNewNotifications: true },
};
export default config;
