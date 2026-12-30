import { Icon } from '@/elements/Icon.js';
import { PlusIcon } from '@/elements/icons/index.js';
import { Button } from './Button.js';

interface SidebarAddButtonProps {
  label: string;
  ariaLabel: string;
  onClick: () => void;
  testId?: string;
}

export const SidebarAddButton = ({ label, ariaLabel, onClick, testId }: SidebarAddButtonProps) => (
  <div
    data-testid={testId && `${testId}-row`}
    className="writer-reveal mt-1 px-5 py-1"
  >
    <Button
      kind="bare"
      size="none"
      onClick={onClick}
      data-testid={testId && `${testId}-trigger`}
      aria-label={ariaLabel}
      className="writer-reveal-action min-h-(--writer-control-sm) w-full justify-start gap-1 text-caption font-normal text-ink-3 hover:text-ink focus-visible:text-ink"
    >
      <Icon icon={PlusIcon} size="xs" />
      <span>{label}</span>
    </Button>
  </div>
);
