import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Swatch } from './Swatch';

export default { title: 'Forms/Swatch', component: Swatch } satisfies Meta<typeof Swatch>;

export const Palette: StoryObj<typeof Swatch> = {
  render: function Palette() {
    const [selected, choose] = useState('Rust');
    return (
      <div role="group" aria-label="Ink" className="flex gap-3">
        {Object.entries({ Rust: '#a85c44', Moss: '#5f7347', Clear: 'transparent' }).map(([label, colour]) => (
          <Swatch key={label} colour={colour} label={label} selected={selected === label} onSelect={() => choose(label)} />
        ))}
      </div>
    );
  },
};
