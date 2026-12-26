import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '@/lib/cn.js';

export const CardDescription = forwardRef<
  HTMLDivElement,
  HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn('text-note-lg text-ink-3', className)} {...props} />
));
CardDescription.displayName = 'CardDescription';
