import { Trash2 } from '../icons/index.js';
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
        className="gap-1.5 border-0 px-3 py-1.5 font-sans text-[12px]"
      >
        <Trash2 className="h-3 w-3" />
        {label}
      </Button>
    </footer>
  );
};
