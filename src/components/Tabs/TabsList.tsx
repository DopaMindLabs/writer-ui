import { forwardRef } from 'react';
import { cn } from '@/lib/cn.js';
import { TabsPrimitiveList } from './Tabs.primitives.js';

export const TabsList = forwardRef<
  React.ComponentRef<typeof TabsPrimitiveList>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitiveList>
>(({ className, ...props }, ref) => (
  <TabsPrimitiveList
    ref={ref}
    className={cn(
      'inline-flex h-(--writer-control-md) items-center gap-4 text-ink-3',
      className,
    )}
    {...props}
  />
));
TabsList.displayName = TabsPrimitiveList.displayName;
