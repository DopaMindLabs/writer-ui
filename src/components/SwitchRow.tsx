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
    className="inline-flex min-h-[var(--control,2rem)] w-full items-center justify-between gap-3 text-left text-ink-2 disabled:opacity-40"
  >
    {label}
    <span
      aria-hidden="true"
      className={`flex h-4 w-7 flex-none items-center rounded-full border px-px ${
        checked ? 'justify-end border-ink bg-ink' : 'border-[var(--edge,var(--ink-3))] bg-paper'}`}
    >
      <span className={`size-3 rounded-full bg-paper ${checked ? '' : 'border border-[var(--edge,var(--ink-3))]'}`} />
    </span>
  </button>
);
