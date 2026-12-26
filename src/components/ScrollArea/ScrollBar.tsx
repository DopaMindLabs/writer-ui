import { forwardRef } from 'react';
import { cn } from '@/lib/cn.js';
import {
  ScrollAreaPrimitiveScrollbar,
  ScrollAreaPrimitiveThumb,
} from './ScrollArea.primitives.js';

export const ScrollBar = forwardRef<
  React.ComponentRef<typeof ScrollAreaPrimitiveScrollbar>,
  React.ComponentPropsWithoutRef<typeof ScrollAreaPrimitiveScrollbar>
>(({ className, orientation = 'vertical', ...props }, ref) => (
  <ScrollAreaPrimitiveScrollbar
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
    <ScrollAreaPrimitiveThumb className="relative flex-1 bg-ink-4" />
  </ScrollAreaPrimitiveScrollbar>
));
ScrollBar.displayName = ScrollAreaPrimitiveScrollbar.displayName;
