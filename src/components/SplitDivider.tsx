import { cn } from '@/utils/cn.js';
import type { SplitDividerControls } from './Split.types.js';
import { MIN_PERCENT, MAX_PERCENT, EVEN_SPLIT } from './splitPaneConfig.js';

export const SplitDivider = ({ controls, label }: { controls: SplitDividerControls; label: string }) => {
  const { percentage, isStacked, commitPercentage } = controls;
  return (
    <div
      data-testid="split-divider"
      role="separator"
      aria-orientation={isStacked ? 'horizontal' : 'vertical'}
      aria-valuemin={MIN_PERCENT}
      aria-valuemax={MAX_PERCENT}
      aria-valuenow={Math.round(percentage)}
      aria-label={label}
      tabIndex={0}
      onPointerDown={controls.onPointerDown}
      onPointerMove={controls.onPointerMove}
      onPointerUp={controls.onPointerUp}
      onPointerCancel={controls.onPointerCancel}
      onLostPointerCapture={controls.onPointerCancel}
      onKeyDown={controls.onKeyDown}
      onDoubleClick={() => { commitPercentage(EVEN_SPLIT); }}
      className={cn(
        'group relative flex shrink-0 touch-none items-stretch bg-rule outline-none hover:bg-ink/30 focus-visible:bg-ink/40',
        isStacked ? 'h-1 cursor-row-resize' : 'w-1 cursor-col-resize',
      )}
    >
      <span
        className={cn(
          'absolute',
          isStacked ? 'inset-x-0 -top-1.5 h-4' : 'inset-y-0 -left-1.5 w-4',
        )}
        aria-hidden
      />
    </div>
  );
};
