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
        className={cn('writer-chip', className)}
        {...rest}
      >
        {children}
      </button>
    );
  },
);
Chip.displayName = 'Chip';
