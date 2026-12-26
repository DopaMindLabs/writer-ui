import { Link } from './Link.js';
import { Maximize2, Minimize2 } from '@/icons/index.js';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/Tooltip/index.js';

interface FocusLinkProps {
  to: string;
  focused: boolean;
  label: string;
  tooltip?: string;
  title?: string;
  testId?: string;
}

export const FocusLink = ({ to, focused, label, tooltip, title, testId }: FocusLinkProps) => {
  const Icon = focused ? Minimize2 : Maximize2;
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Link
          to={to}
          data-testid={testId}
          title={title}
          aria-label={label}
          className="inline-flex h-7 w-7 items-center justify-center text-ink-3 transition-colors hover:bg-paper-2 hover:text-ink"
        >
          <Icon className="h-3.5 w-3.5" aria-hidden />
        </Link>
      </TooltipTrigger>
      <TooltipContent side="bottom">{tooltip ?? label}</TooltipContent>
    </Tooltip>
  );
};
