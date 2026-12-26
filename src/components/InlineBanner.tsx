import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cva, type VariantProps } from '@/lib/variants.js';
import { cn } from '@/lib/cn.js';
import { X } from '@/icons/index.js';
import { Icon } from '@/icons/icon.js';
import { STATUS_ICON, STATUS_ICON_TONE_ON_BG, type StatusKind } from '@/icons/statusRole.js';

const inlineBannerRecipe = cva(
  'flex items-start gap-3 border-l-[3px] px-4 py-3',
  {
    variants: {
      kind: {
        error: 'border-danger-base bg-danger-bg text-danger-bg-ink',
        warning: 'border-warning-base bg-warning-bg text-warning-bg-ink',
        success: 'border-success-base bg-success-bg text-success-bg-ink',
        info: 'border-info-base bg-info-bg text-info-bg-ink',
      },
    },
    defaultVariants: { kind: 'info' },
  },
);

interface InlineBannerBaseProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'title'>,
    VariantProps<typeof inlineBannerRecipe> {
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
      className={cn(inlineBannerRecipe({ kind }), className)}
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
