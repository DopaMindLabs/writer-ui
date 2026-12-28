import { forwardRef } from 'react';
import { cn } from '@/lib/cn.js';
import { menuLabelClass } from '@/components/menuStyles.js';
import * as RadixDropdownMenu from '@/radix/DropdownMenu.js';

export const DropdownMenuLabel = forwardRef<
  React.ComponentRef<typeof RadixDropdownMenu.Label>,
  React.ComponentPropsWithoutRef<typeof RadixDropdownMenu.Label>
>(({ className, ...props }, ref) => (
  <RadixDropdownMenu.Label
    ref={ref}
    className={cn(menuLabelClass, className)}
    {...props}
  />
));
DropdownMenuLabel.displayName = RadixDropdownMenu.Label.displayName;
