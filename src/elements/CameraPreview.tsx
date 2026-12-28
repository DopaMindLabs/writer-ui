import type { ComponentProps } from '@/libs/react.js';

interface CameraPreviewProps extends ComponentProps<'video'> {
  'aria-label': string;
}

// Keep the video mounted so a new stream can attach to the same ref.
export const CameraPreview = (props: CameraPreviewProps) => (
  <video {...props} autoPlay playsInline muted />
);
