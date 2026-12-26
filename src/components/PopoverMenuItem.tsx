import { PopoverClose } from '@/components/Popover/index.js';
import { Link } from './Link.js';
import type { PopoverMenuItemProps } from './PopoverMenuItem.types.js';
import { PopoverMenuItemContent } from './PopoverMenuItemContent.js';

export const PopoverMenuItem = ({
  children,
  href,
  onClick,
  badge,
  kbd,
  danger,
  muted,
  disabled,
  testId,
}: PopoverMenuItemProps) => {
  const inner = (
    <PopoverMenuItemContent
      badge={badge}
      kbd={kbd}
      danger={danger}
      muted={muted}
      disabled={disabled}
      testId={testId}
    >
      {children}
    </PopoverMenuItemContent>
  );
  if (disabled)
    return (
      <span data-testid={testId} className="block w-full">
        {inner}
      </span>
    );
  if (href) {
    return (
      <PopoverClose asChild>
        <Link to={href} data-testid={testId} className="block w-full">
          {inner}
        </Link>
      </PopoverClose>
    );
  }
  return (
    <PopoverClose asChild>
      <button
        type="button"
        onClick={onClick}
        data-testid={testId}
        className="block w-full text-left"
      >
        {inner}
      </button>
    </PopoverClose>
  );
};
