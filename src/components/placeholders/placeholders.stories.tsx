import type { Meta, StoryObj } from '@storybook/react-vite';
import { themeSwatches } from '@/palettes.js';
import {
  PlaceholderAccentDots,
  PlaceholderChips,
  PlaceholderInput,
  PlaceholderSlider,
  PlaceholderSwatchRow,
  PlaceholderThemeCards,
  PlaceholderToggle,
} from './index.js';

const THEME_CARDS = [
  { theme: 'Linen', name: 'Linen', note: 'Default' },
  { theme: 'Studio', name: 'Studio', note: 'Neutral' },
  { theme: 'Midnight', name: 'Midnight', note: 'Dark' },
] as const;

const Gallery = () => (
  <div className="flex w-[min(560px,100vw-2rem)] max-w-full flex-col gap-6">
    <div className="flex items-center gap-4">
      <PlaceholderToggle />
      <PlaceholderToggle on />
    </div>
    <PlaceholderChips options={['Off', 'Comfortable', 'Compact']} active={1} />
    <PlaceholderSlider percentage={40} startLabel="S" endLabel="L" valueLabel="40%" />
    <div className="flex items-center gap-3">
      <PlaceholderInput value="My space" />
      <PlaceholderInput value="ABC-123" mono />
    </div>
    <PlaceholderAccentDots />
    <PlaceholderThemeCards cards={THEME_CARDS} activeLabel="On" />
    <PlaceholderSwatchRow
      name="Bone"
      color={themeSwatches.Linen.paper}
      rename="Rename"
      tune="Tune"
    />
  </div>
);

const meta = {
  title: 'Settings/Placeholders',
  component: Gallery,
  parameters: { layout: 'padded' },
} satisfies Meta<typeof Gallery>;

export default meta;
type Story = StoryObj<typeof meta>;

export const All: Story = {};

export const Toggle: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <PlaceholderToggle />
      <PlaceholderToggle on />
    </div>
  ),
};

export const Chips: Story = {
  render: () => (
    <PlaceholderChips options={['Off', 'Comfortable', 'Compact']} active={2} />
  ),
};

export const ThemeCards: Story = {
  render: () => (
    <div className="w-[min(560px,100vw-2rem)] max-w-full">
      <PlaceholderThemeCards cards={THEME_CARDS} activeLabel="On" />
    </div>
  ),
};
