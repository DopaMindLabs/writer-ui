import { forwardRef } from 'react';
import { cn } from '@/lib/cn.js';
import { DropdownMenuPrimitiveItem } from './DropdownMenu.primitives.js';
import { menuItemClass } from '@/components/menuStyles.js';

export const DropdownMenuItem = forwardRef<
  React.ComponentRef<typeof DropdownMenuPrimitiveItem>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitiveItem>
>(({ className, ...props }, ref) => (
  <DropdownMenuPrimitiveItem
    ref={ref}
    className={cn(menuItemClass, className)}
    {...props}
  />
));
DropdownMenuItem.displayName = DropdownMenuPrimitiveItem.displayName;
