import { forwardRef } from 'react';
import { cn } from '@/lib/cn.js';
import * as RadixTooltip from '@/radix/Tooltip.js';

export const TooltipContent = forwardRef<
  React.ComponentRef<typeof RadixTooltip.Content>,
  React.ComponentPropsWithoutRef<typeof RadixTooltip.Content>
>(({ className, sideOffset = 4, ...props }, ref) => (
  <RadixTooltip.Portal>
    <RadixTooltip.Content
      ref={ref}
      sideOffset={sideOffset}
      className={cn(
        'z-50 overflow-hidden border border-rule bg-paper px-2 py-1 text-caption text-ink-2 shadow-overlay-tooltip animate-in fade-in-0 zoom-in-95',
        className,
      )}
      {...props}
    />
  </RadixTooltip.Portal>
));
TooltipContent.displayName = RadixTooltip.Content.displayName;
