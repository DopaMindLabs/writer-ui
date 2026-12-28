import { Icon } from '@/elements/Icon.js';
import { DeleteIcon } from '@/elements/icons/index.js';
import { Button } from './Button.js';

export const DrawerDeleteFooter = ({ label, onDelete, testId }: {
  label: string;
  onDelete: () => void;
  testId?: string;
}) => {
  return (
    <footer className="flex items-center justify-end border-t border-rule p-3">
      <Button
        data-testid={testId}
        kind="dangerous"
        size="sm"
        onClick={onDelete}
        className="gap-1.5 py-1.5"
      >
        <Icon icon={DeleteIcon} size="xs" />
        {label}
      </Button>
    </footer>
  );
};
