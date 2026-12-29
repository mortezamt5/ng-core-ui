export type UiColorTheme = 'blue' | 'emerald' | 'violet' | 'orange' | 'slate';
export type UiAppearance = 'flat' | 'material' | 'raised' | 'glass' | 'minimal';
export type UiMode = 'light' | 'dark';
export type UiDensity = 'compact' | 'comfortable' | 'spacious';
export type UiDirection = 'ltr' | 'rtl';
export type UiSemanticColor =
  'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'neutral';

type UiPalettePair = UiSemanticColor | 'surface' | 'background' | 'muted';

export type UiPalette = Readonly<
  Partial<
    Record<
      | `--ui-${UiPalettePair}`
      | `--ui-${UiPalettePair}-foreground`
      | '--ui-foreground'
      | '--ui-border'
      | '--ui-focus-ring'
      | '--ui-disabled'
      | '--ui-disabled-foreground',
      string
    >
  >
>;

export interface UiCustomTheme {
  readonly base?: UiColorTheme;
  readonly light?: UiPalette;
  readonly dark?: UiPalette;
}

export type UiTheme = UiColorTheme | UiCustomTheme;

export interface UiSettings {
  readonly theme: UiTheme;
  readonly appearance: UiAppearance;
  readonly mode: UiMode;
  readonly density: UiDensity;
  readonly locale: string;
  readonly direction: UiDirection;
}

export type UiScopeOptions = Partial<UiSettings>;

export interface UiToastConfig {
  readonly maxVisible: number;
  readonly defaultDuration: number;
}
