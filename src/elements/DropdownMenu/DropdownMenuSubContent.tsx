import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef } from '@/libs/react.js';
import { cn } from '@/utils/cn.js';
import * as RadixDropdownMenu from '@/libs/radix/DropdownMenu.js';
import { menuPanelClass } from '@/elements/menuStyles.js';

export const DropdownMenuSubContent = forwardRef<
  ComponentRef<typeof RadixDropdownMenu.SubContent>,
  ComponentPropsWithoutRef<typeof RadixDropdownMenu.SubContent>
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
