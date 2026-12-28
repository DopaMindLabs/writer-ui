import { forwardRef } from 'react';
import { cn } from '@/lib/cn.js';
import { Check } from '@/icons/index.js';
import { Icon } from '@/icons/Icon.js';
import * as RadixContextMenu from '@/radix/ContextMenu.js';
import { menuItemClass } from '@/components/menuStyles.js';

export const ContextMenuRadioItem = forwardRef<
  React.ComponentRef<typeof RadixContextMenu.RadioItem>,
  React.ComponentPropsWithoutRef<typeof RadixContextMenu.RadioItem>
>(({ className, children, ...props }, ref) => (
  <RadixContextMenu.RadioItem
    ref={ref}
    className={cn(menuItemClass, 'writer-menu-radio', className)}
    {...props}
  >
    <span className="absolute left-(--writer-menu-padding-x) flex items-center justify-center">
      <RadixContextMenu.ItemIndicator>
        <Icon icon={Check} size="xs" />
      </RadixContextMenu.ItemIndicator>
    </span>
    {children}
  </RadixContextMenu.RadioItem>
));
ContextMenuRadioItem.displayName = RadixContextMenu.RadioItem.displayName;
