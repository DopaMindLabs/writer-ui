import { forwardRef } from 'react';
import { cn } from '@/lib/cn.js';
import {
  DropdownMenuPrimitivePortal,
  DropdownMenuPrimitiveSubContent,
} from './DropdownMenu.primitives.js';
import { menuPanelClass } from '@/components/menuStyles.js';

export const DropdownMenuSubContent = forwardRef<
  React.ComponentRef<typeof DropdownMenuPrimitiveSubContent>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitiveSubContent>
>(({ className, sideOffset = 0, ...props }, ref) => (
  <DropdownMenuPrimitivePortal>
    <DropdownMenuPrimitiveSubContent
      ref={ref}
      sideOffset={sideOffset}
      className={cn(menuPanelClass, className)}
      {...props}
    />
  </DropdownMenuPrimitivePortal>
));
DropdownMenuSubContent.displayName = DropdownMenuPrimitiveSubContent.displayName;
