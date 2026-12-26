import { forwardRef } from 'react';
import { cn } from '@/lib/cn.js';
import { ChevronRight } from '@/icons/index.js';
import { DropdownMenuPrimitiveSubTrigger } from '@/components/dropdown-menu.primitives.js';
import { itemClass } from './menuStyles.js';

export const DropdownMenuSubTrigger = forwardRef<
  React.ComponentRef<typeof DropdownMenuPrimitiveSubTrigger>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitiveSubTrigger>
>(({ className, children, ...props }, ref) => (
  <DropdownMenuPrimitiveSubTrigger
    ref={ref}
    className={cn(itemClass, 'data-[state=open]:bg-paper-2 data-[state=open]:text-ink', className)}
    {...props}
  >
    {children}
    <ChevronRight className="ml-auto h-3.5 w-3.5 shrink-0 text-ink-3" aria-hidden />
  </DropdownMenuPrimitiveSubTrigger>
));
DropdownMenuSubTrigger.displayName = DropdownMenuPrimitiveSubTrigger.displayName;
