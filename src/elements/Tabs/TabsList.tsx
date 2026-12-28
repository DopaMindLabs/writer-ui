import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef } from '@/libs/react.js';
import { cn } from '@/utils/cn.js';
import * as RadixTabs from '@/libs/radix/Tabs.js';

export const TabsList = forwardRef<
  ComponentRef<typeof RadixTabs.List>,
  ComponentPropsWithoutRef<typeof RadixTabs.List>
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
