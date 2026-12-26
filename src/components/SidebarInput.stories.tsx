import type { Meta, StoryObj } from '@storybook/react-vite';
import { SidebarInput } from './SidebarInput.js';

const meta = {
  title: 'Navigation/SidebarInput',
  component: SidebarInput,
  args: {
    label: 'Document name',
    placeholder: 'Untitled',
    value: '',
    onChange: () => {},
    onKeyDown: () => {},
    onBlur: () => {},
  },
  decorators: [
    (Story) => (
      <div className="w-56 border-r border-rule bg-paper-2 py-3">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof SidebarInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {};
export const Filled: Story = { args: { value: 'The bell-keeper' } };
export const Indented: Story = { args: { value: 'Chapter 02', indented: true } };
