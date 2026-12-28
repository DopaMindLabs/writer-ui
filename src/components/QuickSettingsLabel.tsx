import type { ReactNode } from '@/libs/react.js';
import { SectionLabel } from './SectionLabel.js';

interface QuickSettingsLabelProps {
  children: ReactNode;
  testId?: string;
}

export const QuickSettingsLabel = ({ children, testId }: QuickSettingsLabelProps) => (
  <SectionLabel
    data-testid={testId}
    className="px-4 pb-1.5 pt-2.5"
  >
    {children}
  </SectionLabel>
);
