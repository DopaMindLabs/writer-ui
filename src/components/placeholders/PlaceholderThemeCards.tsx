import { Eyebrow } from '@/components/Eyebrow.js';

export const PlaceholderThemeCards = () => {
  const cards: [string, string, string, boolean][] = [
    ['Linen', '#fafaf6', 'default', true],
    ['Studio', '#f3f3f0', 'neutral', false],
    ['Midnight', '#111111', 'dark', false],
  ];
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      {cards.map(([name, bg, sub, on]) => {
        const isDark = bg === '#111111';
        return (
          <div
            key={name}
            className="relative border border-rule p-3.5"
            style={{ background: bg, color: isDark ? '#fff' : '#111' }}
          >
            <div className="mb-3 h-9">
              <div className="mb-1.5 h-[2px] w-[40%] bg-current opacity-50" />
              <div className="mb-1 h-[2px] w-[70%] bg-current opacity-25" />
              <div className="h-[2px] w-[60%] bg-current opacity-25" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-serif text-[15px] tracking-tight">
                {name}
              </span>
              <span className="flex-1" />
              <Eyebrow asChild tone="inherit">
                <span className="opacity-60">{sub}</span>
              </Eyebrow>
            </div>
            {on && (
              <span
                className="absolute right-2.5 top-2.5 px-1.5 font-sans text-[12px]"
                style={{
                  background: isDark ? '#fff' : '#111',
                  color: isDark ? '#111' : '#fff',
                }}
              >
                On
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
};
