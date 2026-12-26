import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { Icon, type IconSize, type IconSource } from '../icons/icon.js';
import { cn } from '../lib/cn.js';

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

const buttonStyles = (tool: boolean, size: IconButtonSize, active?: boolean) => {
  if (tool) {
    return cn(
      'size-[var(--hit,1.75rem)] flex-none disabled:pointer-events-none disabled:opacity-50',
      active ? 'bg-ink text-paper' : 'text-ink-3 enabled:hover:text-ink',
    );
  }
  return cn(
    size === 'sm' ? 'h-7 w-7' : 'h-9 w-9',
    active ? 'text-ink hover:bg-paper-2' : 'text-ink-3 hover:bg-paper-2 hover:text-ink',
  );
};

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
    const tool = variant === 'tool';
    return (
      <button
        ref={ref}
        type={type ?? 'button'}
        aria-label={label}
        title={tool ? label : undefined}
        aria-pressed={typeof active === 'boolean' ? active : undefined}
        className={cn(
          'inline-flex items-center justify-center transition-colors',
          buttonStyles(tool, buttonSize, active),
          'focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink',
          'data-[state=open]:bg-paper-2 data-[state=open]:text-ink',
          className,
        )}
        {...rest}
      >
        <Icon
          icon={icon}
          size={iconSize}
          strokeWidth={strokeWidth ?? (tool ? 1.5 : undefined)}
          className={tool ? 'size-[var(--glyph,1rem)]' : undefined}
        />
      </button>
    );
  },
);
IconButton.displayName = 'IconButton';
