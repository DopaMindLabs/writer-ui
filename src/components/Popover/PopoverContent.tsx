import { forwardRef } from 'react';
import { cn } from '@/lib/cn.js';
import * as RadixPopover from '@/radix/Popover.js';
import { overlayFadeClass } from '@/components/overlayStyles.js';

export const PopoverContent = forwardRef<
  React.ComponentRef<typeof RadixPopover.Content>,
  React.ComponentPropsWithoutRef<typeof RadixPopover.Content>
>(({ className, align = 'start', sideOffset = 6, ...props }, ref) => (
  <RadixPopover.Portal>
    <RadixPopover.Content
      ref={ref}
      align={align}
      sideOffset={sideOffset}
      collisionPadding={8}
      className={cn(
        'z-50 border border-rule bg-paper text-ink shadow-overlay-popover outline-none',
        overlayFadeClass,
        className,
      )}
      {...props}
    />
  </RadixPopover.Portal>
));
PopoverContent.displayName = RadixPopover.Content.displayName;
