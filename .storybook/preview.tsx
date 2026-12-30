import type { Decorator, Preview } from '@storybook/react-vite';
import { useLayoutEffect } from 'react';
import { MemoryRouter } from 'react-router-dom';
import { themeNames } from '@/palettes.js';
import { TooltipProvider } from '@/elements/Tooltip/index.js';
import '@fontsource/geist/400.css';
import '@fontsource/geist/500.css';
import '@fontsource/geist-mono/400.css';
import '@fontsource/source-serif-4/400.css';
import '@fontsource/source-serif-4/400-italic.css';
import '@/styles/index.scss';
import './preview.scss';

const WithTheme: Decorator = (Story, { globals }) => {
  const theme = themeNames.find((value) => value === globals.theme) ?? 'light';
  const iconsOn = globals.iconsOn === 'filled' ? 'filled' : 'ink';
  // Portalled dialogs and menus inherit from the document, outside the story root.
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.iconsOn = iconsOn;
  }, [theme, iconsOn]);
  return (
    <MemoryRouter>
      <TooltipProvider delayDuration={0}>
        <Story />
      </TooltipProvider>
    </MemoryRouter>
  );
};

const preview: Preview = {
  tags: ['autodocs'],
  initialGlobals: { theme: 'light', iconsOn: 'ink' },
  globalTypes: {
    theme: {
      description: 'Writer UI theme',
      toolbar: { title: 'Theme', icon: 'paintbrush', items: [...themeNames], dynamicTitle: true },
    },
    iconsOn: {
      description: 'Icon buttons that are on',
      toolbar: {
        title: 'Icons that are on',
        icon: 'button',
        items: [{ value: 'ink', title: 'Black icon' }, { value: 'filled', title: 'Filled' }],
        dynamicTitle: true,
      },
    },
  },
  parameters: {
    layout: 'centered',
    options: {
      storySort: {
        method: 'alphabetical',
        order: [
          'Foundations',
          ['Colours', 'TextAndRules', 'InterfaceIcons', 'AppIcons'],
          'Typography',
          'Atoms',
          'Forms',
          'Status',
          'Navigation',
          'Menus',
          'Overlays',
          'Settings',
          'Media',
          'Layout',
          'Editing',
          'Accessibility',
        ],
      },
    },
    a11y: { test: 'error' },
    backgrounds: { disable: true },
  },
  decorators: [WithTheme],
};

export default preview;
