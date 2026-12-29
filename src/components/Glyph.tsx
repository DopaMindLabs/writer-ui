import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from '@/libs/react.js';
import { cva, type VariantProps } from '@/libs/variants.js';
import { cn } from '@/utils/cn.js';
import { ButtonBase } from '@/elements/ButtonBase.js';

const glyphRecipe = cva(
  'inline-flex items-center justify-center bg-transparent transition-colors disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      on: {
        true: 'font-semibold text-ink',
        false: 'font-normal text-ink-3 hover:bg-paper-2 hover:text-ink',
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
      size = 28,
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
          width: size,
          height: size,
          fontSize: Math.round(size * 0.5),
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
