import { forwardRef, type HTMLAttributes, type ReactNode } from '@/libs/react.js';
import { cn } from '@/utils/cn.js';
import { Icon } from '@/elements/Icon.js';
import { STATUS_ICON, STATUS_ICON_TONE_ON_BG, type StatusKind } from '@/elements/statusRole.js';
import { statusSurfaceClass } from './statusStyles.js';
import { CloseIcon } from '@/elements/icons/index.js';
import { ButtonBase } from '@/elements/ButtonBase.js';

interface InlineBannerBaseProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  kind?: StatusKind;
  title?: ReactNode;
  action?: string;
  onAction?: () => void;
  onDismiss?: () => void;
}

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
      <div className="min-w-0 flex-1 wrap-anywhere">
        {title ? (
          <p className="text-control font-semibold">{title}</p>
        ) : null}
        {children ? (
          <div className="text-body-sm leading-relaxed">
            {children}
          </div>
        ) : null}
        {action ? (
          <ButtonBase
            onClick={onAction}
            className="mt-1 text-caption font-medium underline underline-offset-2 focus-visible:outline-current"
          >
            {action}
          </ButtonBase>
        ) : null}
      </div>
      {dismissible ? (
        <ButtonBase
          aria-label={dismissLabel}
          onClick={onDismiss}
          className="-m-3 grid size-11 shrink-0 place-items-center focus-visible:outline-current"
        >
          <Icon icon={CloseIcon} size="xs" />
        </ButtonBase>
      ) : null}
    </div>
  ),
);
InlineBanner.displayName = 'InlineBanner';
