import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef } from '@/libs/react.js';
import { cn } from '@/utils/cn.js';
import * as RadixContextMenu from '@/libs/radix/ContextMenu.js';
import { menuPanelClass } from '@/elements/menuStyles.js';

export const ContextMenuContent = forwardRef<
  ComponentRef<typeof RadixContextMenu.Content>,
  ComponentPropsWithoutRef<typeof RadixContextMenu.Content>
>(({ className, ...props }, ref) => (
  <RadixContextMenu.Portal>
    <RadixContextMenu.Content
      ref={ref}
      className={cn(menuPanelClass, 'min-w-44', className)}
      {...props}
    />
  </RadixContextMenu.Portal>
));
ContextMenuContent.displayName = RadixContextMenu.Content.displayName;
