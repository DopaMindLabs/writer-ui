import { Icon, type IconSource } from '@/icons/Icon.js';
import { cn } from '@/lib/cn.js';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/Tooltip/index.js';
import { Link } from './Link.js';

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
      <Tooltip>
        <TooltipTrigger asChild>
          <Link
            to={to}
            aria-label={label}
            aria-current={active ? 'page' : undefined}
            className={cn(
              'writer-icon-button writer-focus-ring',
              desktopOnly && 'hidden md:inline-flex',
            )}
          >
            <Icon icon={icon} />
          </Link>
        </TooltipTrigger>
        <TooltipContent side="bottom">{label}</TooltipContent>
      </Tooltip>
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
