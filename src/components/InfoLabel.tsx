import { type ReactNode } from '@/libs/react.js';
import { Eyebrow } from '@/elements/Eyebrow.js';

export const InfoLabel = ({ children }: { children: ReactNode }) => (
  <Eyebrow asChild>
    <span>{children}</span>
  </Eyebrow>
);
