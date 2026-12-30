import type { CSSProperties, ReactNode } from '@/libs/react.js';
import { cn } from '@/utils/cn.js';
import { checkerboardFill } from './checkerboardFill.js';

export type SliderTrackKind = 'line' | 'wedge' | 'centre' | 'opacity';

interface SliderTrackProps {
  /** How far along the thumb is, from 0 to 1. */
  position: number;
  kind?: SliderTrackKind;
  /** The colour an opacity track fades to. */
  colour?: string;
}

const Wedge = ({ className }: { className: string }) => (
  <svg viewBox="0 0 100 18" preserveAspectRatio="none" className={cn('writer-slider-wedge', className)}>
    <polygon points="0,8 100,0.5 100,17.5 0,10" vectorEffect="non-scaling-stroke" />
  </svg>
);

const drawings: Record<SliderTrackKind, (colour: string) => ReactNode> = {
  line: () => (
    <>
      <span className="writer-slider-line" />
      <span className="writer-slider-fill" />
    </>
  ),
  wedge: () => (
    <>
      <Wedge className="fill-paper stroke-ink-3" />
      <Wedge className="writer-slider-wedge-fill fill-ink stroke-ink" />
    </>
  ),
  centre: () => (
    <>
      <span className="writer-slider-line" />
      <span className="writer-slider-fill-centre" />
    </>
  ),
  opacity: (colour) => (
    <span
      className="writer-slider-opacity"
      style={{ background: `linear-gradient(to right, transparent, ${colour}), ${checkerboardFill}` }}
    />
  ),
};

export const SliderTrack = ({ position, kind = 'line', colour = 'var(--ink)' }: SliderTrackProps) => {
  const style: CSSProperties & Record<`--writer-${string}`, number> = { '--writer-slider-position': position };
  return (
    <span aria-hidden className="writer-slider-track" style={style}>
      {drawings[kind](colour)}
      <span className="writer-slider-thumb" />
    </span>
  );
};
