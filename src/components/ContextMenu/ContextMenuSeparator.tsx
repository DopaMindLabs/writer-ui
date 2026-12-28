import { forwardRef } from 'react';
import { cn } from '@/lib/cn.js';
import * as RadixContextMenu from '@/radix/ContextMenu.js';

export const ContextMenuSeparator = forwardRef<
  React.ComponentRef<typeof RadixContextMenu.Separator>,
  React.ComponentPropsWithoutRef<typeof RadixContextMenu.Separator>
>(({ className, ...props }, ref) => (
  <RadixContextMenu.Separator
    ref={ref}
    className={cn('writer-menu-separator', className)}
    {...props}
  />
));
ContextMenuSeparator.displayName = RadixContextMenu.Separator.displayName;
