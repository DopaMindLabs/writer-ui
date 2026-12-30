import { cn } from '@/utils/cn.js';
import type { NavTabDef } from './NavTabs.types.js';
import { ButtonBase } from '@/elements/ButtonBase.js';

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
    <ButtonBase
      data-testid={testId}
      onClick={() => { onSelect(tab.id); }}
      aria-current={active ? 'page' : undefined}
      className={cn(
        'writer-tab flex w-full items-center whitespace-nowrap border-b-2 px-4 py-2.5 text-start text-control md:border-b-0 md:border-s-2 md:px-6 md:py-1.5',
        active ? 'bg-paper' : 'text-ink-2 hover:bg-paper hover:text-ink',
      )}
    >
      {tab.label}
    </ButtonBase>
  );
};
