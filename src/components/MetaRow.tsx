import { type ReactNode } from 'react';
import { Icon } from '@/icons/icon.js';
import { STATUS_ICON, STATUS_ICON_TONE } from '@/icons/statusRole.js';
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
    className="grid grid-cols-[88px_1fr] items-center gap-2.5 border-b border-rule-s py-1.5"
  >
    <InfoLabel>{label}</InfoLabel>
    <span className="inline-flex items-center gap-1.5 font-serif text-[13px] text-ink">
      {warning ? (
        <Icon icon={STATUS_ICON.warning} size="xs" className={STATUS_ICON_TONE.warning} />
      ) : null}
      {value}
    </span>
  </div>
);
