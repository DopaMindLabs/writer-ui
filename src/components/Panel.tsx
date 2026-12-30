import { useId, type ReactNode } from '@/libs/react.js';
import { cn } from '@/utils/cn.js';
import { CloseIcon } from '@/elements/icons/index.js';
import { IconButton } from './IconButton.js';

export interface PanelProps {
  title: string;
  /** Shown in place of the title, which still names the panel. */
  tabs?: ReactNode;
  /** Icon buttons before Close. */
  actions?: ReactNode;
  closeLabel: string;
  onClose: () => void;
  /** Buttons at the end of the panel, Cancel first. */
  footer?: ReactNode;
  children: ReactNode;
  className?: string;
}

/** Title, body and foot of a side panel, a drawer or a sheet. The host sets its place and width. */
export const Panel = ({ title, tabs, actions, closeLabel, onClose, footer, children, className }: PanelProps) => {
  const titleId = useId();
  return (
    <section aria-labelledby={titleId} className={cn('flex min-h-0 flex-col bg-paper', className)}>
      <header className="flex min-h-12 shrink-0 items-center gap-0.5 border-b border-rule ps-5 pe-2">
        <h2 id={titleId} className={tabs ? 'sr-only' : 'min-w-0 flex-1 truncate text-heading text-ink'}>{title}</h2>
        {tabs && <div className="min-w-0 flex-1">{tabs}</div>}
        {actions}
        <IconButton icon={CloseIcon} label={closeLabel} onClick={onClose} />
      </header>
      <div className="min-h-0 flex-1 overflow-y-auto">{children}</div>
      {footer && (
        <footer className="flex shrink-0 flex-wrap justify-end gap-2.5 border-t border-rule px-5 py-3.5">{footer}</footer>
      )}
    </section>
  );
};
