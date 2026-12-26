import type { ReactNode } from 'react';
import { PopoverClose } from '@/components/Popover/index.js';
import { Icon, type IconSource } from '@/icons/Icon.js';
import { Link } from './Link.js';
import { useCoarsePointer } from '@/hooks/useCoarsePointer.js';

export interface QuickLinkProps {
  to: string;
  label: string;
  /** Shown after the label, such as `forward`. Screen readers skip it. */
  icon?: IconSource;
  /** A keyboard hint (compose a `Kbd`). Hidden on touch, where there's no key. */
  kbd?: ReactNode;
  testId?: string;
}

/**
 * A single navigation-link row in Quick Settings: the underlined link on the
 * left, an optional keyboard hint on the right. Closes the popover on
 * navigation.
 */
export const QuickLink = ({ to, label, icon, kbd, testId }: QuickLinkProps) => {
  const coarsePointer = useCoarsePointer();
  return (
    <div className="flex items-center gap-3 px-4 py-2.5">
      <PopoverClose asChild>
        <Link
          to={to}
          className="inline-flex items-center gap-1 border-b border-ink pb-px text-caption font-medium text-ink"
          data-testid={testId}
        >
          {label}
          {icon ? <Icon icon={icon} /> : null}
        </Link>
      </PopoverClose>
      <span className="flex-1" />
      {kbd && !coarsePointer ? kbd : null}
    </div>
  );
};
