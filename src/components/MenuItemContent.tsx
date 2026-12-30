import { Icon } from '@/elements/Icon.js';
import { cn } from '@/utils/cn.js';
import { CheckIcon, CloseIcon } from '@/elements/icons/index.js';
import type { MenuItemProps } from './MenuItem.js';

type MenuItemContentProps = Pick<
  MenuItemProps,
  'label' | 'icon' | 'danger' | 'checked' | 'shortcut' | 'checkPosition'
>;

export const MenuItemContent = ({
  label, icon, danger, checked, shortcut, checkPosition,
}: MenuItemContentProps) => {
  const hasLeadingCheck = checkPosition === 'leading';
  const leadingIcon = danger ? CloseIcon : icon;
  const showTrailingCheck = checked && !hasLeadingCheck;

  return (
    <>
      {hasLeadingCheck ? (
        <span className="flex w-3.5 shrink-0 justify-center">
          <Icon icon={CheckIcon} size="xs" className={cn('writer-menu-check', !checked && 'opacity-0')} />
        </span>
      ) : leadingIcon && (
        <span className={cn(
          'flex w-3.5 shrink-0 justify-center',
          danger ? 'text-inherit' : 'writer-menu-icon',
        )}>
          <Icon icon={leadingIcon} size="xs" />
        </span>
      )}
      <span className="flex-1 truncate">{label}</span>
      {showTrailingCheck ? (
        <Icon icon={CheckIcon} size="xs" className="shrink-0 writer-menu-check" />
      ) : shortcut !== undefined && shortcut !== null && (
        <span className="writer-caption shrink-0">{shortcut}</span>
      )}
    </>
  );
};
