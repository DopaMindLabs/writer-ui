import { cn } from '@/utils/cn.js';
import { IconButton } from './IconButton.js';
import { Eyebrow } from '@/elements/Eyebrow.js';
import { ZoomInIcon, ZoomOutIcon } from '@/elements/icons/index.js';
import { ButtonBase } from '@/elements/ButtonBase.js';

interface ZoomControlsProps {
  /** Current page scale (1 = 100%). */
  scale: number;
  zoomInLabel: string;
  zoomOutLabel: string;
  resetLabel: string;
  testId?: string;
  className?: string;
  canZoomIn: boolean;
  canZoomOut: boolean;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onResetZoom: () => void;
}

export const ZoomControls = ({
  scale, zoomInLabel, zoomOutLabel, resetLabel, testId, className,
  canZoomIn,
  canZoomOut,
  onZoomIn,
  onZoomOut,
  onResetZoom,
}: ZoomControlsProps) => {
  const zoomPercent = Math.round(scale * 100);

  return (
    <div
      data-testid={testId}
      className={cn('flex items-center gap-1 border border-rule bg-paper px-1 py-0.5', className)}
    >
      <IconButton
        icon={ZoomOutIcon}
        label={zoomOutLabel}
        data-testid={testId && `${testId}-out`}
        onClick={onZoomOut}
        disabled={!canZoomOut}
      />
      <ButtonBase
        data-testid={testId && `${testId}-reset`}
        aria-label={`${String(zoomPercent)}% ${resetLabel}`}
        onClick={onResetZoom}
        className="px-1 hover:bg-paper-2"
      >
        <Eyebrow asChild>
          <span>{zoomPercent}%</span>
        </Eyebrow>
      </ButtonBase>
      <IconButton
        icon={ZoomInIcon}
        label={zoomInLabel}
        data-testid={testId && `${testId}-in`}
        onClick={onZoomIn}
        disabled={!canZoomIn}
      />
    </div>
  );
};
