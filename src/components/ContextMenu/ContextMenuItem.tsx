import { forwardRef } from 'react';
import { cn } from '@/lib/cn.js';
import { ContextMenuPrimitiveItem } from '@/components/context-menu.primitives.js';
import { ITEM_CLASS } from './menuStyles.js';

export const ContextMenuItem = forwardRef<
  React.ComponentRef<typeof ContextMenuPrimitiveItem>,
  React.ComponentPropsWithoutRef<typeof ContextMenuPrimitiveItem>
>(({ className, ...props }, ref) => (
  <ContextMenuPrimitiveItem ref={ref} className={cn(ITEM_CLASS, className)} {...props} />
));
ContextMenuItem.displayName = ContextMenuPrimitiveItem.displayName;
