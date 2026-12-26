import {
  forwardRef,
  type ButtonHTMLAttributes,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
} from 'react';
import { cn } from '@/lib/cn.js';
import type { IconSource } from '@/icons/Icon.js';
import { menuItemRecipe } from './MenuItem.recipe.js';
import { MenuItemContent } from './MenuItemContent.js';
import { SlotPrimitive } from './Slot.primitives.js';

export interface MenuItemProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'disabled'> {
  /** The row label. Omitted in `asChild` mode, where the child owns the content. */
  label?: ReactNode;
  /** Leading glyph. Ignored when `danger` is set (danger always shows the ✕ icon). */
  icon?: IconSource;
  /**
   * Trailing shortcut hint (a `Kbd`, or any node). Hidden when `checked` under
   * the default trailing check; kept visible when `checkPosition="leading"`.
   */
  shortcut?: ReactNode;
  /** Destructive item: shows the ✕ icon and is placed under a divider by the caller. */
  danger?: boolean;
  disabled?: boolean;
  /** Shows a check; the row still reads as a normal item. */
  checked?: boolean;
  /**
   * Where the check sits. `trailing` (default) replaces the shortcut with a
   * trailing tick when checked — the on/off menu idiom. `leading` reserves a
   * fixed gutter so a list of rows aligns whether ticked or not, and keeps the
   * trailing shortcut visible alongside the tick (e.g. a completed guided tour
   * that still shows its ⌘? hint).
   */
  checkPosition?: 'leading' | 'trailing';
  /**
   * Render the row as the provided child (e.g. a router `Link`) instead of a
   * `<button>`. In this mode the child owns the content — the structured
   * `icon`/`label`/`shortcut` layout applies to the default button mode only.
   */
  asChild?: boolean;
}

/**
 * A native `<button disabled>` blocks focus and activation for free, but the
 * `asChild` path (a router `Link` / anchor) keeps neither. Guarding the click
 * means a disabled row cannot navigate on click — or on Enter, which dispatches
 * a click on a link — so a router `Link` sees `defaultPrevented` and stays put.
 * Focus is removed separately via `tabIndex={-1}`.
 */
const getMenuClickHandler =
  (disabled: boolean, onClick: MenuItemProps['onClick']) =>
  (event: ReactMouseEvent<HTMLButtonElement>) => {
    if (disabled) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  };

interface MenuInteractionProps {
  asChild: boolean;
  disabled: boolean;
  danger: boolean;
  type: MenuItemProps['type'];
  tabIndex: MenuItemProps['tabIndex'];
  onClick: MenuItemProps['onClick'];
}

/**
 * The row's interaction + a11y DOM props. The default button path gets native
 * `disabled` (which blocks focus and activation for free); the `asChild` path
 * (a link) can't take it, so it leans on `aria-disabled`, `tabIndex={-1}` and
 * the click guard instead.
 */
const getMenuItemProps = ({
  asChild,
  disabled,
  danger,
  type,
  tabIndex,
  onClick,
}: MenuInteractionProps) => ({
  type: asChild ? undefined : (type ?? 'button'),
  disabled: asChild ? undefined : disabled,
  'aria-disabled': disabled || undefined,
  'data-danger': danger || undefined,
  tabIndex: disabled ? -1 : tabIndex,
  onClick: getMenuClickHandler(disabled, onClick),
});

export const MenuItem = forwardRef<HTMLButtonElement, MenuItemProps>(
  (
    {
      label,
      icon,
      shortcut,
      danger = false,
      disabled = false,
      checked = false,
      checkPosition = 'trailing',
      asChild = false,
      className,
      children,
      type,
      onClick,
      tabIndex,
      ...rest
    },
    ref,
  ) => {
    const Comp = asChild ? SlotPrimitive : 'button';
    return (
      <Comp
        ref={ref}
        {...rest}
        {...getMenuItemProps({ asChild, disabled, danger, type, tabIndex, onClick })}
        data-checked={checked || undefined}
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
      </Comp>
    );
  },
);
MenuItem.displayName = 'MenuItem';
