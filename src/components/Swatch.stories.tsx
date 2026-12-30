import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { palettes } from '@/palettes.js';
import { Swatch } from './Swatch.js';

const colours = {
  Orange: palettes.light['presence-1'],
  Emerald: palettes.light['presence-3'],
  Clear: 'transparent',
};

export default { title: 'Forms/Swatch', component: Swatch } satisfies Meta<typeof Swatch>;

export const Palette: StoryObj<typeof Swatch> = {
  render: function Palette() {
    const [selected, choose] = useState('Orange');
    return (
      <div role="group" aria-label="Ink" className="flex gap-3">
        {Object.entries(colours).map(([label, colour]) => (
          <Swatch key={label} colour={colour} label={label} selected={selected === label} onSelect={() => choose(label)} />
        ))}
      </div>
    );
  },
};

/** Tab to the selected colour to see the thicker focus ring outside the selection. */
export const EnhancedFocus: StoryObj<typeof Swatch> = {
  ...Palette,
  decorators: [(Story) => <div data-focus="enhanced"><Story /></div>],
};
