import { forwardRef } from 'react';
import { cn } from '@/lib/cn.js';
import { TabsPrimitiveContent } from './Tabs.primitives.js';

export const TabsContent = forwardRef<
  React.ComponentRef<typeof TabsPrimitiveContent>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitiveContent>
>(({ className, ...props }, ref) => (
  <TabsPrimitiveContent
    ref={ref}
    className={cn(
      'mt-2 ring-offset-paper focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink',
      className,
    )}
    {...props}
  />
));
TabsContent.displayName = TabsPrimitiveContent.displayName;
