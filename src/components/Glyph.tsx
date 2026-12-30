import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from '@/libs/react.js';
import { cva, type VariantProps } from '@/libs/variants.js';
import { cn } from '@/utils/cn.js';
import { ButtonBase } from '@/elements/ButtonBase.js';

const glyphRecipe = cva(
  'inline-flex items-center justify-center bg-transparent writer-transition',
  {
    variants: {
      on: {
        true: 'font-semibold text-ink',
        false: 'font-normal text-ink-3 enabled:not-aria-disabled:hover:bg-paper-2 enabled:not-aria-disabled:hover:text-ink',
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
