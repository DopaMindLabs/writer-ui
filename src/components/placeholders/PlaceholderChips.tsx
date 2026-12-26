import type { ReactNode } from 'react';
import { cn } from '../../lib/cn.js';

interface PlaceholderChipsProps {
  options: ReactNode[];
  active?: number;
}

export const PlaceholderChips = ({ options, active = 0 }: PlaceholderChipsProps) => {
  return (
    <div className="flex flex-wrap gap-1.5">
      {options.map((label, i) => {
        const on = i === active;
        return (
          <span
            key={i}
            className={cn(
              'inline-flex items-center justify-center border px-3.5 py-1.5 text-[12px] tracking-[0.01em]',
              on
                ? 'border-ink bg-ink font-medium text-paper'
                : 'border-rule bg-paper text-ink',
            )}
          >
            {label}
          </span>
        );
      })}
    </div>
  );
};
