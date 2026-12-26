import type { Meta, StoryObj } from '@storybook/react-vite';
import { SidebarAddButton } from './SidebarAddButton.js';

const meta = {
  title: 'Navigation/SidebarAddButton',
  component: SidebarAddButton,
  args: { label: 'Section', ariaLabel: 'Add section', onClick: () => {} },
  decorators: [
    (Story) => (
      <div className="w-56 border-r border-rule bg-paper-2 py-3">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof SidebarAddButton>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Hidden until the pointer or the keyboard reaches it. */
export const Default: Story = {};

export const Revealed: Story = {
  render: (args) => (
    <div className="[&_button]:opacity-100">
      <SidebarAddButton {...args} />
    </div>
  ),
};
