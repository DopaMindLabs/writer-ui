import type { Meta, StoryObj } from '@storybook/react-vite';
import { FormattingButton } from './FormattingButton.js';
import { BoldIcon, ItalicIcon } from '@/elements/icons/index.js';
import { ToolbarSeparator } from './ToolbarSeparator.js';

const meta = {
  title: 'Editing/FormattingButton',
  component: FormattingButton,
  args: { icon: BoldIcon, ariaLabel: 'Bold', onPress: () => {} },
} satisfies Meta<typeof FormattingButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithIcon: Story = { args: { active: false } };
export const Active: Story = { args: { active: true } };
export const WithText: Story = { args: { icon: undefined, label: 'Add comment', ariaLabel: 'Add comment' } };

export const WithSeparator: Story = {
  render: () => (
    <div className="flex items-center gap-0.5 border border-rule bg-paper p-1">
      <FormattingButton icon={BoldIcon} ariaLabel="Bold" active onPress={() => {}} />
      <FormattingButton icon={ItalicIcon} ariaLabel="Italic" onPress={() => {}} />
      <ToolbarSeparator />
      <FormattingButton label="Add comment" ariaLabel="Add comment" onPress={() => {}} />
    </div>
  ),
};
