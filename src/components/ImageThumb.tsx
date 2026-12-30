import { forwardRef, type HTMLAttributes } from '@/libs/react.js';
import { cva, type VariantProps } from '@/libs/variants.js';
import { cn } from '@/utils/cn.js';
import { BlobImage } from '@/elements/BlobImage.js';
import { IconButton } from './IconButton.js';
import { CloseIcon } from '@/elements/icons/index.js';
import { ButtonBase } from '@/elements/ButtonBase.js';

const imageThumbRecipe = cva(
  'writer-reveal relative inline-flex shrink-0 overflow-hidden border border-rule bg-paper-2',
  {
    variants: {
      size: {
        sm: 'h-12 w-12',
        md: 'h-20 w-20',
      },
    },
    defaultVariants: { size: 'md' },
  },
);

interface ImageThumbBaseProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'children'>,
    VariantProps<typeof imageThumbRecipe> {
  blob: Blob;
  name: string;
  removeTestId?: string;
  openTestId?: string;
}

type OpenProps =
  | { onOpen: () => void; openLabel: string }
  | { onOpen?: undefined; openLabel?: undefined };
type RemoveProps =
  | { onRemove: () => void; removeLabel: string }
  | { onRemove?: undefined; removeLabel?: undefined };

export type ImageThumbProps = ImageThumbBaseProps & OpenProps & RemoveProps;

export const ImageThumb = forwardRef<HTMLDivElement, ImageThumbProps>(
  (
    {
      blob, name, size, onRemove, removeLabel, removeTestId, onOpen, openLabel, openTestId,
      className, ...props
    },
    ref,
  ) => {
    const image = <BlobImage blob={blob} alt={name} className="h-full w-full object-cover" />;
    return (
      <div ref={ref} className={cn(imageThumbRecipe({ size }), className)} {...props}>
        {onOpen ? (
          <ButtonBase
            onClick={onOpen}
            aria-label={openLabel}
            data-testid={openTestId}
            className="h-full w-full cursor-zoom-in focus-visible:inset-ring-(length:--focus-ring-width) focus-visible:inset-ring-ink"
          >
            {image}
          </ButtonBase>
        ) : image}
        {onRemove ? (
          <IconButton
            icon={CloseIcon}
            label={removeLabel}
            buttonSize="sm"
            iconSize="xs"
            onClick={onRemove}
            data-testid={removeTestId}
            className="writer-reveal-action absolute end-0 top-0 size-6 bg-paper text-ink-3 hover:text-ink focus-visible:inset-ring-(length:--focus-ring-width) focus-visible:inset-ring-ink"
          />
        ) : null}
      </div>
    );
  },
);
ImageThumb.displayName = 'ImageThumb';
