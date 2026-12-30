import { forwardRef } from '@/libs/react.js';
import { cn } from '@/utils/cn.js';
import { InlineBanner, type InlineBannerProps } from './InlineBanner.js';

export type ToastProps = InlineBannerProps;

/** An InlineBanner with a fixed width, for use in NoticeDock. It fills the width of a phone. */
export const Toast = forwardRef<HTMLDivElement, ToastProps>(
  ({ className, ...props }, ref) => (
    <InlineBanner ref={ref} className={cn('md:w-80', className)} {...props} />
  ),
);
Toast.displayName = 'Toast';
