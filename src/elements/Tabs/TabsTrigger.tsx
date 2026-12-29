import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef } from '@/libs/react.js';
import { cn } from '@/utils/cn.js';
import * as RadixTabs from '@/libs/radix/Tabs.js';

export const TabsTrigger = forwardRef<
  ComponentRef<typeof RadixTabs.Trigger>,
  ComponentPropsWithoutRef<typeof RadixTabs.Trigger>
>(({ className, ...props }, ref) => (
  <RadixTabs.Trigger
    ref={ref}
    className={cn(
      'writer-tab writer-focus-ring inline-flex items-center justify-center whitespace-nowrap pb-0.5 text-control disabled:pointer-events-none disabled:opacity-50',
      className,
    )}
    {...props}
  />
));
TabsTrigger.displayName = RadixTabs.Trigger.displayName;
