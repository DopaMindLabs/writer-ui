import type {
  KeyboardEvent,
  PointerEvent as ReactPointerEvent,
} from '@/libs/react.js';

export interface SplitDividerControls {
  percentage: number;
  isStacked: boolean;
  commitPercentage: (next: number) => void;
  onPointerDown: (event: ReactPointerEvent<HTMLDivElement>) => void;
  onPointerMove: (event: ReactPointerEvent<HTMLDivElement>) => void;
  onPointerUp: (event: ReactPointerEvent<HTMLDivElement>) => void;
  onPointerCancel: (event: ReactPointerEvent<HTMLDivElement>) => void;
  onKeyDown: (event: KeyboardEvent<HTMLDivElement>) => void;
}
