import { forwardRef } from 'react';
import { cn } from '@/lib/cn.js';
import { ContextMenuPrimitiveItem } from './ContextMenu.primitives.js';
import { menuItemClass } from '@/components/menuStyles.js';

export const ContextMenuItem = forwardRef<
  React.ComponentRef<typeof ContextMenuPrimitiveItem>,
  React.ComponentPropsWithoutRef<typeof ContextMenuPrimitiveItem>
>(({ className, ...props }, ref) => (
  <ContextMenuPrimitiveItem ref={ref} className={cn(menuItemClass, className)} {...props} />
));
ContextMenuItem.displayName = ContextMenuPrimitiveItem.displayName;
