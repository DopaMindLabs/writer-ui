import type { Meta, StoryObj } from '@storybook/react-vite';
import { FocusLink } from './FocusLink.js';

const meta = {
  title: 'Navigation/FocusLink',
  component: FocusLink,
  args: { to: '/', focused: false, label: 'Focus mode' },
} satisfies Meta<typeof FocusLink>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Rest: Story = {};
export const Focused: Story = { args: { focused: true, label: 'Leave focus mode' } };
