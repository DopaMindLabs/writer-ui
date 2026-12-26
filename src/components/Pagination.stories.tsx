import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Pagination } from './Pagination.js';

const meta = {
  title: 'Navigation/Pagination',
  component: Pagination,
  args: { previousLabel: 'Previous', nextLabel: 'Next', currentPage: 0, totalPages: 4, onSetPage: () => {} },
} satisfies Meta<typeof Pagination>;

export default meta;
type Story = StoryObj<typeof meta>;

const Pages = ({ start }: { start: number }) => {
  const [page, setPage] = useState(start);
  return (
    <Pagination
      previousLabel="Previous"
      nextLabel="Next"
      currentPage={page}
      totalPages={4}
      onSetPage={setPage}
    />
  );
};

export const First: Story = { render: () => <Pages start={0} /> };
export const Middle: Story = { render: () => <Pages start={1} /> };
export const Last: Story = { render: () => <Pages start={3} /> };
