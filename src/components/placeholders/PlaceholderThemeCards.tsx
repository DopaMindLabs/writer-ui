import { Eyebrow } from '@/components/Eyebrow.js';
import { palettes, themeSwatches } from '@/palettes.js';

export interface PlaceholderThemeCard {
  theme: keyof typeof themeSwatches;
  name: string;
  note: string;
}

export interface PlaceholderThemeCardsProps {
  /** The first card is the one in use. */
  cards: readonly PlaceholderThemeCard[];
  activeLabel: string;
}

export const PlaceholderThemeCards = ({ cards, activeLabel }: PlaceholderThemeCardsProps) => {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      {cards.map(({ theme, name, note }, index) => {
        const { paper, ink } = themeSwatches[theme];
        return (
          <div
            key={theme}
            className="relative border border-rule p-3.5"
            style={{ background: paper, color: ink }}
          >
            <div className="mb-3 h-9">
              <div className="mb-1.5 h-[2px] w-[40%] bg-current opacity-50" />
              <div className="mb-1 h-[2px] w-[70%] bg-current opacity-25" />
              <div className="h-[2px] w-[60%] bg-current opacity-25" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-serif text-base tracking-tight">
                {name}
              </span>
              <span className="flex-1" />
              <Eyebrow asChild tone="inherit">
                <span className="opacity-60">{note}</span>
              </Eyebrow>
            </div>
            {index === 0 && (
              <span
                className="absolute right-2.5 top-2.5 px-1.5 text-caption"
                style={{ background: ink, color: palettes.light.paper }}
              >
                {activeLabel}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
};
