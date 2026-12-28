import { forwardRef } from 'react';
import { cn } from '@/lib/cn.js';
import * as RadixScrollArea from '@/radix/ScrollArea.js';
import { ScrollBar } from './ScrollBar.js';

export const ScrollArea = forwardRef<
  React.ComponentRef<typeof RadixScrollArea.Root>,
  React.ComponentPropsWithoutRef<typeof RadixScrollArea.Root>
>(({ className, children, ...props }, ref) => (
  <RadixScrollArea.Root
    ref={ref}
    className={cn('relative overflow-hidden', className)}
    {...props}
  >
    <RadixScrollArea.Viewport className="h-full w-full rounded-[inherit]">
      {children}
    </RadixScrollArea.Viewport>
    <ScrollBar />
    <RadixScrollArea.Corner />
  </RadixScrollArea.Root>
));
ScrollArea.displayName = RadixScrollArea.Root.displayName;
