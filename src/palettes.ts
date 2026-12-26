// Shared swatches used across themes and settings previews.
const white = '#ffffff';
const black = '#000000';
const ink = '#111111';
const charcoal = '#1a1a1a';
const mist = '#e5e5e5';
const chalk = '#f5f5f5';
const coral = '#ff8a7a';
const cobalt = '#0033cc';

const highlights = {
  'hl-yellow': '#fff3a8',
  'hl-pink': '#ffd6e0',
  'hl-blue': '#cfe3fa',
  'hl-green': '#d6ebcf',
  'hl-ash': '#e0cff0',
};

const contrastHighlights = {
  'hl-yellow': '#f0e442',
  'hl-pink': '#cc79a7',
  'hl-blue': '#56b4e9',
  'hl-green': '#009e73',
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
  'presence-1': '#a85c44',
  'presence-2': '#566a8c',
  'presence-3': '#5f7347',
  'presence-4': '#855074',
  'presence-5': '#8a6a34',

  // Status text, icon/border base and background tint. Orange is too light for small text.
  warning: ink,
  'warning-base': '#e65c00',
  'warning-bg': '#ffebd6',
  danger: '#a11808',
  'danger-base': '#e8341a',
  'danger-bg': '#fbebe7',
  success: '#17695a',
  'success-base': '#1b9a52',
  'success-bg': '#e8efe6',
  info: '#14568f',
  'info-base': '#1f86d6',
  'info-bg': '#e7ecf4',
  ...scrims,
} as const;

export type ColourToken = keyof typeof light;
export type Palette = Readonly<Record<ColourToken, string>>;

// On dark and high-contrast surfaces the text and icon use the same colour.
const status = (text: Pick<Palette, 'warning' | 'danger' | 'success' | 'info'>) => ({
  ...text,
  'warning-base': text.warning,
  'danger-base': text.danger,
  'success-base': text.success,
  'info-base': text.info,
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
    'presence-1': '#d59680',
    'presence-2': '#93a6c6',
    'presence-3': '#9fb283',
    'presence-4': '#c294b0',
    'presence-5': '#c6a874',

    ...status({ warning: coral, danger: '#e8987a', success: '#9cc47e', info: '#8ab6e6' }),
    'warning-bg': '#3a1e1a',
    'danger-bg': '#3d2218',
    'success-bg': '#1c2a16',
    'info-bg': '#16222f',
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
    accent: cobalt,
    ...contrastHighlights,
    'hl-ash': '#b39ddb',
    'presence-1': '#8f3f28',
    'presence-2': '#33507f',
    'presence-3': '#3a5a24',
    'presence-4': '#743c60',
    'presence-5': '#6e5320',

    ...status({ warning: '#a00000', danger: '#8a2400', success: '#0a5a00', info: cobalt }),
    'warning-bg': '#ffe5e5',
    'danger-bg': '#ffe7dc',
    'success-bg': '#e5ffe5',
    'info-bg': '#e5ecff',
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
    accent: '#66aaff',
    ...contrastHighlights,
    'hl-ash': '#9575cd',
    'presence-1': '#ff9c7a',
    'presence-2': '#7ab0ff',
    'presence-3': '#86d46a',
    'presence-4': '#e59ccb',
    'presence-5': '#e0b95a',

    ...status({ warning: coral, danger: '#ffb38a', success: '#7aff7a', info: '#99ccff' }),
    'warning-bg': '#330000',
    'danger-bg': '#3d1808',
    'success-bg': '#003300',
    'info-bg': '#001a33',
    ...scrims,
  },
} as const satisfies Record<string, Palette>;

export type ThemeName = keyof typeof palettes;
export const themeNames = Object.keys(palettes) as readonly ThemeName[];

// The transparency pattern stays visible regardless of the surrounding theme.
export const checkerboard = { light: white, dark: '#ececec' } as const;

// Fixed samples in the settings previews, independent of the active UI theme.
export const accentSwatches = [ink, '#7a6a55', '#5a6f55', '#6a5a7a', '#7a5a5a'] as const;
export const themeSwatches = {
  Linen: { paper: '#fafaf6', ink },
  Studio: { paper: '#f3f3f0', ink },
  Midnight: { paper: ink, ink: white },
} as const;
