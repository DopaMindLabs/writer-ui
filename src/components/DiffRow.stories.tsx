import type { Meta, StoryObj } from '@storybook/react-vite';
import { DiffRow } from './DiffRow.js';

const meta = {
  title: 'Editing/DiffRow',
  component: DiffRow,
  args: { row: { kind: 'equal', left: '', right: '' } },
  decorators: [
    (Story) => (
      <div className="grid w-[min(560px,100vw-2rem)] max-w-full grid-cols-2 border border-rule text-body-sm">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof DiffRow>;

export default meta;
type Story = StoryObj<typeof meta>;

const LINES = [
  { kind: 'equal', left: 'The bell-keeper rang early.', right: 'The bell-keeper rang early.' },
  { kind: 'changed', left: 'The square was empty.', right: 'The square was almost empty.' },
  { kind: 'removed', left: 'Nobody looked up.', right: '' },
  { kind: 'added', left: '', right: 'Mira walked the long way round.' },
] as const;

export const AllKinds: Story = {
  render: () => <>{LINES.map((row) => <DiffRow key={row.kind} row={row} />)}</>,
};
export const Unchanged: Story = { args: { row: LINES[0] } };
export const Changed: Story = { args: { row: LINES[1] } };
export const Removed: Story = { args: { row: LINES[2] } };
export const Added: Story = { args: { row: LINES[3] } };
