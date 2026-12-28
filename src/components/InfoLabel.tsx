import { type ReactNode } from 'react';
import { Eyebrow } from '@/elements/Eyebrow.js';

export const InfoLabel = ({ children }: { children: ReactNode }) => (
  <Eyebrow asChild>
    <span>{children}</span>
  </Eyebrow>
);
