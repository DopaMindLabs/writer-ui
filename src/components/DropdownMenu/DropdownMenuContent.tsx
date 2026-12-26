import { forwardRef } from 'react';
import { cn } from '@/lib/cn.js';
import {
  DropdownMenuPrimitiveContent,
  DropdownMenuPrimitivePortal,
} from '@/components/dropdown-menu.primitives.js';
import { panelClass } from './menuStyles.js';

export const DropdownMenuContent = forwardRef<
  React.ComponentRef<typeof DropdownMenuPrimitiveContent>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitiveContent>
>(({ className, sideOffset = 4, ...props }, ref) => (
  <DropdownMenuPrimitivePortal>
    <DropdownMenuPrimitiveContent
      ref={ref}
      sideOffset={sideOffset}
      className={cn(panelClass, className)}
      {...props}
    />
  </DropdownMenuPrimitivePortal>
));
DropdownMenuContent.displayName = DropdownMenuPrimitiveContent.displayName;
