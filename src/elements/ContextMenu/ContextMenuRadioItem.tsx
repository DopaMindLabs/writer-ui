import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef } from '@/libs/react.js';
import { cn } from '@/utils/cn.js';
import { Icon } from '@/elements/Icon.js';
import * as RadixContextMenu from '@/libs/radix/ContextMenu.js';
import { CheckIcon } from '@/elements/icons/index.js';
import { menuItemClass } from '@/elements/menuStyles.js';

export const ContextMenuRadioItem = forwardRef<
  ComponentRef<typeof RadixContextMenu.RadioItem>,
  ComponentPropsWithoutRef<typeof RadixContextMenu.RadioItem>
>(({ className, children, ...props }, ref) => (
  <RadixContextMenu.RadioItem
    ref={ref}
    className={cn(menuItemClass, 'writer-menu-radio', className)}
    {...props}
  >
    <span className="absolute start-(--writer-menu-padding-x) flex items-center justify-center">
      <RadixContextMenu.ItemIndicator>
        <Icon icon={CheckIcon} size="xs" />
      </RadixContextMenu.ItemIndicator>
    </span>
    {children}
  </RadixContextMenu.RadioItem>
));
ContextMenuRadioItem.displayName = RadixContextMenu.RadioItem.displayName;
