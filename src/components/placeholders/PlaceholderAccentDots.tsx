import { Check } from '../../icons/index.js';

export const PlaceholderAccentDots = () => {
  const colours = ['#111111', '#7a6a55', '#5a6f55', '#6a5a7a', '#7a5a5a'];
  return (
    <div className="flex items-center gap-2">
      {colours.map((c, i) => (
        <span
          key={c}
          className="inline-flex h-[22px] w-[22px] items-center justify-center rounded-full text-paper"
          style={{ background: c }}
          aria-hidden
        >
          {i === 0 && <Check className="h-3 w-3" />}
        </span>
      ))}
    </div>
  );
};
