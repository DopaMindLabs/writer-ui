import type { ReactNode } from '@/libs/react.js';
import { SectionLabel } from './SectionLabel.js';

export const SheetMenuGroup = ({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) => (
  <div className="mb-3 last:mb-0">
    <SectionLabel>
      {label}
    </SectionLabel>
    <ul className="mt-1 flex flex-col">{children}</ul>
  </div>
);
