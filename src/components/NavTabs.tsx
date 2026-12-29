import { SectionLabel } from './SectionLabel.js';
import type { NavTabDef } from '@/components/NavTabs/NavTabs.types.js';
import { NavTabButton } from '@/components/NavTabs/NavTabButton.js';

export type { NavTabDef } from '@/components/NavTabs/NavTabs.types.js';

export interface NavTabGroup {
  label: string;
  tabs: NavTabDef[];
}

interface NavTabsProps {
  groups: NavTabGroup[];
  active: string;
  onSelect: (id: string) => void;
  /** Accessible name for the navigation. */
  label: string;
}

export const NavTabs = ({ groups, active, onSelect, label }: NavTabsProps) => {
  return (
    <nav
      data-testid="settings-tabs"
      aria-label={label}
      className="contents"
    >
      <ul
        data-testid="settings-tabs-mobile"
        className="flex overflow-x-auto border-b border-rule-s bg-paper-2 md:hidden"
      >
        {groups.flatMap((group) =>
          group.tabs.map((tab) => (
            <li key={tab.id} className="shrink-0">
              <NavTabButton
                tab={tab}
                active={tab.id === active}
                onSelect={onSelect}
                testId={`settings-tab-mobile-${tab.id}`}
              />
            </li>
          )),
        )}
      </ul>
      <div
        data-testid="settings-tabs-desktop"
        className="hidden flex-1 overflow-auto pb-3 pt-1.5 md:-ml-px md:block"
      >
        {groups.map((group, groupIndex) => (
          <div key={groupIndex} className="mb-1.5 last:mb-0">
            <SectionLabel
              tone="ink3"
              data-testid={`settings-tabs-group-${String(groupIndex)}`}
              className="px-6 pb-1 pt-2.5"
            >
              {group.label}
            </SectionLabel>
            <ul>
              {group.tabs.map((tab) => (
                <li key={tab.id}>
                  <NavTabButton
                    tab={tab}
                    active={tab.id === active}
                    onSelect={onSelect}
                    testId={`settings-tab-${tab.id}`}
                  />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </nav>
  );
};
