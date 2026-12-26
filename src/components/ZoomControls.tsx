import { cn } from '../lib/cn.js';
import { IconButton } from '../icons/icon.js';
import { Eyebrow } from './Eyebrow.js';
import { ZoomIn, ZoomOut } from '../icons/index.js';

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
  const pct = Math.round(scale * 100);

  return (
    <div
      data-testid={testId}
      className={cn('flex items-center gap-1 border border-rule bg-paper px-1 py-0.5', className)}
    >
      <IconButton
        icon={ZoomOut}
        label={zoomOutLabel}
        data-testid={testId && `${testId}-out`}
        onClick={onZoomOut}
        disabled={!canZoomOut}
      />
      <button
        type="button"
        data-testid={testId && `${testId}-reset`}
        aria-label={resetLabel}
        onClick={onResetZoom}
        className="px-1 hover:bg-paper-2 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink"
      >
        <Eyebrow asChild>
          <span>{pct}%</span>
        </Eyebrow>
      </button>
      <IconButton
        icon={ZoomIn}
        label={zoomInLabel}
        data-testid={testId && `${testId}-in`}
        onClick={onZoomIn}
        disabled={!canZoomIn}
      />
    </div>
  );
};
