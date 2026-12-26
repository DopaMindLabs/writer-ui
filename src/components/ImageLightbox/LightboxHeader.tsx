import { X } from '../../icons/index.js';
import { IconButton } from '../../icons/icon.js';
import { Eyebrow } from '../Eyebrow.js';

export const LightboxHeader = ({
  name,
  onClose,
}: {
  name: string | undefined;
  onClose: () => void;
}) => (
  <div className="flex items-center justify-between gap-2 pb-1.5">
    <Eyebrow asChild>
      <span className="min-w-0 truncate">{name}</span>
    </Eyebrow>
    <IconButton
      icon={X}
      label="Close image"
      buttonSize="sm"
      iconSize="sm"
      onClick={onClose}
      data-testid="image-lightbox-close"
      className="text-ink-4"
    />
  </div>
);
