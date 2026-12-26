import { forwardRef } from 'react';
import { IconButton } from '@/components/IconButton.js';
import { cn } from '@/lib/cn.js';
import {
  DialogPrimitiveClose,
  DialogPrimitiveContent,
  DialogPrimitivePortal,
} from './Dialog.primitives.js';
import { DialogOverlay } from './DialogOverlay.js';
import { overlayZoomClass } from '@/components/overlayStyles.js';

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
        'writer-dialog grid w-full max-w-lg gap-4 duration-200',
        overlayZoomClass,
        className,
      )}
      {...props}
    >
      {children}
      <DialogPrimitiveClose asChild>
        <IconButton icon="close" label={closeLabel} className="absolute right-2.5 top-2.5" />
      </DialogPrimitiveClose>
    </DialogPrimitiveContent>
  </DialogPrimitivePortal>
));
DialogContent.displayName = DialogPrimitiveContent.displayName;
