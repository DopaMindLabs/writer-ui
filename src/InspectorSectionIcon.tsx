import type { LucideIcon } from './icons.js';
import { cn } from './cn.js';

interface SectionIconProps {
  label: string;
  icon: LucideIcon;
  active: boolean;
  onSelect: () => void;
  testId?: string;
}

export const InspectorSectionIcon = ({ label, icon: Icon, active, onSelect, testId }: SectionIconProps) => (
  <button
    data-testid={testId}
    type="button"
    onClick={onSelect}
    aria-label={label}
    title={label}
    aria-current={active ? 'page' : undefined}
    className={cn(
      'inline-flex h-7 w-7 items-center justify-center transition-colors',
      active ? 'text-ink' : 'text-ink-3 hover:bg-paper hover:text-ink',
    )}
  >
    <Icon className="h-3.5 w-3.5" aria-hidden />
  </button>
);
