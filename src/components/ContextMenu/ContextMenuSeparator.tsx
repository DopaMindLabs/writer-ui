import { forwardRef } from 'react';
import { cn } from '@/lib/cn.js';
import { ContextMenuPrimitiveSeparator } from './ContextMenu.primitives.js';

export const ContextMenuSeparator = forwardRef<
  React.ComponentRef<typeof ContextMenuPrimitiveSeparator>,
  React.ComponentPropsWithoutRef<typeof ContextMenuPrimitiveSeparator>
>(({ className, ...props }, ref) => (
  <ContextMenuPrimitiveSeparator
    ref={ref}
    className={cn('writer-menu-separator', className)}
    {...props}
  />
));
ContextMenuSeparator.displayName = ContextMenuPrimitiveSeparator.displayName;
