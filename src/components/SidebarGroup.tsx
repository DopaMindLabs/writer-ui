import { useId, type ReactNode } from '@/libs/react.js';
import { ButtonBase } from '@/elements/ButtonBase.js';
import { Icon } from '@/elements/Icon.js';
import { ChevronDownIcon, ChevronRightIcon } from '@/elements/icons/index.js';

export interface SidebarGroupProps {
  label: string;
  /** How many rows it holds, shown while it is closed. */
  count: number;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Icon buttons that take the place of the count on hover and focus. */
  actions?: ReactNode;
  children: ReactNode;
}

/** A sidebar row that opens to show the rows it holds. Use one level only. */
export const SidebarGroup = ({ label, count, open, onOpenChange, actions, children }: SidebarGroupProps) => {
  const contentId = useId();
  return (
    <div>
      <div className="writer-sidebar-row">
        <ButtonBase
          aria-expanded={open}
          aria-controls={open ? contentId : undefined}
          onClick={() => { onOpenChange(!open); }}
          className="writer-sidebar-row-button pl-5 text-caption font-medium text-ink-3"
        >
          <Icon icon={open ? ChevronDownIcon : ChevronRightIcon} size="xs" className="shrink-0" />
          <span className="min-w-0 flex-1 truncate">{label}</span>
          {' '}
          {!open && <span className="writer-sidebar-row-meta">{count.toLocaleString()}</span>}
        </ButtonBase>
        {actions && <span className="writer-sidebar-row-actions">{actions}</span>}
      </div>
      {open && <div id={contentId}>{children}</div>}
    </div>
  );
};
