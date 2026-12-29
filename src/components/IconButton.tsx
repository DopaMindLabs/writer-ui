import { forwardRef, type ButtonHTMLAttributes } from '@/libs/react.js';
import { Icon, type IconSize, type IconSource } from '@/elements/Icon.js';
import { cn } from '@/utils/cn.js';
import { ButtonBase } from '@/elements/ButtonBase.js';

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
      ...rest
    },
    ref,
  ) => {
    const isTool = variant === 'tool';
    return (
      <ButtonBase
        ref={ref}
        aria-label={label}
        title={isTool ? label : undefined}
        aria-pressed={active}
        className={cn(
          isTool ? 'writer-tool-button' : 'writer-icon-button',
          !isTool && buttonSize === 'md' && 'size-(--writer-control-md)',
          className,
        )}
        {...rest}
      >
        <Icon
          icon={icon}
          size={iconSize}
          strokeWidth={strokeWidth ?? (isTool ? 1.5 : undefined)}
          className={isTool ? 'size-[var(--glyph,1rem)]' : undefined}
        />
      </ButtonBase>
    );
  },
);
IconButton.displayName = 'IconButton';
