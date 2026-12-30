import { useEffect, useRef } from '@/libs/react.js';
import { cn } from '@/utils/cn.js';
import { Icon } from '@/elements/Icon.js';
import { CheckIcon } from '@/elements/icons/index.js';
import { menuItemClass } from '@/elements/menuStyles.js';

export interface SearchableMenuOptionProps {
  /** The item's stable id, passed back on selection. */
  id: string;
  label: string;
  /** DOM id so the input's `aria-activedescendant` can point at this row. */
  optionId: string;
  /** The current value — shows a persistent tick. */
  selected: boolean;
  /** Keyboard-highlighted (driven by the input, not focus). */
  active: boolean;
  onSelect: (id: string) => void;
}

/**
 * One row of a {@link SearchableMenuList}. A listbox `option`, not a focusable
 * button: keyboard focus stays in the search input and moves here via
 * `aria-activedescendant`, so the list reads as one combobox to assistive tech.
 */
export const SearchableMenuOption = ({
  id,
  label,
  optionId,
  selected,
  active,
  onSelect,
}: SearchableMenuOptionProps) => {
  const ref = useRef<HTMLLIElement>(null);
  useEffect(() => {
    if (active) ref.current?.scrollIntoView({ block: 'nearest' });
  }, [active]);
  return (
    <li
      ref={ref}
      id={optionId}
      role="option"
      aria-selected={selected}
      data-highlighted={active ? '' : undefined}
      data-testid={`searchable-menu-option-${id}`}
      // Keep focus on the combobox. Commit only after a primary click completes.
      onMouseDown={(event) => {
        if (event.button === 0) event.preventDefault();
      }}
      onClick={() => { onSelect(id); }}
      className={menuItemClass}
    >
      <span className="flex-1 truncate">{label}</span>
      <Icon
        icon={CheckIcon}
        className={cn(
          'shrink-0 writer-menu-check',
          selected ? 'opacity-100' : 'opacity-0',
        )}
      />
    </li>
  );
};
