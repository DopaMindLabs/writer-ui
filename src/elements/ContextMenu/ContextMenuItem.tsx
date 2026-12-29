import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef } from '@/libs/react.js';
import { cn } from '@/utils/cn.js';
import * as RadixContextMenu from '@/libs/radix/ContextMenu.js';
import { menuItemClass } from '@/elements/menuStyles.js';

export const ContextMenuItem = forwardRef<
  ComponentRef<typeof RadixContextMenu.Item>,
  ComponentPropsWithoutRef<typeof RadixContextMenu.Item>
>(({ className, ...props }, ref) => (
  <RadixContextMenu.Item ref={ref} className={cn(menuItemClass, className)} {...props} />
));
ContextMenuItem.displayName = RadixContextMenu.Item.displayName;
