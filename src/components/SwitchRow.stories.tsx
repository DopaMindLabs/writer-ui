import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { SwitchRow } from './SwitchRow.js';

export default { title: 'Forms/SwitchRow', component: SwitchRow } satisfies Meta<typeof SwitchRow>;

export const Setting: StoryObj<typeof SwitchRow> = {
  render: function Setting(args) {
    const [checked, setChecked] = useState(false);
    return <div className="w-64"><SwitchRow {...args} label="Show guides" checked={checked} onChange={setChecked} /></div>;
  },
};

export const Disabled: StoryObj<typeof SwitchRow> = { ...Setting, args: { disabled: true } };
