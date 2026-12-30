import { useRef, type RefObject } from '@/libs/react.js';

interface DialogFocusOptions {
  initialFocus?: RefObject<HTMLElement | null>;
  onOpenAutoFocus?: (event: Event) => void;
  onCloseAutoFocus?: (event: Event) => void;
}

// Controlled dialogs without a Radix trigger must remember their own opener.
export const useDialogFocus = ({
  initialFocus, onOpenAutoFocus, onCloseAutoFocus,
}: DialogFocusOptions = {}) => {
  const opener = useRef<HTMLElement | null>(null);

  const handleOpen = (event: Event) => {
    const activeElement = document.activeElement;
    opener.current = activeElement instanceof HTMLElement ? activeElement : null;
    onOpenAutoFocus?.(event);
    if (!event.defaultPrevented && initialFocus?.current) {
      event.preventDefault();
      initialFocus.current.focus();
    }
  };

  const handleClose = (event: Event) => {
    onCloseAutoFocus?.(event);
    if (!event.defaultPrevented && opener.current?.isConnected) {
      event.preventDefault();
      opener.current.focus();
    }
    opener.current = null;
  };

  return { onOpenAutoFocus: handleOpen, onCloseAutoFocus: handleClose };
};
