import { CircleQuestionMark } from '@/icons/index.js';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/Tooltip/index.js';
import { Checkbox } from './Checkbox.js';
import { IconButton } from './IconButton.js';
import { SettingRow } from './SettingRow.js';
import { ComingSoonBadge } from './ComingSoonBadge.js';

export interface ComingSoonRowProps {
  readonly label: string;
  readonly hint?: string;
  readonly tooltip: string;
  readonly helpLabel: string;
  readonly badgeLabel: string;
}

export const ComingSoonRow = ({
  label,
  hint,
  tooltip,
  helpLabel,
  badgeLabel,
}: ComingSoonRowProps) => {
  return (
    <SettingRow
      data-testid="coming-soon-row"
      label={label}
      hint={hint}
      disabled
    >
      <div className="flex items-center gap-3">
        <Checkbox
          data-testid="coming-soon-row-checkbox"
          disabled
          aria-disabled="true"
          aria-label={label}
        />
        <Tooltip>
          <TooltipTrigger asChild>
            <IconButton
              data-testid="coming-soon-row-help"
              icon={CircleQuestionMark}
              label={helpLabel}
              className="writer-icon-inline"
            />
          </TooltipTrigger>
          <TooltipContent
            data-testid="coming-soon-row-tooltip"
            side="top"
            className="max-w-xs"
          >
            {tooltip}
          </TooltipContent>
        </Tooltip>
        <ComingSoonBadge label={badgeLabel} />
      </div>
    </SettingRow>
  );
};
