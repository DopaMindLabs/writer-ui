import { forwardRef } from 'react';
import { cn } from '@/lib/cn.js';
import * as RadixDropdownMenu from '@/radix/DropdownMenu.js';

export const DropdownMenuSeparator = forwardRef<
  React.ComponentRef<typeof RadixDropdownMenu.Separator>,
  React.ComponentPropsWithoutRef<typeof RadixDropdownMenu.Separator>
>(({ className, ...props }, ref) => (
  <RadixDropdownMenu.Separator
    ref={ref}
    className={cn('writer-menu-separator', className)}
    {...props}
  />
));
DropdownMenuSeparator.displayName = RadixDropdownMenu.Separator.displayName;
