import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from '@/libs/react.js';
import { useMediaQuery } from '@/hooks/useMediaQuery.js';
import { MAX_PERCENT, MIN_PERCENT, EVEN_SPLIT } from './splitPaneConfig.js';
import type { SplitDividerControls } from './Split.types.js';

const SNAP_TOLERANCE = 5;
const STACKED_QUERY = '(max-width: 767px) and (orientation: portrait)';

const clampPercentage = (value: number) => Math.min(MAX_PERCENT, Math.max(MIN_PERCENT, value));

interface Drag {
  pointerId: number;
  startPercentage: number;
  cursor: string;
  userSelect: string;
}

const restoreDocument = ({ cursor, userSelect }: Drag) => {
  document.body.style.cursor = cursor;
  document.body.style.userSelect = userSelect;
};

const getPercentage = (event: PointerEvent<HTMLDivElement>, isStacked: boolean) => {
  // Measure only the two panes. The optional inspector takes its own space.
  const divider = event.currentTarget;
  const first = divider.previousElementSibling?.getBoundingClientRect();
  const second = divider.nextElementSibling?.getBoundingClientRect();
  if (!first || !second) return;
  const extent = isStacked ? first.height + second.height : first.width + second.width;
  if (!extent) return;
  const horizontal = divider.matches(':dir(rtl)') ? first.right - event.clientX : event.clientX - first.left;
  const offset = isStacked ? event.clientY - first.top : horizontal;
  return clampPercentage((offset / extent) * 100);
};

const keyboardPercentage = (event: KeyboardEvent, percentage: number) => {
  const step = event.shiftKey ? 10 : 2;
  const horizontalStep = event.currentTarget.matches(':dir(rtl)') ? -step : step;
  switch (event.key) {
    case 'ArrowLeft':
      return percentage - horizontalStep;
    case 'ArrowRight':
      return percentage + horizontalStep;
    case 'ArrowUp':
      return percentage - step;
    case 'ArrowDown':
      return percentage + step;
    case 'Home':
      return MIN_PERCENT;
    case 'End':
      return MAX_PERCENT;
    case 'Enter':
    case ' ':
      return EVEN_SPLIT;
  }
};

export const useDividerControls = (
  value: number,
  onChange: (value: number) => void,
): SplitDividerControls => {
  const isStacked = useMediaQuery(STACKED_QUERY);
  const [percentage, setPercentage] = useState(clampPercentage(value));
  const drag = useRef<Drag | null>(null);

  useEffect(() => {
    if (!drag.current) setPercentage(isStacked ? EVEN_SPLIT : clampPercentage(value));
  }, [value, isStacked]);

  useEffect(() => () => {
    if (drag.current) restoreDocument(drag.current);
  }, []);

  const commitPercentage = (next: number) => {
    const clamped = clampPercentage(next);
    setPercentage(clamped);
    // Portrait resizing should leave the saved landscape position intact.
    if (!isStacked) onChange(clamped);
  };

  const finishDrag = (event: PointerEvent<HTMLDivElement>, cancelled: boolean) => {
    const current = drag.current;
    if (current?.pointerId !== event.pointerId) return;
    drag.current = null;
    restoreDocument(current);
    if (cancelled) setPercentage(current.startPercentage);
    else commitPercentage(Math.abs(percentage - EVEN_SPLIT) <= SNAP_TOLERANCE ? EVEN_SPLIT : percentage);
  };

  return {
    percentage, isStacked, commitPercentage,
    onPointerDown(event) {
      if (event.button !== 0 || drag.current) return;
      event.preventDefault();
      event.currentTarget.setPointerCapture(event.pointerId);
      const { cursor, userSelect } = document.body.style;
      drag.current = { pointerId: event.pointerId, startPercentage: percentage, cursor, userSelect };
      document.body.style.cursor = isStacked ? 'row-resize' : 'col-resize';
      document.body.style.userSelect = 'none';
    },
    onPointerMove(event) {
      if (drag.current?.pointerId !== event.pointerId) return;
      const next = getPercentage(event, isStacked);
      if (next !== undefined) setPercentage(next);
    },
    onPointerUp: (event) => { finishDrag(event, false); },
    onPointerCancel: (event) => { finishDrag(event, true); },
    onKeyDown(event) {
      const next = keyboardPercentage(event, percentage);
      if (next === undefined) return;
      event.preventDefault();
      commitPercentage(next);
    },
  };
};
