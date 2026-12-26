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
      <table className="w-full text-left font-sans text-sm">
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
          <InlineBanner kind={kind} title="In a box" action="Undo" dismissible>
            The words and the icon change with the box.
          </InlineBanner>
        </div>
      ))}
    </div>
  ),
};
