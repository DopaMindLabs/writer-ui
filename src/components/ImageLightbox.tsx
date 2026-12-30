import type { KeyboardEvent } from '@/libs/react.js';
import { useDialogFocus } from '@/elements/Dialog/useDialogFocus.js';
import { Dialog, DialogDescription, DialogSurface, DialogTitle } from '@/elements/Dialog/index.js';
import { cn } from '@/utils/cn.js';
import { LightboxHeader } from '@/components/ImageLightbox/LightboxHeader.js';
import { LightboxStage } from '@/components/ImageLightbox/LightboxStage.js';
import { overlayFadeClass } from '@/elements/overlayStyles.js';

export interface LightboxImage {
  blob: Blob;
  name: string;
}

export interface ImageLightboxProps {
  images: readonly LightboxImage[];
  index: number;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onIndexChange?: (index: number) => void;
  /** Accessible description, and the accessible name when there is no image. */
  description: string;
  closeLabel: string;
  previousLabel: string;
  nextLabel: string;
}

export const ImageLightbox = ({
  images, index, open, onOpenChange, onIndexChange,
  description, closeLabel, previousLabel, nextLabel,
}: ImageLightboxProps) => {
  const focusProps = useDialogFocus();
  const current = images.at(index);
  const count = images.length;
  const canPage = count > 1 && Boolean(onIndexChange);

  const changePage = (delta: number) => {
    if (!canPage) return;
    onIndexChange?.((index + delta + count) % count);
  };

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.defaultPrevented) return;
    const direction = event.currentTarget.matches(':dir(rtl)') ? -1 : 1;
    if (event.key === 'ArrowLeft') changePage(-direction);
    if (event.key === 'ArrowRight') changePage(direction);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogSurface
        {...focusProps}
        onKeyDown={handleKeyDown}
        data-testid="image-lightbox"
        className={cn(
          'flex max-h-[90vh] max-w-[92vw] flex-col p-2',
          overlayFadeClass,
        )}
      >
        <DialogTitle className="sr-only">
          {current?.name ?? description}
        </DialogTitle>
        <DialogDescription className="sr-only">
          {description}
        </DialogDescription>

        <LightboxHeader
          name={current?.name}
          closeLabel={closeLabel}
          onClose={() => { onOpenChange(false); }}
        />
        <LightboxStage
          image={current}
          canPage={canPage}
          previousLabel={previousLabel}
          nextLabel={nextLabel}
          onPage={changePage}
        />

        {count > 1 && (
          <div
            data-testid="image-lightbox-counter"
            aria-live="polite"
            className="pt-1 text-center writer-caption"
          >
            {index + 1} / {count}
          </div>
        )}
      </DialogSurface>
    </Dialog>
  );
};
