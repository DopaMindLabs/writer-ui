import { forwardRef } from 'react';
import { cn } from '@/lib/cn.js';
import { DropdownMenuPrimitiveItem } from '@/components/dropdown-menu.primitives.js';
import { itemClass } from './menuStyles.js';

export const DropdownMenuItem = forwardRef<
  React.ComponentRef<typeof DropdownMenuPrimitiveItem>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitiveItem>
>(({ className, ...props }, ref) => (
  <DropdownMenuPrimitiveItem
    ref={ref}
    className={cn(itemClass, className)}
    {...props}
  />
));
DropdownMenuItem.displayName = DropdownMenuPrimitiveItem.displayName;
