import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef } from '@/libs/react.js';
import { cn } from '@/utils/cn.js';
import * as RadixDropdownMenu from '@/libs/radix/DropdownMenu.js';

export const DropdownMenuSeparator = forwardRef<
  ComponentRef<typeof RadixDropdownMenu.Separator>,
  ComponentPropsWithoutRef<typeof RadixDropdownMenu.Separator>
>(({ className, ...props }, ref) => (
  <RadixDropdownMenu.Separator
    ref={ref}
    className={cn('writer-menu-separator', className)}
    {...props}
  />
));
DropdownMenuSeparator.displayName = RadixDropdownMenu.Separator.displayName;
