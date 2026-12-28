import { forwardRef } from 'react';
import { cn } from '@/lib/cn.js';
import { menuLabelClass } from '@/components/menuStyles.js';
import * as RadixContextMenu from '@/radix/ContextMenu.js';

export const ContextMenuLabel = forwardRef<
  React.ComponentRef<typeof RadixContextMenu.Label>,
  React.ComponentPropsWithoutRef<typeof RadixContextMenu.Label>
>(({ className, ...props }, ref) => (
  <RadixContextMenu.Label
    ref={ref}
    className={cn(menuLabelClass, className)}
    {...props}
  />
));
ContextMenuLabel.displayName = RadixContextMenu.Label.displayName;
