import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { Icon, type IconSize, type IconSource } from '@/icons/Icon.js';
import { cn } from '@/lib/cn.js';

export type IconButtonSize = 'sm' | 'md';

interface IconButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  icon: IconSource;
  label: string;
  variant?: 'default' | 'tool';
  buttonSize?: IconButtonSize;
  iconSize?: IconSize;
  active?: boolean;
  strokeWidth?: number;
}

const getIconButtonClass = (variant: IconButtonProps['variant'], size: IconButtonSize) =>
  variant === 'tool'
    ? 'writer-tool-button'
    : cn('writer-icon-button', size === 'md' && 'size-(--writer-control-md)');

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  (
    {
      icon,
      label,
      variant = 'default',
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
    const isTool = variant === 'tool';
    return (
      <button
        ref={ref}
        type={type ?? 'button'}
        aria-label={label}
        title={isTool ? label : undefined}
        aria-pressed={typeof active === 'boolean' ? active : undefined}
        className={cn('writer-focus-ring', getIconButtonClass(variant, buttonSize), className)}
        {...rest}
      >
        <Icon
          icon={icon}
          size={iconSize}
          strokeWidth={strokeWidth ?? (isTool ? 1.5 : undefined)}
          className={isTool ? 'size-[var(--glyph,1rem)]' : undefined}
        />
      </button>
    );
  },
);
IconButton.displayName = 'IconButton';
