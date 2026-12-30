import { Icon } from '@/elements/Icon.js';
import { Link } from '@/elements/Link.js';
import type { MobileTabItem } from './MobileTabBar.js';
import { Eyebrow } from '@/elements/Eyebrow.js';
import { ButtonBase } from '@/elements/ButtonBase.js';

export const MobileTab = ({ item, testId }: { item: MobileTabItem; testId?: string }) => {
  const { active, icon } = item;
  const className =
    'writer-tab -mt-px flex flex-1 flex-col items-center justify-center gap-0.5 border-t border-b-0 px-1';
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
