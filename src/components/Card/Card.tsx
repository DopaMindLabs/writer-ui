import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '../../lib/cn.js';

export const Card = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'border border-rule bg-paper text-ink',
        className,
      )}
      {...props}
    />
  ),
);
Card.displayName = 'Card';
