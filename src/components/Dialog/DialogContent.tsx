import { forwardRef } from 'react';
import { IconButton } from '@/components/IconButton.js';
import { cn } from '@/lib/cn.js';
import * as RadixDialog from '@/radix/Dialog.js';
import { DialogOverlay } from './DialogOverlay.js';
import { overlayZoomClass } from '@/components/overlayStyles.js';

export interface DialogContentProps
  extends React.ComponentPropsWithoutRef<typeof RadixDialog.Content> {
  closeLabel: string;
}

export const DialogContent = forwardRef<
  React.ComponentRef<typeof RadixDialog.Content>,
  DialogContentProps
>(({ className, closeLabel, children, ...props }, ref) => (
  <RadixDialog.Portal>
    <DialogOverlay />
    <RadixDialog.Content
      ref={ref}
      className={cn(
        'writer-dialog grid w-full max-w-lg gap-4 duration-200',
        overlayZoomClass,
        className,
      )}
      {...props}
    >
      {children}
      <RadixDialog.Close asChild>
        <IconButton icon="close" label={closeLabel} className="absolute right-2.5 top-2.5" />
      </RadixDialog.Close>
    </RadixDialog.Content>
  </RadixDialog.Portal>
));
DialogContent.displayName = RadixDialog.Content.displayName;
