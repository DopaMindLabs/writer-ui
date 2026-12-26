import { forwardRef } from 'react';
import { cn } from '@/lib/cn.js';
import {
  DropdownMenuPrimitivePortal,
  DropdownMenuPrimitiveSubContent,
} from '@/components/dropdown-menu.primitives.js';
import { panelClass } from './menuStyles.js';

export const DropdownMenuSubContent = forwardRef<
  React.ComponentRef<typeof DropdownMenuPrimitiveSubContent>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitiveSubContent>
>(({ className, sideOffset = 0, ...props }, ref) => (
  <DropdownMenuPrimitivePortal>
    <DropdownMenuPrimitiveSubContent
      ref={ref}
      sideOffset={sideOffset}
      className={cn(panelClass, className)}
      {...props}
    />
  </DropdownMenuPrimitivePortal>
));
DropdownMenuSubContent.displayName = DropdownMenuPrimitiveSubContent.displayName;
