import type { LucideIcon } from './icons.js';
import { cn } from './cn.js';
import { Tooltip, TooltipContent, TooltipTrigger } from './tooltip.js';
import { Link } from './Link.js';

interface TabLinkProps {
  icon: LucideIcon;
  desktopOnly?: boolean;
  to: string;
  active: boolean;
  compact: boolean;
  label: string;
}

export const TabLink = ({ icon: Icon, desktopOnly, to, active, compact, label }: TabLinkProps) => {
  if (compact) {
    return (
      <Tooltip>
        <TooltipTrigger asChild>
          <Link
            to={to}
            aria-label={label}
            aria-current={active ? 'page' : undefined}
            className={cn(
              'inline-flex h-7 w-7 items-center justify-center transition-colors',
              active
                ? 'text-ink'
                : 'text-ink-3 hover:bg-paper-2 hover:text-ink',
              desktopOnly && 'hidden md:inline-flex',
            )}
          >
            <Icon className="h-3.5 w-3.5" />
          </Link>
        </TooltipTrigger>
        <TooltipContent side="bottom">{label}</TooltipContent>
      </Tooltip>
    );
  }

  return (
    <Link
      to={to}
      className={cn(
        'pb-0.5 transition-colors',
        active
          ? 'border-b border-ink font-medium text-ink'
          : 'text-ink-3 hover:text-ink',
        desktopOnly && 'hidden md:inline',
      )}
    >
      {label}
    </Link>
  );
};
