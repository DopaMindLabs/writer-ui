import type { IconSource } from '@/elements/Icon.js';
import { cn } from '@/utils/cn.js';
import { IconLink } from './IconLink.js';
import { Link } from '@/elements/Link.js';

interface TabLinkProps {
  icon: IconSource;
  desktopOnly?: boolean;
  to: string;
  active: boolean;
  compact: boolean;
  label: string;
}

export const TabLink = ({ icon, desktopOnly, to, active, compact, label }: TabLinkProps) => {
  if (compact) {
    return (
      <IconLink
        to={to}
        icon={icon}
        label={label}
        aria-current={active ? 'page' : undefined}
        className={desktopOnly ? 'hidden md:inline-flex' : undefined}
      />
    );
  }

  return (
    <Link
      to={to}
      aria-current={active ? 'page' : undefined}
      className={cn('writer-tab pb-0.5', desktopOnly && 'hidden md:inline')}
    >
      {label}
    </Link>
  );
};
