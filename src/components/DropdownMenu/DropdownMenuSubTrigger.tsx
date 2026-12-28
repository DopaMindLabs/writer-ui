import { forwardRef } from 'react';
import { cn } from '@/lib/cn.js';
import { ChevronRight } from '@/icons/index.js';
import * as RadixDropdownMenu from '@/radix/DropdownMenu.js';
import { menuItemClass } from '@/components/menuStyles.js';

export const DropdownMenuSubTrigger = forwardRef<
  React.ComponentRef<typeof RadixDropdownMenu.SubTrigger>,
  React.ComponentPropsWithoutRef<typeof RadixDropdownMenu.SubTrigger>
>(({ className, children, ...props }, ref) => (
  <RadixDropdownMenu.SubTrigger
    ref={ref}
    className={cn(menuItemClass, className)}
    {...props}
  >
    {children}
    <ChevronRight className="ml-auto h-3.5 w-3.5 shrink-0 text-ink-3" aria-hidden />
  </RadixDropdownMenu.SubTrigger>
));
DropdownMenuSubTrigger.displayName = RadixDropdownMenu.SubTrigger.displayName;
