import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from '@/libs/react.js';
import { cva, type VariantProps } from '@/libs/variants.js';
import { cn } from '@/utils/cn.js';
import { ButtonBase } from '@/elements/ButtonBase.js';

const glyphRecipe = cva(
  'writer-icon-button',
  {
    variants: {
      on: {
        true: 'font-medium',
        false: 'font-normal',
      },
      italic: {
        true: 'font-serif italic',
        false: '',
      },
    },
    defaultVariants: { on: false, italic: false },
  },
);

type GlyphVariants = VariantProps<typeof glyphRecipe>;

export interface GlyphProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'>,
    GlyphVariants {
  children: ReactNode;
  size?: number;
  label: string;
}

export const Glyph = forwardRef<HTMLButtonElement, GlyphProps>(
  (
    {
      children,
      size,
      on,
      italic,
      label,
      className,
      style,
      ...rest
    },
    ref,
  ) => {
    return (
      <ButtonBase
        ref={ref}
        aria-label={label}
        aria-pressed={on ?? undefined}
        className={cn(glyphRecipe({ on, italic }), className)}
        style={{
          width: size ?? 'var(--writer-control-sm)',
          height: size ?? 'var(--writer-control-sm)',
          fontSize: size === undefined ? 'var(--writer-text-field)' : Math.round(size / 2),
          lineHeight: 1,
          ...style,
        }}
        {...rest}
      >
        {children}
      </ButtonBase>
    );
  },
);
Glyph.displayName = 'Glyph';
