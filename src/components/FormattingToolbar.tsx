import { Fragment, forwardRef, type CSSProperties } from '@/libs/react.js';
import { FormattingButton, type FormattingButtonProps } from './FormattingButton.js';
import { ToolbarSeparator } from './ToolbarSeparator.js';

interface FormattingToolbarProps {
  label: string;
  style?: CSSProperties;
  groups: readonly (readonly FormattingButtonProps[])[];
}

export const FormattingToolbar = forwardRef<HTMLDivElement, FormattingToolbarProps>(
  ({ label, style, groups }, ref) => (
    <div
      ref={ref}
      role="toolbar"
      aria-label={label}
      style={style}
      className="z-50 flex items-center gap-0.5 border border-rule bg-paper p-1 shadow-overlay-popover"
      onMouseDown={(event) => { event.preventDefault(); }}
    >
      {groups.filter((group) => group.length > 0).map((group, index) => (
        <Fragment key={group[0].ariaLabel}>
          {index > 0 && <ToolbarSeparator />}
          {group.map((action) => (
            <FormattingButton key={action.ariaLabel} {...action} />
          ))}
        </Fragment>
      ))}
    </div>
  ),
);
FormattingToolbar.displayName = 'FormattingToolbar';
