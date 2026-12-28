import { forwardRef } from 'react';
import { cn } from '@/lib/cn.js';
import * as RadixContextMenu from '@/radix/ContextMenu.js';
import { menuPanelClass } from '@/components/menuStyles.js';

export const ContextMenuContent = forwardRef<
  React.ComponentRef<typeof RadixContextMenu.Content>,
  React.ComponentPropsWithoutRef<typeof RadixContextMenu.Content>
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
