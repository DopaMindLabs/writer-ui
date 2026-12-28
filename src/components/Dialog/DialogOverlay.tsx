import { forwardRef } from 'react';
import { cn } from '@/lib/cn.js';
import * as RadixDialog from '@/radix/Dialog.js';
import { overlayFadeClass } from '@/components/overlayStyles.js';

export const DialogOverlay = forwardRef<
  React.ComponentRef<typeof RadixDialog.Overlay>,
  React.ComponentPropsWithoutRef<typeof RadixDialog.Overlay>
>(({ className, ...props }, ref) => (
  <RadixDialog.Overlay
    ref={ref}
    className={cn(
      'fixed inset-0 z-50 bg-scrim',
      overlayFadeClass,
      className,
    )}
    {...props}
  />
));
DialogOverlay.displayName = RadixDialog.Overlay.displayName;
