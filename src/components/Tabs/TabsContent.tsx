import { forwardRef } from 'react';
import { cn } from '@/lib/cn.js';
import * as RadixTabs from '@/radix/Tabs.js';

export const TabsContent = forwardRef<
  React.ComponentRef<typeof RadixTabs.Content>,
  React.ComponentPropsWithoutRef<typeof RadixTabs.Content>
>(({ className, ...props }, ref) => (
  <RadixTabs.Content
    ref={ref}
    className={cn(
      'mt-2 ring-offset-paper writer-focus-ring',
      className,
    )}
    {...props}
  />
));
TabsContent.displayName = RadixTabs.Content.displayName;
