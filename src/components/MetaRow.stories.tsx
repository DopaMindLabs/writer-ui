import type { Meta, StoryObj } from '@storybook/react-vite';
import { MetaRow } from './MetaRow.js';

const meta = {
  title: 'Layout/MetaRow',
  component: MetaRow,
  args: { label: 'Words', value: '1,204 / 1,500' },
  decorators: [
    (Story) => (
      <div className="w-72">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof MetaRow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Warning: Story = { args: { label: 'Backup', value: '14 days ago', warning: true } };

/** The Info tab of the document inspector. */
export const DocumentInfo: Story = {
  render: () => (
    <>
      <MetaRow label="Words" value="1,204 / 1,500" />
      <MetaRow label="Time" value="22:14 · today" />
      <MetaRow label="Created" value="14 days ago" />
      <MetaRow label="Section" value="Manuscript" />
      <MetaRow label="Status" value="Draft" />
    </>
  ),
};
