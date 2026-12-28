import { forwardRef } from 'react';
import { cn } from '@/lib/cn.js';
import * as RadixDropdownMenu from '@/radix/DropdownMenu.js';
import { menuPanelClass } from '@/components/menuStyles.js';

export const DropdownMenuSubContent = forwardRef<
  React.ComponentRef<typeof RadixDropdownMenu.SubContent>,
  React.ComponentPropsWithoutRef<typeof RadixDropdownMenu.SubContent>
>(({ className, sideOffset = 0, ...props }, ref) => (
  <RadixDropdownMenu.Portal>
    <RadixDropdownMenu.SubContent
      ref={ref}
      sideOffset={sideOffset}
      className={cn(menuPanelClass, className)}
      {...props}
    />
  </RadixDropdownMenu.Portal>
));
DropdownMenuSubContent.displayName = RadixDropdownMenu.SubContent.displayName;
