import { forwardRef } from 'react';
import { cn } from '@/lib/cn.js';
import {
  DropdownMenuPrimitiveContent,
  DropdownMenuPrimitivePortal,
} from './DropdownMenu.primitives.js';
import { menuPanelClass } from '@/components/menuStyles.js';

export const DropdownMenuContent = forwardRef<
  React.ComponentRef<typeof DropdownMenuPrimitiveContent>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitiveContent>
>(({ className, sideOffset = 4, ...props }, ref) => (
  <DropdownMenuPrimitivePortal>
    <DropdownMenuPrimitiveContent
      ref={ref}
      sideOffset={sideOffset}
      className={cn(menuPanelClass, className)}
      {...props}
    />
  </DropdownMenuPrimitivePortal>
));
DropdownMenuContent.displayName = DropdownMenuPrimitiveContent.displayName;
