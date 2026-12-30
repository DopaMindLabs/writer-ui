import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef } from '@/libs/react.js';
import { cn } from '@/utils/cn.js';
import * as RadixScrollArea from '@/libs/radix/ScrollArea.js';
import { ScrollBar } from './ScrollBar.js';

export const ScrollArea = forwardRef<
  ComponentRef<typeof RadixScrollArea.Root>,
  ComponentPropsWithoutRef<typeof RadixScrollArea.Root>
>(({ className, children, tabIndex = 0, ...props }, ref) => (
  <RadixScrollArea.Root
    ref={ref}
    className={cn('relative overflow-hidden', className)}
    {...props}
  >
    <RadixScrollArea.Viewport
      tabIndex={tabIndex}
      className="h-full w-full rounded-[inherit] focus-visible:outline-ink focus-visible:-outline-offset-2"
    >
      {children}
    </RadixScrollArea.Viewport>
    <ScrollBar />
    <ScrollBar orientation="horizontal" />
    <RadixScrollArea.Corner />
  </RadixScrollArea.Root>
));
ScrollArea.displayName = RadixScrollArea.Root.displayName;
