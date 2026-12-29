import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef } from '@/libs/react.js';
import { cn } from '@/utils/cn.js';
import * as RadixContextMenu from '@/libs/radix/ContextMenu.js';

export const ContextMenuSeparator = forwardRef<
  ComponentRef<typeof RadixContextMenu.Separator>,
  ComponentPropsWithoutRef<typeof RadixContextMenu.Separator>
>(({ className, ...props }, ref) => (
  <RadixContextMenu.Separator
    ref={ref}
    className={cn('writer-menu-separator', className)}
    {...props}
  />
));
ContextMenuSeparator.displayName = RadixContextMenu.Separator.displayName;
