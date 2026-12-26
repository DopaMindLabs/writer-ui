import { forwardRef } from 'react';
import { cn } from '@/lib/cn.js';
import { TabsPrimitiveTrigger } from './Tabs.primitives.js';

export const TabsTrigger = forwardRef<
  React.ComponentRef<typeof TabsPrimitiveTrigger>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitiveTrigger>
>(({ className, ...props }, ref) => (
  <TabsPrimitiveTrigger
    ref={ref}
    className={cn(
      'writer-tab writer-focus-ring inline-flex items-center justify-center whitespace-nowrap pb-0.5 text-control disabled:pointer-events-none disabled:opacity-50',
      className,
    )}
    {...props}
  />
));
TabsTrigger.displayName = TabsPrimitiveTrigger.displayName;
