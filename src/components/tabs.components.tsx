import { forwardRef } from 'react';
import { cn } from '@/lib/cn.js';
import {
  TabsPrimitiveContent,
  TabsPrimitiveList,
  TabsPrimitiveTrigger,
} from './tabs.primitives.js';

export const TabsList = forwardRef<
  React.ComponentRef<typeof TabsPrimitiveList>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitiveList>
>(({ className, ...props }, ref) => (
  <TabsPrimitiveList
    ref={ref}
    className={cn(
      'inline-flex h-9 items-center gap-4 text-ink-3',
      className,
    )}
    {...props}
  />
));
TabsList.displayName = TabsPrimitiveList.displayName;

export const TabsTrigger = forwardRef<
  React.ComponentRef<typeof TabsPrimitiveTrigger>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitiveTrigger>
>(({ className, ...props }, ref) => (
  <TabsPrimitiveTrigger
    ref={ref}
    className={cn(
      'inline-flex items-center justify-center whitespace-nowrap border-b border-transparent pb-0.5 font-sans text-[13px] transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink disabled:pointer-events-none disabled:opacity-50 data-[state=active]:border-ink data-[state=active]:font-medium data-[state=active]:text-ink',
      className,
    )}
    {...props}
  />
));
TabsTrigger.displayName = TabsPrimitiveTrigger.displayName;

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
