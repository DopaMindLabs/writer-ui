import { forwardRef } from 'react';
import { cn } from '@/lib/cn.js';
import * as RadixDropdownMenu from '@/radix/DropdownMenu.js';
import { menuPanelClass } from '@/components/menuStyles.js';

export const DropdownMenuContent = forwardRef<
  React.ComponentRef<typeof RadixDropdownMenu.Content>,
  React.ComponentPropsWithoutRef<typeof RadixDropdownMenu.Content>
>(({ className, sideOffset = 4, ...props }, ref) => (
  <RadixDropdownMenu.Portal>
    <RadixDropdownMenu.Content
      ref={ref}
      sideOffset={sideOffset}
      className={cn(menuPanelClass, className)}
      {...props}
    />
  </RadixDropdownMenu.Portal>
));
DropdownMenuContent.displayName = RadixDropdownMenu.Content.displayName;
