import { type ReactNode } from '@/libs/react.js';
import { Icon } from '@/elements/Icon.js';
import { STATUS_ICON, STATUS_ICON_TONE } from '@/elements/statusRole.js';
import { InfoLabel } from './InfoLabel.js';

export const MetaRow = ({
  label,
  value,
  warning = false,
  testId,
}: {
  label: string;
  value: ReactNode;
  warning?: boolean;
  testId?: string;
}) => (
  <div
    data-testid={testId}
    className="writer-info-row"
  >
    <InfoLabel>{label}</InfoLabel>
    <span className="inline-flex items-center gap-1.5 text-body-sm text-ink">
      {warning ? (
        <Icon icon={STATUS_ICON.warning} size="xs" className={STATUS_ICON_TONE.warning} />
      ) : null}
      {value}
    </span>
  </div>
);
