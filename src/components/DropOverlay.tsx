import { Eyebrow } from '@/elements/Eyebrow.js';

export const DropOverlay = ({ label, testId }: { label: string; testId?: string }) => (
  <div
    data-testid={testId}
    className="pointer-events-none absolute inset-2 z-20 flex items-center justify-center border border-dashed border-ink-3 bg-paper/90"
  >
    <Eyebrow className="text-ink">{label}</Eyebrow>
  </div>
);
