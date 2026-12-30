import type { Meta, StoryObj } from '@storybook/react-vite';
import { ProgressBar } from './ProgressBar.js';

const meta = {
  title: 'Status/ProgressBar',
  component: ProgressBar,
  args: { label: 'Time used', value: 8, max: 11, valueText: '8 of 11 minutes' },
  decorators: [(Story) => <div className="w-80"><Story /></div>],
} satisfies Meta<typeof ProgressBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Late: Story = {};
export const Early: Story = { args: { value: 1, valueText: '1 of 11 minutes' } };
