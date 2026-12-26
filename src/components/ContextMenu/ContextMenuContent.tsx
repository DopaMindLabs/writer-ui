import { forwardRef } from 'react';
import { cn } from '@/lib/cn.js';
import {
  ContextMenuPrimitiveContent,
  ContextMenuPrimitivePortal,
} from '@/components/context-menu.primitives.js';

const CONTENT_CLASS =
  'z-50 min-w-[11rem] overflow-hidden border border-rule bg-paper py-1.5 text-ink shadow-overlay-popover data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95';

export const ContextMenuContent = forwardRef<
  React.ComponentRef<typeof ContextMenuPrimitiveContent>,
  React.ComponentPropsWithoutRef<typeof ContextMenuPrimitiveContent>
>(({ className, ...props }, ref) => (
  <ContextMenuPrimitivePortal>
    <ContextMenuPrimitiveContent
      ref={ref}
      className={cn(CONTENT_CLASS, className)}
      {...props}
    />
  </ContextMenuPrimitivePortal>
));
ContextMenuContent.displayName = ContextMenuPrimitiveContent.displayName;
