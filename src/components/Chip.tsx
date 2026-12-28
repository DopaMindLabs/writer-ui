import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/cn.js';
import { ButtonBase } from '@/elements/ButtonBase.js';

interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
}

export const Chip = forwardRef<HTMLButtonElement, ChipProps>(
  ({ active = false, className, ...props }, ref) => (
    <ButtonBase
      ref={ref}
      aria-pressed={active}
      className={cn('writer-chip', className)}
      {...props}
    />
  ),
);
Chip.displayName = 'Chip';
