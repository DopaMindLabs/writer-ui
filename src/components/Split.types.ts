import type { KeyboardEvent, PointerEvent as ReactPointerEvent } from 'react';

export interface SplitDividerControls {
  pct: number;
  stacked: boolean;
  containerRef: React.RefObject<HTMLElement | null>;
  commitPct: (next: number) => void;
  onPointerDown: (e: ReactPointerEvent<HTMLDivElement>) => void;
  onPointerMove: (e: ReactPointerEvent<HTMLDivElement>) => void;
  onPointerUp: (e: ReactPointerEvent<HTMLDivElement>) => void;
  onPointerCancel: (e: ReactPointerEvent<HTMLDivElement>) => void;
  onKeyDown: (e: KeyboardEvent<HTMLDivElement>) => void;
}
