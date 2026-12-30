import type { Meta, StoryObj } from '@storybook/react-vite';
import { SidebarCount } from './SidebarCount.js';

const meta = {
  title: 'Navigation/SidebarCount',
  component: SidebarCount,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof SidebarCount>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = { args: { count: 0 } };
export const Words: Story = { args: { count: 1234, locale: 'en-GB' } };
export const Marked: Story = { args: { count: 6, marked: true } };
