import { fileURLToPath } from 'node:url';
import type { StorybookConfig } from '@storybook/react-vite';
import { mergeConfig } from 'vite';
import tailwind from '@tailwindcss/postcss';

const config: StorybookConfig = {
  framework: '@storybook/react-vite',
  staticDirs: [{ from: '../src/icons/web', to: '/icons/web' }],
  stories: ['../src/**/*.stories.@(ts|tsx)'],
  addons: ['@storybook/addon-a11y', '@storybook/addon-docs'],
  viteFinal: (base) => mergeConfig(base, {
    resolve: {
      alias: {
        '@/styles': fileURLToPath(new URL('../styles', import.meta.url)),
        '@': fileURLToPath(new URL('../src', import.meta.url)),
      },
    },
    css: { postcss: { plugins: [tailwind()] } },
  }),
};

export default config;
