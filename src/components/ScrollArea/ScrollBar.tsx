import { forwardRef } from 'react';
import { cn } from '@/lib/cn.js';
import * as RadixScrollArea from '@/radix/ScrollArea.js';

export const ScrollBar = forwardRef<
  React.ComponentRef<typeof RadixScrollArea.Scrollbar>,
  React.ComponentPropsWithoutRef<typeof RadixScrollArea.Scrollbar>
>(({ className, orientation = 'vertical', ...props }, ref) => (
  <RadixScrollArea.Scrollbar
    ref={ref}
    orientation={orientation}
    className={cn(
      'flex touch-none select-none transition-colors',
      orientation === 'vertical' &&
        'h-full w-2 border-l border-l-transparent p-px',
      orientation === 'horizontal' &&
        'h-2 flex-col border-t border-t-transparent p-px',
      className,
    )}
    {...props}
  >
    <RadixScrollArea.Thumb className="relative flex-1 bg-ink-4" />
  </RadixScrollArea.Scrollbar>
));
ScrollBar.displayName = RadixScrollArea.Scrollbar.displayName;
