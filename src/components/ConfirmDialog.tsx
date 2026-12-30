import { useRef } from '@/libs/react.js';
import { useDialogFocus } from '@/elements/Dialog/useDialogFocus.js';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/Dialog/index.js';
import { Button, type ButtonKind } from './Button.js';

export interface ConfirmDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  confirmLabel: string;
  cancelLabel: string;
  closeLabel: string;
  confirmKind?: ButtonKind;
  onConfirm: () => void;
}

export const ConfirmDialog = ({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel,
  cancelLabel,
  closeLabel,
  confirmKind = 'primary',
  onConfirm,
}: ConfirmDialogProps) => {
  const initialFocus = useRef<HTMLButtonElement>(null);
  const focusProps = useDialogFocus({ initialFocus });
  const isDestructive = confirmKind === 'dangerous';

  const handleConfirm = (): void => {
    onConfirm();
    onOpenChange(false);
  };
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        {...focusProps}
        data-testid="confirm-dialog"
        closeLabel={closeLabel}
        className="max-w-(--writer-confirm-width)"
        {...(description ? {} : { 'aria-describedby': undefined })}
      >
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          {description && (
            <DialogDescription className="text-note text-ink-3">
              {description}
            </DialogDescription>
          )}
        </DialogHeader>
        <div className="writer-dialog-footer">
          <DialogClose asChild>
            <Button
              ref={isDestructive ? initialFocus : undefined}
              kind="secondary"
              size="sm"
              data-testid="confirm-dialog-cancel"
            >
              {cancelLabel}
            </Button>
          </DialogClose>
          <Button
            kind={confirmKind}
            size="sm"
            data-testid="confirm-dialog-confirm"
            ref={isDestructive ? undefined : initialFocus}
            onClick={handleConfirm}
          >
            {confirmLabel}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
