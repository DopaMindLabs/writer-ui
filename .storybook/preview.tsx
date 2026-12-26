import type { Decorator, Preview } from '@storybook/react-vite';
import { useLayoutEffect } from 'react';
import { MemoryRouter } from 'react-router-dom';
import { themeNames } from '@/palettes.js';
import { TooltipProvider } from '@/components/Tooltip/index.js';
import '@fontsource/geist/400.css';
import '@fontsource/geist/500.css';
import '@fontsource/geist/600.css';
import '@fontsource/geist-mono/400.css';
import '@fontsource/source-serif-4/400.css';
import '@fontsource/source-serif-4/400-italic.css';
import '@/styles/index.css';
import './preview.css';

const WithTheme: Decorator = (Story, { globals }) => {
  const theme = themeNames.find((value) => value === globals.theme) ?? 'light';
  // Portalled dialogs and menus inherit from the document, outside the story root.
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);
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
  initialGlobals: { theme: 'light' },
  globalTypes: {
    theme: {
      description: 'Writer UI theme',
      toolbar: { title: 'Theme', icon: 'paintbrush', items: [...themeNames], dynamicTitle: true },
    },
  },
  parameters: {
    layout: 'centered',
    // The order of the Design System page.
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
