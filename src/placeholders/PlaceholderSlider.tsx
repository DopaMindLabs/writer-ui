export const PlaceholderSlider = ({
  pct = 50,
  a = 'S',
  b = 'L',
  v,
}: {
  pct?: number;
  a?: string;
  b?: string;
  v?: string;
}) => {
  return (
    <div className="flex items-center gap-3">
      <span className="font-serif text-[12px] text-ink-3">{a}</span>
      <div className="relative h-[2px] w-[200px] bg-rule">
        <div
          className="absolute left-0 top-0 h-full bg-ink"
          style={{ width: `${String(pct)}%` }}
        />
        <div
          className="absolute -top-[5px] h-3 w-3 -translate-x-1/2 rounded-full bg-ink"
          style={{ left: `${String(pct)}%` }}
        />
      </div>
      <span className="font-serif text-[16px] text-ink">{b}</span>
      {v && (
        <span className="ml-1 font-sans text-[12px] text-ink-3">{v}</span>
      )}
    </div>
  );
};
