import { forwardRef } from 'react';
import { cn } from '@/lib/cn.js';
import * as RadixDropdownMenu from '@/radix/DropdownMenu.js';
import { menuItemClass } from '@/components/menuStyles.js';

export const DropdownMenuItem = forwardRef<
  React.ComponentRef<typeof RadixDropdownMenu.Item>,
  React.ComponentPropsWithoutRef<typeof RadixDropdownMenu.Item>
>(({ className, ...props }, ref) => (
  <RadixDropdownMenu.Item
    ref={ref}
    className={cn(menuItemClass, className)}
    {...props}
  />
));
DropdownMenuItem.displayName = RadixDropdownMenu.Item.displayName;
