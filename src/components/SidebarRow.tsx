import { cloneElement, forwardRef, isValidElement, type ReactNode } from '@/libs/react.js';
import { ButtonBase, type ButtonBaseProps } from '@/elements/ButtonBase.js';
import { Icon, type IconSource } from '@/elements/Icon.js';
import { cn } from '@/utils/cn.js';

export interface SidebarRowProps extends ButtonBaseProps {
  label: string;
  icon?: IconSource;
  current?: boolean;
  /** A count or a date at the end of the row. */
  meta?: ReactNode;
  /** Icon buttons that take the place of `meta` on hover and focus. */
  actions?: ReactNode;
  indented?: boolean;
}

/** One place to go in a sidebar. With `asChild`, pass an empty link and the row fills it. */
export const SidebarRow = forwardRef<HTMLButtonElement, SidebarRowProps>(
  ({ label, icon, current = false, meta, actions, indented = false, asChild, className, children, ...props }, ref) => {
    const content = (
      <>
        {icon && <Icon icon={icon} className="shrink-0" />}
        <span className="min-w-0 flex-1 truncate">{label}</span>
        {' '}
        {meta !== undefined && <span className="writer-sidebar-row-meta">{meta}</span>}
      </>
    );
    return (
      <div className={cn('writer-sidebar-row', className)} data-current={current || undefined}>
        <ButtonBase
          ref={ref}
          asChild={asChild}
          aria-current={current ? 'page' : undefined}
          className={cn('writer-sidebar-row-button', indented ? 'pl-8' : 'pl-5')}
          {...props}
        >
          {asChild && isValidElement(children) ? cloneElement(children, undefined, content) : content}
        </ButtonBase>
        {actions && <span className="writer-sidebar-row-actions">{actions}</span>}
      </div>
    );
  },
);
SidebarRow.displayName = 'SidebarRow';
