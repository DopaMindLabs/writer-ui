import { cn } from '@/utils/cn.js';
import { Link } from '@/elements/Link.js';
import { menuItemRecipe } from '@/elements/MenuItem.recipe.js';
import { PopoverClose } from '@/elements/Popover/index.js';
import type { PopoverMenuItemProps } from './PopoverMenuItem.types.js';
import { ButtonBase } from '@/elements/ButtonBase.js';

export const PopoverMenuItem = ({
  children, href, onClick, badge, kbd, danger, muted, disabled, testId,
}: PopoverMenuItemProps) => {
  const className = cn(
    menuItemRecipe({ disabled }),
    !disabled && danger && 'writer-menu-item-danger',
    !disabled && muted && 'writer-menu-item-muted',
  );
  const content = (
    <>
      <span className="flex-1">{children}</span>
      {badge !== undefined && (
        <span data-testid={testId && `${testId}-badge`} className="writer-caption shrink-0">
          {badge}
        </span>
      )}
      {kbd && <span className="writer-caption shrink-0">{kbd}</span>}
    </>
  );

  if (disabled) {
    return <ButtonBase disabled data-testid={testId} className={className}>{content}</ButtonBase>;
  }
  return (
    <PopoverClose asChild>
      {href ? (
        <Link to={href} data-testid={testId} className={className}>{content}</Link>
      ) : (
        <ButtonBase onClick={onClick} data-testid={testId} className={className}>
          {content}
        </ButtonBase>
      )}
    </PopoverClose>
  );
};
