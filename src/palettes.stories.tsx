import type { Meta, StoryObj } from '@storybook/react-vite';
import { InlineBanner } from '@/components/InlineBanner.js';
import { StatusGlyph } from '@/components/StatusGlyph.js';
import { palettes, themeNames, type ColourToken } from './palettes.js';

const meta = {
  title: 'Foundations/Colours',
  parameters: { layout: 'padded' },
} satisfies Meta;

export default meta;

const tokens = Object.keys(palettes.light) as ColourToken[];

export const Palettes: StoryObj<typeof meta> = {
  render: () => (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <caption className="sr-only">Colour tokens by theme</caption>
        <thead>
          <tr>
            <th scope="col" className="p-2">CSS variable</th>
            {themeNames.map(theme => (
              <th key={theme} scope="col" className="p-2">{theme}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {tokens.map(token => (
            <tr key={token} className="border-t border-rule">
              <th scope="row" className="whitespace-nowrap p-2 font-mono font-normal">--{token}</th>
              {themeNames.map(theme => {
                const colour = palettes[theme][token];
                return (
                  <td key={theme} className="p-2">
                    <div className="flex items-center gap-2 whitespace-nowrap font-mono text-xs">
                      <span
                        aria-hidden
                        className="h-6 w-10 shrink-0 border border-rule"
                        style={{ backgroundColor: colour }}
                      />
                      {colour}
                    </div>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  ),
};

/** The four roles as words on the page and as a box, to compare across the themes. */
export const StatusRoles: StoryObj<typeof meta> = {
  render: () => (
    <div className="grid w-96 gap-3">
      {(['error', 'warning', 'success', 'info'] as const).map((kind) => (
        <div key={kind} className="grid gap-1.5">
          <StatusGlyph kind={kind}>On the page</StatusGlyph>
          <InlineBanner kind={kind} title="In a box" action="Undo" dismissible dismissLabel="Dismiss">
            The words and the icon change with the box.
          </InlineBanner>
        </div>
      ))}
    </div>
  ),
};

const INKS = [
  ['ink', 'text-ink', 'Headlines, main text and fills.'],
  ['ink-2', 'text-ink-2', 'Longer reading text and menu rows.'],
  ['ink-3', 'text-ink-3', 'Captions, dates, counts and shortcuts.'],
  ['ink-4', 'text-ink-4', 'Greyed-out controls and placeholders only.'],
] as const;

/** Which ink to use for what. */
export const Inks: StoryObj<typeof meta> = {
  // The faintest ink is for greyed-out controls, which need no text contrast.
  parameters: { a11y: { test: 'off' } },
  render: () => (
    <dl className="grid w-[520px] max-w-full grid-cols-[72px_1fr] items-baseline gap-y-3">
      {INKS.map(([name, className, use]) => (
        <div key={name} className="contents">
          <dt className="text-caption text-ink-3">{name}</dt>
          <dd className={`text-lead ${className}`}>{use}</dd>
        </div>
      ))}
    </dl>
  ),
};

const HIGHLIGHTS = [
  ['Yellow', 'bg-hl-yellow'],
  ['Pink', 'bg-hl-pink'],
  ['Blue', 'bg-hl-blue'],
  ['Green', 'bg-hl-green'],
  ['Ash', 'bg-hl-ash'],
] as const;

/** Five highlighters. The words on them stay near-black in every theme. */
export const Highlights: StoryObj<typeof meta> = {
  render: () => (
    <div className="grid gap-3">
      {HIGHLIGHTS.map(([name, className]) => (
        <div key={name} className="flex items-baseline gap-4">
          <span className="w-16 text-caption text-ink-3">{name}</span>
          <span className={`px-1 text-lead ${className}`} style={{ color: palettes.light.ink }}>
            The bell-keeper rang early.
          </span>
        </div>
      ))}
    </div>
  ),
};

const PRESENCE = [1, 2, 3, 4, 5] as const;

/** One colour for each person writing together. Never for status or decoration. */
export const Presence: StoryObj<typeof meta> = {
  render: () => (
    <div className="grid gap-3">
      {PRESENCE.map((person) => (
        <div key={person} className="flex items-center gap-4">
          <span className="w-16 text-caption text-ink-3">Person {person}</span>
          <span className="h-5 w-24" style={{ backgroundColor: `var(--presence-${String(person)})` }} />
        </div>
      ))}
    </div>
  ),
};
