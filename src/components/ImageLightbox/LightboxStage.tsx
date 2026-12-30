import { BlobImage } from '@/elements/BlobImage.js';
import type { LightboxImage } from '@/components/ImageLightbox.js';
import { ChevronLeftIcon, ChevronRightIcon } from '@/elements/icons/index.js';
import { IconButton } from '@/components/IconButton.js';

export const LightboxStage = ({
  image,
  canPage,
  previousLabel,
  nextLabel,
  onPage,
}: {
  image?: LightboxImage;
  canPage: boolean;
  previousLabel: string;
  nextLabel: string;
  onPage: (delta: number) => void;
}) => (
  <div className="relative flex min-h-0 flex-1 items-center justify-center">
    {canPage && (
      <IconButton
        icon={ChevronLeftIcon}
        label={previousLabel}
        onClick={() => { onPage(-1); }}
        data-testid="image-lightbox-prev"
        className="absolute start-1 rtl:rotate-180 z-10 bg-paper/80 text-ink-3 hover:bg-paper hover:text-ink"
      />
    )}
    {image ? (
      <BlobImage
        blob={image.blob}
        alt={image.name}
        data-testid="image-lightbox-image"
        className="max-h-[min(80vh,calc(90vh-5rem))] max-w-[88vw] object-contain"
      />
    ) : null}
    {canPage && (
      <IconButton
        icon={ChevronRightIcon}
        label={nextLabel}
        onClick={() => { onPage(1); }}
        data-testid="image-lightbox-next"
        className="absolute end-1 rtl:rotate-180 z-10 bg-paper/80 text-ink-3 hover:bg-paper hover:text-ink"
      />
    )}
  </div>
);
