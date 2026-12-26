import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/lib/cn.js';
import { X } from '@/icons/index.js';
import { Icon } from '@/icons/Icon.js';
import { STATUS_ICON, STATUS_ICON_TONE_ON_BG, type StatusKind } from '@/icons/statusRole.js';
import { statusSurfaceClass } from './statusStyles.js';

interface InlineBannerBaseProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  kind?: StatusKind;
  title?: ReactNode;
  action?: string;
  onAction?: () => void;
  onDismiss?: () => void;
}

/** A banner that can be closed needs words for its close button. */
type DismissProps =
  | { dismissible: true; dismissLabel: string }
  | { dismissible?: false; dismissLabel?: string };

export type InlineBannerProps = InlineBannerBaseProps & DismissProps;

export const InlineBanner = forwardRef<HTMLDivElement, InlineBannerProps>(
  (
    {
      kind = 'info',
      title,
      action,
      onAction,
      dismissible = false,
      dismissLabel,
      onDismiss,
      className,
      children,
      ...props
    },
    ref,
  ) => (
    <div
      ref={ref}
      role="status"
      className={cn('writer-banner', statusSurfaceClass[kind], className)}
      {...props}
    >
      <Icon
        icon={STATUS_ICON[kind]}
        size="sm"
        className={cn('mt-0.5 shrink-0', STATUS_ICON_TONE_ON_BG[kind])}
      />
      <div className="flex-1">
        {title ? (
          <p className="text-control font-semibold">{title}</p>
        ) : null}
        {children ? (
          <div className="text-body-sm leading-relaxed">
            {children}
          </div>
        ) : null}
        {action ? (
          <button
            type="button"
            onClick={onAction}
            className="mt-1 text-caption font-medium underline underline-offset-2 focus-visible:outline-current"
          >
            {action}
          </button>
        ) : null}
      </div>
      {dismissible ? (
        <button
          type="button"
          aria-label={dismissLabel}
          onClick={onDismiss}
          className="-m-3 grid size-11 shrink-0 place-items-center focus-visible:outline-current"
        >
          <Icon icon={X} size="xs" />
        </button>
      ) : null}
    </div>
  ),
);
InlineBanner.displayName = 'InlineBanner';
