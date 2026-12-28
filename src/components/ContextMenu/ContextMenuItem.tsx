import { forwardRef } from 'react';
import { cn } from '@/lib/cn.js';
import * as RadixContextMenu from '@/radix/ContextMenu.js';
import { menuItemClass } from '@/components/menuStyles.js';

export const ContextMenuItem = forwardRef<
  React.ComponentRef<typeof RadixContextMenu.Item>,
  React.ComponentPropsWithoutRef<typeof RadixContextMenu.Item>
>(({ className, ...props }, ref) => (
  <RadixContextMenu.Item ref={ref} className={cn(menuItemClass, className)} {...props} />
));
ContextMenuItem.displayName = RadixContextMenu.Item.displayName;
