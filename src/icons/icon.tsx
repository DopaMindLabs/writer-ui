import { forwardRef, type ButtonHTMLAttributes } from 'react';
import type { LucideProps } from './index.js';
import { resolveIcon, type IconSource } from './iconNames.js';
import { cn } from '../cn.js';

export type { IconName, IconSource } from './iconNames.js';
export type IconSize = 'xs' | 'sm' | 'md' | 'lg';

const ICON_SIZE: Record<IconSize, string> = {
  xs: 'h-3 w-3',
  sm: 'h-3.5 w-3.5',
  md: 'h-4 w-4',
  lg: 'h-5 w-5',
};

export interface IconProps extends Omit<LucideProps, 'size'> {
  icon: IconSource;
  size?: IconSize | number;
}

export const Icon = ({ icon, size = 'sm', className, ...props }: IconProps) => {
  const Glyph = resolveIcon(icon);
  const labelled = props['aria-label'] ?? props['aria-labelledby'];
  return (
    <Glyph
      size={typeof size === 'number' ? size : undefined}
      className={cn(typeof size === 'string' && ICON_SIZE[size], className)}
      aria-hidden={labelled ? undefined : true}
      {...props}
    />
  );
};

export type IconButtonSize = 'sm' | 'md';

interface IconButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  icon: IconSource;
  label: string;
  buttonSize?: IconButtonSize;
  iconSize?: IconSize;
  active?: boolean;
  strokeWidth?: number;
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  (
    {
      icon,
      label,
      buttonSize = 'sm',
      iconSize = 'sm',
      active,
      strokeWidth,
      className,
      type,
      ...rest
    },
    ref,
  ) => {
    return (
      <button
        ref={ref}
        type={type ?? 'button'}
        aria-label={label}
        aria-pressed={typeof active === 'boolean' ? active : undefined}
        className={cn(
          'inline-flex items-center justify-center transition-colors',
          buttonSize === 'sm' ? 'h-7 w-7' : 'h-9 w-9',
          active
            ? 'text-ink hover:bg-paper-2'
            : 'text-ink-3 hover:bg-paper-2 hover:text-ink',
          'focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink',
          'data-[state=open]:bg-paper-2 data-[state=open]:text-ink',
          className,
        )}
        {...rest}
      >
        <Icon icon={icon} size={iconSize} strokeWidth={strokeWidth} />
      </button>
    );
  },
);
IconButton.displayName = 'IconButton';
