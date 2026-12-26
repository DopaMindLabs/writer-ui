import { forwardRef } from 'react';
import { X } from '@/icons/index.js';
import { cn } from '@/lib/cn.js';
import {
  DialogPrimitiveClose,
  DialogPrimitiveContent,
  DialogPrimitivePortal,
} from '@/components/dialog.primitives.js';
import { DialogOverlay } from './DialogOverlay.js';

export interface DialogContentProps
  extends React.ComponentPropsWithoutRef<typeof DialogPrimitiveContent> {
  /** Read out for the close button in the corner. */
  closeLabel: string;
}

export const DialogContent = forwardRef<
  React.ComponentRef<typeof DialogPrimitiveContent>,
  DialogContentProps
>(({ className, closeLabel, children, ...props }, ref) => (
  <DialogPrimitivePortal>
    <DialogOverlay />
    <DialogPrimitiveContent
      ref={ref}
      className={cn(
        'fixed left-1/2 top-1/2 z-50 grid w-full max-w-lg -translate-x-1/2 -translate-y-1/2 gap-4 border border-rule bg-paper p-6 shadow-overlay-dialog duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95',
        className,
      )}
      {...props}
    >
      {children}
      <DialogPrimitiveClose className="absolute right-2.5 top-2.5 inline-flex h-7 w-7 items-center justify-center text-ink-3 transition-colors hover:bg-paper-2 hover:text-ink focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink">
        <X className="h-3.5 w-3.5" aria-hidden />
        <span className="sr-only">{closeLabel}</span>
      </DialogPrimitiveClose>
    </DialogPrimitiveContent>
  </DialogPrimitivePortal>
));
DialogContent.displayName = DialogPrimitiveContent.displayName;
