import { forwardRef, type HTMLAttributes } from '@/libs/react.js';
import { cn } from '@/utils/cn.js';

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
