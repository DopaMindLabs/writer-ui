import { cn } from '@/lib/cn.js';
import type { NavTabDef } from './NavTabs.types.js';

export const NavTabButton = ({
  tab,
  active,
  onSelect,
  testId,
}: {
  tab: NavTabDef;
  active: boolean;
  onSelect: (id: string) => void;
  testId?: string;
}) => {
  return (
    <button
      type="button"
      data-testid={testId}
      onClick={() => { onSelect(tab.id); }}
      aria-current={active ? 'page' : undefined}
      className={cn(
        'flex w-full items-center whitespace-nowrap border-b-2 px-4 py-2.5 text-left font-sans text-[13px] transition-colors md:border-b-0 md:border-l-2 md:px-6 md:py-1.5',
        active
          ? 'border-ink bg-paper font-medium text-ink'
          : 'border-transparent text-ink-2 hover:bg-paper hover:text-ink',
      )}
    >
      {tab.label}
    </button>
  );
};
