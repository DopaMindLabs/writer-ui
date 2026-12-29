import { PlaceholderToggle } from '@/components/placeholders/PlaceholderToggle.js';
import { ButtonBase } from '@/elements/ButtonBase.js';

export interface SwitchRowProps {
  label: string;
  'aria-label'?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
}

export const SwitchRow = ({
  label,
  'aria-label': ariaLabel,
  checked,
  onChange,
  disabled,
}: SwitchRowProps) => (
  <ButtonBase
    role="switch"
    aria-label={ariaLabel}
    aria-checked={checked}
    disabled={disabled}
    onClick={() => { onChange(!checked); }}
    className="inline-flex min-h-[var(--control,2rem)] w-full items-center justify-between gap-3 text-left text-ink-2 disabled:opacity-50"
  >
    {label}
    <PlaceholderToggle on={checked} />
  </ButtonBase>
);
