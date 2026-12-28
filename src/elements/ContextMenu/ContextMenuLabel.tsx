import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef } from '@/libs/react.js';
import { cn } from '@/utils/cn.js';
import { menuLabelClass } from '@/elements/menuStyles.js';
import * as RadixContextMenu from '@/libs/radix/ContextMenu.js';

export const ContextMenuLabel = forwardRef<
  ComponentRef<typeof RadixContextMenu.Label>,
  ComponentPropsWithoutRef<typeof RadixContextMenu.Label>
>(({ className, ...props }, ref) => (
  <RadixContextMenu.Label
    ref={ref}
    className={cn(menuLabelClass, className)}
    {...props}
  />
));
ContextMenuLabel.displayName = RadixContextMenu.Label.displayName;
