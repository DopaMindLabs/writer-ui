import { forwardRef } from 'react';
import { cn } from '@/lib/cn.js';
import { DialogPrimitiveOverlay } from './Dialog.primitives.js';
import { overlayFadeClass } from '@/components/overlayStyles.js';

export const DialogOverlay = forwardRef<
  React.ComponentRef<typeof DialogPrimitiveOverlay>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitiveOverlay>
>(({ className, ...props }, ref) => (
  <DialogPrimitiveOverlay
    ref={ref}
    className={cn(
      'fixed inset-0 z-50 bg-scrim',
      overlayFadeClass,
      className,
    )}
    {...props}
  />
));
DialogOverlay.displayName = DialogPrimitiveOverlay.displayName;
