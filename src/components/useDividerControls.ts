import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type RefObject,
} from '@/libs/react.js';
import { useMediaQuery } from '@/hooks/useMediaQuery.js';
import { MAX_PCT, MIN_PCT, SNAP_PCT } from './splitPaneConfig.js';
import type { SplitDividerControls } from './Split.types.js';

const SNAP_TOLERANCE = 5;

/** Below the md breakpoint in portrait, the panes stack top/bottom. */
const STACKED_QUERY = '(max-width: 767px) and (orientation: portrait)';

const clampPct = (n: number): number =>
  Math.min(MAX_PCT, Math.max(MIN_PCT, n));

const releaseCapture = (
  e: ReactPointerEvent<HTMLDivElement>,
): void => {
  const target = e.currentTarget;
  if (target.hasPointerCapture(e.pointerId)) {
    target.releasePointerCapture(e.pointerId);
  }
};

interface DragState {
  pct: number;
  stacked: boolean;
  setPct: (n: number) => void;
  containerRef: RefObject<HTMLElement | null>;
  draggingRef: RefObject<boolean>;
  prevCursorRef: RefObject<string>;
  prevUserSelectRef: RefObject<string>;
  commitPct: (next: number) => void;
}

interface PointerHandlers {
  onPointerDown: (e: ReactPointerEvent<HTMLDivElement>) => void;
  onPointerMove: (e: ReactPointerEvent<HTMLDivElement>) => void;
  onPointerUp: (e: ReactPointerEvent<HTMLDivElement>) => void;
  onPointerCancel: (e: ReactPointerEvent<HTMLDivElement>) => void;
}

const usePointerHandlers = (state: DragState): PointerHandlers => {
  const { pct, stacked, setPct, containerRef, draggingRef } = state;
  const { prevCursorRef, prevUserSelectRef, commitPct } = state;

  const releasePointer = useCallback(() => {
    draggingRef.current = false;
    document.body.style.cursor = prevCursorRef.current;
    document.body.style.userSelect = prevUserSelectRef.current;
  }, [draggingRef, prevCursorRef, prevUserSelectRef]);

  useEffect(() => () => {
    if (draggingRef.current) releasePointer();
  }, [draggingRef, releasePointer]);

  const onPointerDown = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      e.preventDefault();
      const target = e.currentTarget;
      target.setPointerCapture(e.pointerId);
      draggingRef.current = true;
      prevCursorRef.current = document.body.style.cursor;
      prevUserSelectRef.current = document.body.style.userSelect;
      document.body.style.cursor = stacked ? 'row-resize' : 'col-resize';
      document.body.style.userSelect = 'none';
    },
    [draggingRef, prevCursorRef, prevUserSelectRef, stacked],
  );

  const onPointerMove = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      if (!draggingRef.current) return;
      const container = containerRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const extent = stacked ? rect.height : rect.width;
      if (extent === 0) return;
      const offset = stacked ? e.clientY - rect.top : e.clientX - rect.left;
      setPct(clampPct((offset / extent) * 100));
    },
    [draggingRef, containerRef, setPct, stacked],
  );

  const onPointerUp = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      if (!draggingRef.current) return;
      releaseCapture(e);
      const settled =
        Math.abs(pct - SNAP_PCT) <= SNAP_TOLERANCE ? SNAP_PCT : pct;
      commitPct(settled);
      releasePointer();
    },
    [pct, commitPct, releasePointer, draggingRef],
  );

  const onPointerCancel = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      if (!draggingRef.current) return;
      releaseCapture(e);
      commitPct(pct);
      releasePointer();
    },
    [pct, commitPct, releasePointer, draggingRef],
  );

  return { onPointerDown, onPointerMove, onPointerUp, onPointerCancel };
};

const useKeyboardHandler = (
  pct: number,
  commitPct: (next: number) => void,
): ((e: KeyboardEvent<HTMLDivElement>) => void) =>
  useCallback(
    (e: KeyboardEvent<HTMLDivElement>) => {
      const step = e.shiftKey ? 10 : 2;
      switch (e.key) {
        case 'ArrowLeft':
        case 'ArrowUp':
          e.preventDefault();
          commitPct(pct - step);
          return;
        case 'ArrowRight':
        case 'ArrowDown':
          e.preventDefault();
          commitPct(pct + step);
          return;
        case 'Home':
          e.preventDefault();
          commitPct(MIN_PCT);
          return;
        case 'End':
          e.preventDefault();
          commitPct(MAX_PCT);
          return;
        case 'Enter':
        case ' ':
          e.preventDefault();
          commitPct(SNAP_PCT);
          return;
      }
    },
    [pct, commitPct],
  );

export const useDividerControls = (
  value: number,
  onChange: (value: number) => void,
): SplitDividerControls => {
  const stacked = useMediaQuery(STACKED_QUERY);
  const [pct, setPct] = useState<number>(value);
  const containerRef = useRef<HTMLElement | null>(null);
  const draggingRef = useRef(false);
  const prevCursorRef = useRef<string>('');
  const prevUserSelectRef = useRef<string>('');

  // Sync local state when external store changes (e.g., other tabs). The
  // stacked (portrait phone) layout always starts at an even split rather
  // than inheriting a divider position dragged on a wide screen.
  useEffect(() => {
    if (draggingRef.current) return;
    setPct(stacked ? SNAP_PCT : value);
  }, [value, stacked]);

  const commitPct = useCallback(
    (next: number) => {
      const clamped = clampPct(next);
      setPct(clamped);
      // Stacked drags stay session-local so they don't clobber the persisted
      // side-by-side position.
      if (!stacked) onChange(clamped);
    },
    [onChange, stacked],
  );

  const pointer = usePointerHandlers({
    pct,
    stacked,
    setPct,
    containerRef,
    draggingRef,
    prevCursorRef,
    prevUserSelectRef,
    commitPct,
  });
  const onKeyDown = useKeyboardHandler(pct, commitPct);

  return { pct, stacked, containerRef, commitPct, onKeyDown, ...pointer };
};
