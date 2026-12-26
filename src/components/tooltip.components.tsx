import { forwardRef } from 'react';
import { cn } from '@/lib/cn.js';
import {
  TooltipPrimitiveContent,
  TooltipPrimitivePortal,
} from './tooltip.primitives.js';

export const TooltipContent = forwardRef<
  React.ComponentRef<typeof TooltipPrimitiveContent>,
  React.ComponentPropsWithoutRef<typeof TooltipPrimitiveContent>
>(({ className, sideOffset = 4, ...props }, ref) => (
  <TooltipPrimitivePortal>
    <TooltipPrimitiveContent
      ref={ref}
      sideOffset={sideOffset}
      className={cn(
        'z-50 overflow-hidden border border-rule bg-paper px-2 py-1 font-sans text-[12px] text-ink-2 shadow-overlay-tooltip animate-in fade-in-0 zoom-in-95',
        className,
      )}
      {...props}
    />
  </TooltipPrimitivePortal>
));
TooltipContent.displayName = TooltipPrimitiveContent.displayName;
