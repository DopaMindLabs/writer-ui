import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef } from '@/libs/react.js';
import { cn } from '@/utils/cn.js';
import * as RadixDropdownMenu from '@/libs/radix/DropdownMenu.js';
import { Icon } from '@/elements/Icon.js';
import { ChevronRightIcon } from '@/elements/icons/index.js';
import { menuItemClass } from '@/elements/menuStyles.js';

export const DropdownMenuSubTrigger = forwardRef<
  ComponentRef<typeof RadixDropdownMenu.SubTrigger>,
  ComponentPropsWithoutRef<typeof RadixDropdownMenu.SubTrigger>
>(({ className, children, ...props }, ref) => (
  <RadixDropdownMenu.SubTrigger
    ref={ref}
    className={cn(menuItemClass, className)}
    {...props}
  >
    {children}
    <Icon icon={ChevronRightIcon} className="ms-auto shrink-0 writer-menu-icon rtl:rotate-180" />
  </RadixDropdownMenu.SubTrigger>
));
DropdownMenuSubTrigger.displayName = RadixDropdownMenu.SubTrigger.displayName;
