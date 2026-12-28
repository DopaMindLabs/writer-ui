import { forwardRef } from 'react';
import { cn } from '@/lib/cn.js';
import * as RadixTabs from '@/radix/Tabs.js';

export const TabsList = forwardRef<
  React.ComponentRef<typeof RadixTabs.List>,
  React.ComponentPropsWithoutRef<typeof RadixTabs.List>
>(({ className, ...props }, ref) => (
  <RadixTabs.List
    ref={ref}
    className={cn(
      'inline-flex h-(--writer-control-md) items-center gap-4 text-ink-3',
      className,
    )}
    {...props}
  />
));
TabsList.displayName = RadixTabs.List.displayName;
