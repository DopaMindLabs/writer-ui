import { forwardRef, type HTMLAttributes } from 'react';
import { cva, type VariantProps } from '@/lib/variants.js';
import { cn } from '@/lib/cn.js';
import { Icon } from '@/icons/Icon.js';
import { STATUS_ICON, STATUS_ICON_TONE_ON_BG, type StatusKind } from '@/icons/statusRole.js';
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
