import { forwardRef, type HTMLAttributes } from '@/libs/react.js';
import { cva, type VariantProps } from '@/libs/variants.js';
import { cn } from '@/utils/cn.js';
import { Icon } from '@/elements/Icon.js';
import { STATUS_ICON, STATUS_ICON_TONE_ON_BG, type StatusKind } from '@/elements/statusRole.js';
import { statusSurfaceClass } from './statusStyles.js';

const statusBadgeRecipe = cva('writer-badge', {
  variants: {
    kind: statusSurfaceClass,
    size: {
      sm: 'px-1.5 py-1',
      md: 'px-2 py-1.5',
    },
  },
  defaultVariants: { size: 'sm' },
});

export interface StatusBadgeProps
  extends HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof statusBadgeRecipe> {
  kind?: StatusKind;
  glyph?: boolean;
}

export const StatusBadge = forwardRef<HTMLSpanElement, StatusBadgeProps>(
  ({ kind = 'info', size, glyph = true, className, children, ...props }, ref) => (
    <span
      ref={ref}
      className={cn(statusBadgeRecipe({ kind, size }), className)}
      {...props}
    >
      {glyph ? <Icon icon={STATUS_ICON[kind]} size="xs" className={STATUS_ICON_TONE_ON_BG[kind]} /> : null}
      <span>{children}</span>
    </span>
  ),
);
StatusBadge.displayName = 'StatusBadge';
