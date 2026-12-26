import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '@/lib/cn.js';

export const CardTitle = forwardRef<
  HTMLDivElement,
  HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('text-card-title', className)}
    {...props}
  />
));
CardTitle.displayName = 'CardTitle';
