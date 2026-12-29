import { cn } from '@/utils/cn.js';
import type { SplitDividerControls } from './Split.types.js';
import { MIN_PCT, MAX_PCT, SNAP_PCT } from './splitPaneConfig.js';

export const SplitDivider = ({ controls, label }: { controls: SplitDividerControls; label: string }) => {
  const { pct, stacked, commitPct } = controls;
  return (
    <div
      data-testid="split-divider"
      role="separator"
      aria-orientation={stacked ? 'horizontal' : 'vertical'}
      aria-valuemin={MIN_PCT}
      aria-valuemax={MAX_PCT}
      aria-valuenow={Math.round(pct)}
      aria-label={label}
      tabIndex={0}
      onPointerDown={controls.onPointerDown}
      onPointerMove={controls.onPointerMove}
      onPointerUp={controls.onPointerUp}
      onPointerCancel={controls.onPointerCancel}
      onKeyDown={controls.onKeyDown}
      onDoubleClick={() => { commitPct(SNAP_PCT); }}
      className={cn(
        'group relative flex shrink-0 touch-none items-stretch bg-rule outline-none hover:bg-ink/30 focus-visible:bg-ink/40',
        stacked ? 'h-1 cursor-row-resize' : 'w-1 cursor-col-resize',
      )}
    >
      <span
        className={cn(
          'absolute',
          stacked ? 'inset-x-0 -top-1.5 h-4' : 'inset-y-0 -left-1.5 w-4',
        )}
        aria-hidden
      />
    </div>
  );
};
