import { IconButton } from './IconButton.js';
import { ChevronLeft, ChevronRight } from '@/icons/index.js';
import type { Dispatch, SetStateAction } from 'react';

interface PaginationProps {
  previousLabel: string;
  nextLabel: string;
  testId?: string;
  currentPage: number;
  totalPages: number;
  onSetPage: Dispatch<SetStateAction<number>>;
}

export const Pagination = ({
  currentPage, totalPages, onSetPage, previousLabel, nextLabel, testId,
}: PaginationProps) => {
  return (
    <span className="flex items-center gap-2 writer-caption">
      <IconButton
        icon={ChevronLeft}
        label={previousLabel}
        onClick={() => { onSetPage((page) => Math.max(0, page - 1)); }}
        disabled={currentPage === 0}
        iconSize="xs"
        className="writer-icon-inline"
        data-testid={testId && `${testId}-prev-page`}
      />
      <span data-testid={testId && `${testId}-page-indicator`}>
        {currentPage + 1}/{totalPages}
      </span>
      <IconButton
        icon={ChevronRight}
        label={nextLabel}
        onClick={() => { onSetPage((page) => Math.min(totalPages - 1, page + 1)); }}
        disabled={currentPage >= totalPages - 1}
        iconSize="xs"
        className="writer-icon-inline"
        data-testid={testId && `${testId}-next-page`}
      />
    </span>
  );
};
