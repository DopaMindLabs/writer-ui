import { forwardRef, type HTMLAttributes } from '@/libs/react.js';
import { cn } from '@/utils/cn.js';

/** Fixed above the mobile tabs or below the desktop toolbar. Only the notice receives clicks. */
export type NoticeDockProps = HTMLAttributes<HTMLDivElement>;

export const NoticeDock = forwardRef<HTMLDivElement, NoticeDockProps>(
  ({ className, children, ...props }, ref) => (
    <div className="writer-notice-dock" data-testid="notice-dock">
      <div ref={ref} className={cn('pointer-events-auto', className)} {...props}>
        {children}
      </div>
    </div>
  ),
);
NoticeDock.displayName = 'NoticeDock';
