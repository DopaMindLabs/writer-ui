import { Icon, type IconSource } from '@/elements/Icon.js';
import { cn } from '@/utils/cn.js';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/elements/Tooltip/index.js';
import { Link, type LinkProps } from '@/elements/Link.js';

type IconLinkProps = LinkProps & {
  icon: IconSource;
  label: string;
  tooltip?: string;
};

export const IconLink = ({ icon, label, tooltip, className, ...props }: IconLinkProps) => (
  <Tooltip>
    <TooltipTrigger asChild>
      <Link
        {...props}
        aria-label={label}
        className={cn('writer-icon-button writer-focus-ring', className)}
      >
        <Icon icon={icon} />
      </Link>
    </TooltipTrigger>
    <TooltipContent side="bottom">{tooltip ?? label}</TooltipContent>
  </Tooltip>
);
