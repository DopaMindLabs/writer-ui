import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/cn.js';

interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
}

export const Chip = forwardRef<HTMLButtonElement, ChipProps>(
  ({ active, className, children, type = 'button', ...rest }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        aria-pressed={active ? 'true' : 'false'}
        className={cn(
          'inline-flex items-center justify-center border px-3.5 py-1.5 font-sans text-[12px] tracking-[0.01em] transition-colors',
          active
            ? 'border-ink bg-ink font-medium text-paper'
            : 'border-rule bg-transparent text-ink-2 hover:border-ink hover:text-ink',
          className,
        )}
        {...rest}
      >
        {children}
      </button>
    );
  },
);
Chip.displayName = 'Chip';
