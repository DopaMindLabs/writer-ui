import { forwardRef } from 'react';
import { cn } from '@/lib/cn.js';
import { Check } from '@/icons/index.js';
import { Icon } from '@/icons/Icon.js';
import {
  ContextMenuPrimitiveItemIndicator,
  ContextMenuPrimitiveRadioItem,
} from './ContextMenu.primitives.js';
import { menuItemClass } from '@/components/menuStyles.js';

export const ContextMenuRadioItem = forwardRef<
  React.ComponentRef<typeof ContextMenuPrimitiveRadioItem>,
  React.ComponentPropsWithoutRef<typeof ContextMenuPrimitiveRadioItem>
>(({ className, children, ...props }, ref) => (
  <ContextMenuPrimitiveRadioItem
    ref={ref}
    className={cn(menuItemClass, 'writer-menu-radio', className)}
    {...props}
  >
    <span className="absolute left-(--writer-menu-padding-x) flex items-center justify-center">
      <ContextMenuPrimitiveItemIndicator>
        <Icon icon={Check} size="xs" />
      </ContextMenuPrimitiveItemIndicator>
    </span>
    {children}
  </ContextMenuPrimitiveRadioItem>
));
ContextMenuRadioItem.displayName = ContextMenuPrimitiveRadioItem.displayName;
