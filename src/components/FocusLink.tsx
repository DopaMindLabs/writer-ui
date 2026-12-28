import { IconLink } from './IconLink.js';
import { Maximize2, Minimize2 } from '@/icons/index.js';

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
    icon={focused ? Minimize2 : Maximize2}
    label={label}
    tooltip={tooltip}
    title={title}
    data-testid={testId}
  />
);
