import { forwardRef, type HTMLAttributes } from '@/libs/react.js';
import { cva, type VariantProps } from '@/libs/variants.js';
import { cn } from '@/utils/cn.js';
import { Icon } from '@/elements/Icon.js';
import { STATUS_ICON, STATUS_ICON_TONE, type StatusKind } from '@/elements/statusRole.js';

const statusGlyphRecipe = cva('inline-flex items-center gap-1.5', {
  variants: {
    kind: {
      error: 'text-danger',
      warning: 'text-warning',
      success: 'text-success',
      info: 'text-info',
    },
    size: {
      caption: 'text-caption',
      label: 'text-control font-medium',
    },
  },
  defaultVariants: { kind: 'info', size: 'caption' },
});

export interface StatusGlyphProps
  extends HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof statusGlyphRecipe> {
  kind?: StatusKind;
}

export const StatusGlyph = forwardRef<HTMLSpanElement, StatusGlyphProps>(
  ({ kind = 'info', size, className, children, ...props }, ref) => (
    <span
      ref={ref}
      className={cn(statusGlyphRecipe({ kind, size }), className)}
      {...props}
    >
      <Icon icon={STATUS_ICON[kind]} size="xs" className={STATUS_ICON_TONE[kind]} />
      <span>{children}</span>
    </span>
  ),
);
StatusGlyph.displayName = 'StatusGlyph';
