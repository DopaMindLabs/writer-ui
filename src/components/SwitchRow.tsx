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
  <button
    type="button"
    role="switch"
    aria-label={ariaLabel}
    aria-checked={checked}
    disabled={disabled}
    onClick={() => { onChange(!checked); }}
    className="inline-flex min-h-[var(--control,2rem)] w-full items-center justify-between gap-3 text-left text-ink-2 disabled:opacity-50"
  >
    {label}
    <span aria-hidden className="writer-toggle" data-checked={checked || undefined}>
      <span className="writer-toggle-thumb" />
    </span>
  </button>
);
