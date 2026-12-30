import { Icon } from '@/elements/Icon.js';
import { Link } from '@/elements/Link.js';
import { cn } from '@/utils/cn.js';
import type { MobileTabItem } from './MobileTabBar.js';
import { Eyebrow } from '@/elements/Eyebrow.js';
import { ButtonBase } from '@/elements/ButtonBase.js';

export const MobileTab = ({ item, testId }: { item: MobileTabItem; testId?: string }) => {
  const { active, icon } = item;
  const className = cn(
    'flex flex-1 flex-col items-center justify-center gap-0.5 px-1 writer-transition active:text-ink',
    active ? 'text-ink' : 'text-ink-3 hover:text-ink',
  );
  const inner = (
    <>
      <Icon icon={icon} size="md" />
      <Eyebrow asChild tone="inherit">
        <span>{item.label}</span>
      </Eyebrow>
    </>
  );
  if (item.href) {
    return (
      <Link
        data-testid={testId}
        to={item.href}
        aria-current={active ? 'page' : undefined}
        className={className}
      >
        {inner}
      </Link>
    );
  }
  return (
    <ButtonBase
      data-testid={testId}
      onClick={item.onClick}
      aria-pressed={active}
      className={className}
    >
      {inner}
    </ButtonBase>
  );
};
