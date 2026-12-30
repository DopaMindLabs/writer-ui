import { IconButton } from './IconButton.js';
import { ChevronLeftIcon, ChevronRightIcon } from '@/elements/icons/index.js';
import { Eyebrow } from '@/elements/Eyebrow.js';

export interface PageControlsProps {
  page: number;
  total: number;
  placement: 'floating' | 'footer';
  previousLabel: string;
  nextLabel: string;
  positionLabel: string;
  onPrevious: () => void;
  onNext: () => void;
  testId?: string;
}

export const PageControls = ({
  page, total, placement, previousLabel, nextLabel, positionLabel, onPrevious, onNext, testId,
}: PageControlsProps) => {
  const floating = placement === 'floating';
  return (
    <div
      data-testid={testId}
      className={floating
        ? 'absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1 border border-rule bg-paper px-1 py-0.5'
        : 'flex items-center justify-center gap-1 border-t border-rule px-1 py-1'}
    >
      <IconButton
        icon={ChevronLeftIcon}
        className="rtl:rotate-180"
        label={previousLabel}
        data-testid={testId && `${testId}-prev`}
        onClick={onPrevious}
        disabled={page <= 1}
      />
      <Eyebrow
        aria-live="polite"
        aria-label={positionLabel}
        className="whitespace-nowrap px-1 tabular-nums"
      >
        {page} / {total}
      </Eyebrow>
      <IconButton
        icon={ChevronRightIcon}
        className="rtl:rotate-180"
        label={nextLabel}
        data-testid={testId && `${testId}-next`}
        onClick={onNext}
        disabled={page >= total}
      />
    </div>
  );
};
