import { useCallback, useEffect } from '@/libs/react.js';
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

const useArrowKeyPaging = (
  enabled: boolean,
  onPage: (delta: number) => void,
) => {
  useEffect(() => {
    if (!enabled) return undefined;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') onPage(-1);
      if (e.key === 'ArrowRight') onPage(1);
    };
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('keydown', onKey); };
  }, [enabled, onPage]);
};

export const ImageLightbox = ({
  images, index, open, onOpenChange, onIndexChange,
  description, closeLabel, previousLabel, nextLabel,
}: ImageLightboxProps) => {
  const current = images.at(index);
  const count = images.length;
  const canPage = count > 1 && Boolean(onIndexChange);

  const go = useCallback(
    (delta: number) => {
      if (!onIndexChange || count === 0) return;
      onIndexChange((index + delta + count) % count);
    },
    [onIndexChange, count, index],
  );

  useArrowKeyPaging(open && canPage, go);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogSurface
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
          onPage={go}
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
