import { forwardRef, type HTMLAttributes, type ReactNode } from '@/libs/react.js';
import { TypographyLabel, TypographyP } from '@/elements/typography/index.js';
import { cn } from '@/utils/cn.js';

export interface EmptyStateProps extends HTMLAttributes<HTMLDivElement> {
  title?: string;
  caption?: string;
  picture?: ReactNode;
  /** One or two buttons. */
  actions?: ReactNode;
}

export const EmptyState = forwardRef<HTMLDivElement, EmptyStateProps>(
  ({ title, caption, picture, actions, className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'mx-auto mt-6 max-w-md border border-dashed border-rule bg-paper-2/40 p-6 text-center',
        className,
      )}
      {...props}
    >
      {picture !== undefined ? <div className="mb-4 flex justify-center">{picture}</div> : null}
      {title !== undefined ? (
        <TypographyLabel asChild>
          <h3 className="mb-2">{title}</h3>
        </TypographyLabel>
      ) : null}
      {caption !== undefined ? (
        <TypographyP variant="caption" className="text-note-lg text-ink-2">
          {caption}
        </TypographyP>
      ) : null}
      {actions !== undefined ? (
        <div className="mt-4 flex flex-wrap justify-center gap-2.5">{actions}</div>
      ) : null}
    </div>
  ),
);
EmptyState.displayName = 'EmptyState';
