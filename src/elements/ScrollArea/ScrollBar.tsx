import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef } from '@/libs/react.js';
import { cn } from '@/utils/cn.js';
import * as RadixScrollArea from '@/libs/radix/ScrollArea.js';

export const ScrollBar = forwardRef<
  ComponentRef<typeof RadixScrollArea.Scrollbar>,
  ComponentPropsWithoutRef<typeof RadixScrollArea.Scrollbar>
>(({ className, orientation = 'vertical', ...props }, ref) => (
  <RadixScrollArea.Scrollbar
    ref={ref}
    orientation={orientation}
    className={cn(
      'flex touch-none select-none writer-transition',
      orientation === 'vertical' &&
        'h-full w-2 border-l border-l-transparent p-px',
      orientation === 'horizontal' &&
        'h-2 flex-col border-t border-t-transparent p-px',
      className,
    )}
    {...props}
  >
    <RadixScrollArea.Thumb className="relative flex-1 bg-ink-3" />
  </RadixScrollArea.Scrollbar>
));
ScrollBar.displayName = RadixScrollArea.Scrollbar.displayName;
