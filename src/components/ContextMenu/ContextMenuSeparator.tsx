import { forwardRef } from 'react';
import { cn } from '@/lib/cn.js';
import { ContextMenuPrimitiveSeparator } from '@/components/context-menu.primitives.js';

export const ContextMenuSeparator = forwardRef<
  React.ComponentRef<typeof ContextMenuPrimitiveSeparator>,
  React.ComponentPropsWithoutRef<typeof ContextMenuPrimitiveSeparator>
>(({ className, ...props }, ref) => (
  <ContextMenuPrimitiveSeparator
    ref={ref}
    className={cn('-mx-1 my-1 h-px bg-rule', className)}
    {...props}
  />
));
ContextMenuSeparator.displayName = ContextMenuPrimitiveSeparator.displayName;
