import type { IconSource } from '@/elements/Icon.js';
import { IconButton } from './IconButton.js';

interface InspectorSectionButtonProps {
  label: string;
  icon: IconSource;
  active: boolean;
  onSelect: () => void;
  testId?: string;
}

export const InspectorSectionButton = ({
  label, icon, active, onSelect, testId,
}: InspectorSectionButtonProps) => (
  <IconButton
    data-testid={testId}
    icon={icon}
    onClick={onSelect}
    label={label}
    title={label}
    aria-current={active ? 'page' : undefined}
    className={active ? undefined : 'hover:bg-paper'}
  />
);
