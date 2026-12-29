import type { ComponentProps } from '@/libs/react.js';
import { useObjectUrl } from '@/hooks/useObjectUrl.js';

interface BlobImageProps extends Omit<ComponentProps<'img'>, 'src'> {
  blob: Blob;
  alt: string;
}

export const BlobImage = ({ blob, alt, ...props }: BlobImageProps) => {
  const url = useObjectUrl(blob);
  return url ? <img src={url} alt={alt} {...props} /> : null;
};
