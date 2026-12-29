import type { Meta, StoryObj } from '@storybook/react-vite';
import { ChipGroup } from './ChipGroup.js';
import { ControlRow } from './ControlRow.js';
import { PillToggle } from './PillToggle.js';

const meta = {
  title: 'Layout/ControlRow',
  component: ControlRow,
  args: { label: 'Status', children: null },
  decorators: [
    (Story) => (
      <div className="w-72">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ControlRow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithChips: Story = {
  args: {
    children: (
      <ChipGroup
        label="Status"
        options={[{ label: 'Draft', value: 'draft' }, { label: 'Final', value: 'final' }]}
        value="draft"
      />
    ),
  },
};
export const WithSwitch: Story = {
  args: { label: 'Locked', children: <PillToggle on label="Locked" onToggle={() => {}} /> },
};
