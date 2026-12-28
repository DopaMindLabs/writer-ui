import type { ReactNode } from '@/libs/react.js';
import { cn } from '@/utils/cn.js';
import { eyebrowRecipe } from './recipes.js';
import { useDividerControls } from './useDividerControls.js';
import { SplitDivider } from './SplitDivider.js';

interface SplitPanesProps {
  value: number;
  onChange: (value: number) => void;
  dividerLabel: string;
  id?: string;
  leftHeader: ReactNode;
  leftContent: ReactNode;
  rightHeader: ReactNode;
  rightContent: ReactNode;
  aside?: ReactNode;
}

export const SplitPanes = ({
  value,
  onChange,
  dividerLabel,
  id,
  leftHeader,
  leftContent,
  rightHeader,
  rightContent,
  aside,
}: SplitPanesProps) => {
  const controls = useDividerControls(value, onChange);
  const { pct, stacked, containerRef } = controls;

  return (
    <main
      id={id}
      tabIndex={-1}
      ref={(el) => {
        containerRef.current = el;
      }}
      className={cn('flex flex-1 overflow-hidden', stacked && 'flex-col')}
    >
      <section
        className="flex min-w-0 flex-col"
        style={{ flexBasis: `${String(pct)}%` }}
      >
        <div
          className={cn(
            eyebrowRecipe(),
            'flex items-center justify-between border-b border-rule px-6 py-1.5',
          )}
        >
          {leftHeader}
        </div>
        <div className="flex-1 overflow-hidden">{leftContent}</div>
      </section>
      <SplitDivider label={dividerLabel} controls={controls} />
      <section
        className="flex min-w-0 flex-col"
        style={{ flexBasis: `${String(100 - pct)}%` }}
      >
        <div className="flex items-center justify-between gap-2 border-b border-rule px-6 py-1.5">
          {rightHeader}
        </div>
        <div className="flex-1 overflow-hidden">{rightContent}</div>
      </section>
      {aside}
    </main>
  );
};
