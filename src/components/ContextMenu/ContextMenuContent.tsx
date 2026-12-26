import { forwardRef } from 'react';
import { cn } from '@/lib/cn.js';
import {
  ContextMenuPrimitiveContent,
  ContextMenuPrimitivePortal,
} from './ContextMenu.primitives.js';
import { menuPanelClass } from '@/components/menuStyles.js';

export const ContextMenuContent = forwardRef<
  React.ComponentRef<typeof ContextMenuPrimitiveContent>,
  React.ComponentPropsWithoutRef<typeof ContextMenuPrimitiveContent>
>(({ className, ...props }, ref) => (
  <ContextMenuPrimitivePortal>
    <ContextMenuPrimitiveContent
      ref={ref}
      className={cn(menuPanelClass, 'min-w-44', className)}
      {...props}
    />
  </ContextMenuPrimitivePortal>
));
ContextMenuContent.displayName = ContextMenuPrimitiveContent.displayName;
