import { MobileTab } from './MobileTab.js';
import type { LucideIcon } from './icons.js';

export interface MobileTabItem {
  key: string;
  label: string;
  icon: LucideIcon;
  active: boolean;
  href?: string;
  onClick?: () => void;
}

interface MobileTabBarProps {
  label: string;
  items: readonly MobileTabItem[];
  testId?: string;
}

export const MobileTabBar = ({ label, items, testId }: MobileTabBarProps) => (
  <nav
    data-testid={testId}
    aria-label={label}
    className="flex h-14 shrink-0 items-stretch border-t border-rule bg-paper pb-[env(safe-area-inset-bottom)] md:hidden"
  >
    {items.map((item) => (
      <MobileTab key={item.key} item={item} testId={testId && `${testId}-${item.key}`} />
    ))}
  </nav>
);
