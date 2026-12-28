import { Maximize2Icon, Minimize2Icon } from '@/elements/icons/index.js';
import { IconLink } from './IconLink.js';

interface FocusLinkProps {
  to: string;
  focused: boolean;
  label: string;
  tooltip?: string;
  title?: string;
  testId?: string;
}

export const FocusLink = ({ to, focused, label, tooltip, title, testId }: FocusLinkProps) => (
  <IconLink
    to={to}
    icon={focused ? Minimize2Icon : Maximize2Icon}
    label={label}
    tooltip={tooltip}
    title={title}
    data-testid={testId}
  />
);
