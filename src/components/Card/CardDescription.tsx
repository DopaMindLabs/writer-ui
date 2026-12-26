import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '@/lib/cn.js';

export const CardDescription = forwardRef<
  HTMLDivElement,
  HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn('font-serif text-[14px] italic text-ink-3', className)} {...props} />
));
CardDescription.displayName = 'CardDescription';
