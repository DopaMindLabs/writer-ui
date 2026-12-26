// Shared swatches used across themes and settings previews.
const white = '#ffffff';
const black = '#000000';
const ink = '#111111';
const charcoal = '#1a1a1a';
const mist = '#e5e5e5';
const chalk = '#f5f5f5';
const saffron = '#f4b41a';
const orange = '#e65c00';
const red = '#e11d2e';
const crimson = '#a60321';
const emerald = '#1b9a52';
const viridis = '#17695a';
const blue = '#1f86d6';
const deepBlue = '#14568f';

// High-contrast steps: viridis taken darker, the ash hue, and the hue between ash and pink.
const deepGreen = '#0f5f50';
const violet = '#5b2e91';
const magenta = '#9b0a8a';

const highlights = {
  'hl-yellow': '#fff3a8',
  'hl-pink': '#ffd6e0',
  'hl-blue': '#cfe3fa',
  'hl-green': '#d6ebcf',
  'hl-ash': '#e0cff0',
};

// The same five hues, strong enough to stand out on white and still hold black words at 7:1.
const strongHighlights = {
  'hl-yellow': saffron,
  'hl-pink': '#ff8fab',
  'hl-blue': '#7db8f5',
  'hl-green': '#8fd07a',
  'hl-ash': '#c29fe6',
};

// The design guide's tint and base steps. Orange stands in for the base warning on a light page.
const tints = {
  'warning-bg': '#ffebd6',
  'danger-bg': '#fbebe7',
  'success-bg': '#e8efe6',
  'info-bg': '#e7ecf4',
};
const bases = {
  'danger-base': red,
  'success-base': emerald,
  'info-base': blue,
};

// Scrims always dim the page, even when the foreground ink is light.
const rgbChannels = (hex: string) =>
  [1, 3, 5].map(start => parseInt(hex.slice(start, start + 2), 16)).join(' ');
export const shadowRgb = { light: rgbChannels(ink), dark: rgbChannels(black) } as const;
const scrims = {
  scrim: `rgb(${shadowRgb.light} / 0.4)`,
  'scrim-drawer': `rgb(${shadowRgb.light} / 0.3)`,
};

const light = {
  paper: white,
  'paper-2': '#fafafa',
  ink,
  'ink-2': '#404040',
  'ink-3': '#737373',
  'ink-4': '#a3a3a3',
  rule: mist,
  'rule-s': '#f0f0f0',
  accent: ink,
  ...highlights,
  'presence-1': orange,
  'presence-2': blue,
  'presence-3': emerald,
  'presence-4': crimson,
  'presence-5': deepBlue,

  // Status words on the page, `-base` for icons, lines and edges, and `-bg` for a coloured box
  // with its own `-bg-ink` words and `-bg-icon` symbol. Orange is too light for small text.
  warning: ink,
  danger: crimson,
  success: viridis,
  info: deepBlue,
  'warning-base': orange,
  ...bases,
  ...tints,
  'warning-bg-ink': ink,
  'danger-bg-ink': crimson,
  'success-bg-ink': viridis,
  'info-bg-ink': deepBlue,
  'warning-bg-icon': orange,
  'danger-bg-icon': red,
  'success-bg-icon': emerald,
  'info-bg-icon': blue,
  ...scrims,
} as const;

export type ColourToken = keyof typeof light;
export type Palette = Readonly<Record<ColourToken, string>>;

// The deep steps are too dim to read on a dark page and miss 7:1 on a tint, so the other themes
// use one plain text colour for status words and keep the hue in the icon, line or box.
const statusOnPage = (text: string, warningBase: string) => ({
  warning: text,
  danger: text,
  success: text,
  info: text,
  'warning-base': warningBase,
  ...bases,
});
const statusInBox = (text: string) => ({
  'warning-bg-ink': text,
  'danger-bg-ink': text,
  'success-bg-ink': text,
  'info-bg-ink': text,
  'warning-bg-icon': text,
  'danger-bg-icon': text,
  'success-bg-icon': text,
  'info-bg-icon': text,
});

/** Built-in colours keyed by data-theme, then CSS property name without the leading "--". */
export const palettes = {
  light,
  dark: {
    paper: ink,
    'paper-2': charcoal,
    ink: chalk,
    'ink-2': '#c8c8c8',
    'ink-3': '#8a8a8a',
    'ink-4': '#5a5a5a',
    rule: '#2c2c2c',
    'rule-s': '#1f1f1f',
    accent: chalk,
    ...highlights,
    'presence-1': orange,
    'presence-2': blue,
    'presence-3': emerald,
    // Crimson and deep blue are too dim on a dark page, so their pale highlights stand in.
    'presence-4': highlights['hl-pink'],
    'presence-5': highlights['hl-blue'],

    ...statusOnPage(chalk, saffron),
    'warning-bg': orange,
    'danger-bg': crimson,
    'success-bg': viridis,
    'info-bg': deepBlue,
    ...statusInBox(chalk),
    'warning-bg-ink': ink,
    'warning-bg-icon': ink,
    ...scrims,
  },
  'hc-light': {
    paper: white,
    'paper-2': white,
    ink: black,
    'ink-2': black,
    'ink-3': charcoal,
    'ink-4': '#3d3d3d',
    rule: black,
    'rule-s': charcoal,
    accent: deepBlue,
    ...strongHighlights,
    // Orange, blue and emerald miss 7:1 on white, so deeper steps stand in.
    'presence-1': violet,
    'presence-2': deepBlue,
    'presence-3': deepGreen,
    'presence-4': crimson,
    'presence-5': magenta,

    ...statusOnPage(black, orange),
    ...tints,
    ...statusInBox(black),
    ...scrims,
  },
  'hc-dark': {
    paper: black,
    'paper-2': black,
    ink: white,
    'ink-2': white,
    'ink-3': mist,
    'ink-4': '#bfbfbf',
    rule: white,
    'rule-s': mist,
    accent: highlights['hl-blue'],
    ...highlights,
    'presence-1': saffron,
    'presence-2': highlights['hl-blue'],
    'presence-3': highlights['hl-green'],
    'presence-4': highlights['hl-pink'],
    'presence-5': highlights['hl-ash'],

    ...statusOnPage(white, orange),
    ...tints,
    ...statusInBox(black),
    ...scrims,
  },
} as const satisfies Record<string, Palette>;

export type ThemeName = keyof typeof palettes;
export const themeNames = Object.keys(palettes) as readonly ThemeName[];

// The transparency pattern stays visible regardless of the surrounding theme.
export const checkerboard = { light: white, dark: '#ececec' } as const;

// Fixed samples in the settings previews, independent of the active UI theme.
export const accentSwatches = [ink, orange, viridis, deepBlue, crimson] as const;
export const themeSwatches = {
  Linen: { paper: '#fafaf6', ink },
  Studio: { paper: '#f3f3f0', ink },
  Midnight: { paper: ink, ink: white },
} as const;
