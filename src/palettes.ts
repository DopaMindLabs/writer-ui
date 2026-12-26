import data from './palettes.generated.js';

export type ColourToken = keyof typeof data.palettes.light;
export type Palette = Readonly<Record<ColourToken, string>>;
export type ThemeName = keyof typeof data.palettes;

/** Built-in colours keyed by data-theme, then CSS property name without the leading "--". */
export const palettes = data.palettes satisfies Record<ThemeName, Palette>;
export const themeNames = Object.keys(palettes) as readonly ThemeName[];
export const { shadowRgb, checkerboard, accentSwatches, themeSwatches } = data;
