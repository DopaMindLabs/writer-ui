import { Fragment, forwardRef, type CSSProperties } from '@/libs/react.js';
import { Toolbar, ToolbarItem } from '@/elements/Toolbar.js';
import { FormattingButton, type FormattingButtonProps } from './FormattingButton.js';
import { ToolbarSeparator } from './ToolbarSeparator.js';

interface FormattingToolbarProps {
  label: string;
  dir?: 'ltr' | 'rtl';
  style?: CSSProperties;
  groups: readonly (readonly FormattingButtonProps[])[];
}

export const FormattingToolbar = forwardRef<HTMLDivElement, FormattingToolbarProps>(
  ({ label, dir, style, groups }, ref) => (
    <Toolbar
      ref={ref}
      dir={dir}
      aria-label={label}
      style={style}
      onMouseDown={(event) => { event.preventDefault(); }}
      className="z-50 flex max-w-full flex-wrap items-center gap-0.5 border border-rule bg-paper p-1 shadow-overlay-popover"
    >
      {groups.filter((group) => group.length > 0).map((group, index) => (
        <Fragment key={group[0].ariaLabel}>
          {index > 0 && <ToolbarSeparator />}
          {group.map((action) => (
            <ToolbarItem key={action.ariaLabel} asChild>
              <FormattingButton {...action} />
            </ToolbarItem>
          ))}
        </Fragment>
      ))}
    </Toolbar>
  ),
);
FormattingToolbar.displayName = 'FormattingToolbar';
