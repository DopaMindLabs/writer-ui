import { forwardRef, type ReactNode } from '@/libs/react.js';
import { cn } from '@/utils/cn.js';
import type { IconSource } from '@/elements/Icon.js';
import { ButtonBase, type ButtonBaseProps } from '@/elements/ButtonBase.js';
import { menuItemRecipe } from '@/elements/MenuItem.recipe.js';
import { MenuItemContent } from './MenuItemContent.js';

export interface MenuItemProps extends ButtonBaseProps {
  /** With asChild, the child supplies the entire row including its label. */
  label?: ReactNode;
  icon?: IconSource;
  shortcut?: ReactNode;
  /** Destructive items replace the leading icon with a cross. */
  danger?: boolean;
  checked?: boolean;
  /** A leading check reserves its own space. A trailing check replaces the shortcut. */
  checkPosition?: 'leading' | 'trailing';
}

export const MenuItem = forwardRef<HTMLButtonElement, MenuItemProps>(
  (
    {
      label,
      icon,
      shortcut,
      danger = false,
      disabled = false,
      checked,
      checkPosition = 'trailing',
      asChild,
      className,
      children,
      ...props
    },
    ref,
  ) => (
    <ButtonBase
      ref={ref}
      aria-pressed={asChild || props.role ? undefined : checked}
      {...props}
      asChild={asChild}
      disabled={disabled}
      aria-disabled={disabled || props['aria-disabled']}
      data-danger={danger || undefined}
      data-checked={checked ? true : undefined}
      className={cn(menuItemRecipe({ disabled }), className)}
    >
      {asChild ? children : (
        <MenuItemContent
          label={label}
          icon={icon}
          danger={danger}
          checked={checked}
          shortcut={shortcut}
          checkPosition={checkPosition}
        />
      )}
    </ButtonBase>
  ),
);
MenuItem.displayName = 'MenuItem';
