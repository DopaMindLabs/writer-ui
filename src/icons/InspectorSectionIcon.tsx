import { Icon, type IconSource } from './icon.js';
import { cn } from '../lib/cn.js';

interface SectionIconProps {
  label: string;
  icon: IconSource;
  active: boolean;
  onSelect: () => void;
  testId?: string;
}

export const InspectorSectionIcon = ({ label, icon, active, onSelect, testId }: SectionIconProps) => (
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
    <Icon icon={icon} />
  </button>
);
