import { forwardRef } from 'react';
import { cn } from '@/lib/cn.js';
import {
  ScrollAreaPrimitiveCorner,
  ScrollAreaPrimitiveRoot,
  ScrollAreaPrimitiveViewport,
} from './ScrollArea.primitives.js';
import { ScrollBar } from './ScrollBar.js';

export const ScrollArea = forwardRef<
  React.ComponentRef<typeof ScrollAreaPrimitiveRoot>,
  React.ComponentPropsWithoutRef<typeof ScrollAreaPrimitiveRoot>
>(({ className, children, ...props }, ref) => (
  <ScrollAreaPrimitiveRoot
    ref={ref}
    className={cn('relative overflow-hidden', className)}
    {...props}
  >
    <ScrollAreaPrimitiveViewport className="h-full w-full rounded-[inherit]">
      {children}
    </ScrollAreaPrimitiveViewport>
    <ScrollBar />
    <ScrollAreaPrimitiveCorner />
  </ScrollAreaPrimitiveRoot>
));
ScrollArea.displayName = ScrollAreaPrimitiveRoot.displayName;
