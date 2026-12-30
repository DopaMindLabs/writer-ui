import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { palettes } from '@/palettes.js';
import { Slider, type SliderProps } from './Slider.js';

const InteractiveSlider = ({ value: initialValue, ...props }: SliderProps) => {
  const [value, setValue] = useState(initialValue);
  return <Slider {...props} value={value} onChange={setValue} />;
};

const meta = {
  title: 'Forms/Slider',
  component: Slider,
  args: { label: 'Reading width', value: 60, onChange: () => {} },
  decorators: [(Story) => <div className="w-60"><Story /></div>],
  render: (args) => <InteractiveSlider key={args.value} {...args} />,
} satisfies Meta<typeof Slider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Line: Story = {};

/** The track grows from thin to thick, so its shape shows what dragging does. */
export const Wedge: Story = { args: { label: 'Stroke width', track: 'wedge', min: 1, max: 40, value: 22 } };

/** Fills from the middle, for more or less than normal. */
export const Centre: Story = { args: { label: 'Brightness', track: 'centre', min: -50, max: 50, value: 20 } };

/** Fades from see-through to the colour in use. */
export const Opacity: Story = {
  args: { label: 'Opacity', track: 'opacity', colour: palettes.light['presence-1'], value: 80 },
};

export const Disabled: Story = { args: { disabled: true } };
