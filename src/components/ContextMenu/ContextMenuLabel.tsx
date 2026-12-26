import { forwardRef } from 'react';
import { cn } from '@/lib/cn.js';
import { menuLabelClass } from '@/components/menuStyles.js';
import { ContextMenuPrimitiveLabel } from './ContextMenu.primitives.js';

export const ContextMenuLabel = forwardRef<
  React.ComponentRef<typeof ContextMenuPrimitiveLabel>,
  React.ComponentPropsWithoutRef<typeof ContextMenuPrimitiveLabel>
>(({ className, ...props }, ref) => (
  <ContextMenuPrimitiveLabel
    ref={ref}
    className={cn(menuLabelClass, className)}
    {...props}
  />
));
ContextMenuLabel.displayName = ContextMenuPrimitiveLabel.displayName;
