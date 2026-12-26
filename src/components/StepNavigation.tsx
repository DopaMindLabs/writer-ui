import { Button } from './Button.js';
import { Icon } from '@/icons/icon.js';
import { ArrowLeft, ArrowRight } from '@/icons/index.js';

interface StepNavigationProps {
  current: number;
  total: number;
  previousLabel: string;
  nextLabel: string;
  positionLabel: string;
  onPrevious: () => void;
  onNext: () => void;
  variant: 'arrows' | 'text';
}

/** Uses one-based positions. Hosts choose the wording for each step. */
export const StepNavigation = ({
  current, total, previousLabel, nextLabel, positionLabel, onPrevious, onNext, variant,
}: StepNavigationProps) => {
  const arrows = variant === 'arrows';
  return (
    <div className={arrows ? 'flex items-center gap-2' : 'flex items-center justify-between gap-2'}>
      <Button
        kind="secondary"
        size="sm"
        aria-label={arrows ? previousLabel : undefined}
        disabled={current <= 1}
        onClick={onPrevious}
      >
        {arrows ? <Icon icon={ArrowLeft} /> : previousLabel}
      </Button>
      {arrows ? (
        <span className="font-sans text-[12px] text-ink-3">{positionLabel}</span>
      ) : (
        <p role="status" aria-live="polite" className="font-sans text-[12px] text-ink-2">{positionLabel}</p>
      )}
      <Button
        kind="secondary"
        size="sm"
        aria-label={arrows ? nextLabel : undefined}
        disabled={current >= total}
        onClick={onNext}
      >
        {arrows ? <Icon icon={ArrowRight} /> : nextLabel}
      </Button>
    </div>
  );
};
