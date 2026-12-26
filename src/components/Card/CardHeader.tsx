import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '../../lib/cn.js';

export const CardHeader = forwardRef<
  HTMLDivElement,
  HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('flex flex-col gap-1.5 p-4', className)}
    {...props}
  />
));
CardHeader.displayName = 'CardHeader';
