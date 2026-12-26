import { forwardRef } from 'react';
import { cn } from '@/lib/cn.js';
import { menuLabelClass } from '@/components/menuStyles.js';
import { DropdownMenuPrimitiveLabel } from './DropdownMenu.primitives.js';

export const DropdownMenuLabel = forwardRef<
  React.ComponentRef<typeof DropdownMenuPrimitiveLabel>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitiveLabel>
>(({ className, ...props }, ref) => (
  <DropdownMenuPrimitiveLabel
    ref={ref}
    className={cn(menuLabelClass, className)}
    {...props}
  />
));
DropdownMenuLabel.displayName = DropdownMenuPrimitiveLabel.displayName;
