import { type ReactNode } from 'react';
import { Eyebrow } from './Eyebrow.js';

export const InfoLabel = ({ children }: { children: ReactNode }) => (
  <Eyebrow asChild>
    <span>{children}</span>
  </Eyebrow>
);
