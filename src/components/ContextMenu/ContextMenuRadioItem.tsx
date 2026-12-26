import { forwardRef } from 'react';
import { cn } from '@/lib/cn.js';
import { Check } from '@/icons/index.js';
import { Icon } from '@/icons/icon.js';
import {
  ContextMenuPrimitiveItemIndicator,
  ContextMenuPrimitiveRadioItem,
} from '@/components/context-menu.primitives.js';
import { ITEM_CLASS } from './menuStyles.js';

export const ContextMenuRadioItem = forwardRef<
  React.ComponentRef<typeof ContextMenuPrimitiveRadioItem>,
  React.ComponentPropsWithoutRef<typeof ContextMenuPrimitiveRadioItem>
>(({ className, children, ...props }, ref) => (
  <ContextMenuPrimitiveRadioItem
    ref={ref}
    className={cn(ITEM_CLASS, 'pl-9', className)}
    {...props}
  >
    <span className="absolute left-3.5 flex items-center justify-center">
      <ContextMenuPrimitiveItemIndicator>
        <Icon icon={Check} size="xs" />
      </ContextMenuPrimitiveItemIndicator>
    </span>
    {children}
  </ContextMenuPrimitiveRadioItem>
));
ContextMenuRadioItem.displayName = ContextMenuPrimitiveRadioItem.displayName;
