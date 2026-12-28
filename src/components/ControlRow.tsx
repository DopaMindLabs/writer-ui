import { type ReactNode } from '@/libs/react.js';
import { InfoLabel } from './InfoLabel.js';

export const ControlRow = ({
  label,
  testId,
  children,
}: {
  label: string;
  testId?: string;
  children: ReactNode;
}) => (
  <div
    data-testid={testId}
    className="writer-info-row"
  >
    <InfoLabel>{label}</InfoLabel>
    <div>{children}</div>
  </div>
);
