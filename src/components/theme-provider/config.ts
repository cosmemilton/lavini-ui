import { strings } from '../../internal/strings';

/** O sistema alterna a base de cor sem mudar o nome escolhido. */
export type LaviniThemeMode = 'light' | 'dark' | 'system';
export const densities = ['comfortable', 'compact', 'dense'] as const;
export type LaviniDensity = typeof densities[number];
export function isDensity(value: unknown): value is LaviniDensity {
  return densities.some(option => option === value);
}
export type LaviniThemeConfig = {
  name: string;
  label: string;
  base: LaviniThemeMode;
  tokens?: Partial<Record<`--lavini-${string}`, string>>;
};
export type LaviniThemeRegistry = Record<string, Omit<LaviniThemeConfig, 'name'>>;
export type LaviniCustomThemeInput = readonly LaviniThemeConfig[] | LaviniThemeRegistry;

export type LaviniThemeDefaults = {
  defaultThemeName?: string;
  defaultDensity?: LaviniDensity;
  defaultChrome?: string;
  skin?: string;
  storageKey?: string | false;
  customThemes?: LaviniCustomThemeInput;
};

export const builtinThemes: readonly LaviniThemeConfig[] = [
  { name: 'light', base: 'light', label: strings.light },
  { name: 'dark', base: 'dark', label: strings.dark },
  { name: 'system', base: 'system', label: strings.system },
];

export function themeList(custom?: LaviniCustomThemeInput): readonly LaviniThemeConfig[] {
  if (!custom) return builtinThemes;
  const extra = Array.isArray(custom) ? custom :
    Object.entries(custom).map(([name, config]) => ({ ...config, name }));
  const registry = new Map(builtinThemes.map(theme => [theme.name, theme]));
  for (const theme of extra) registry.set(theme.name, theme);
  return [...registry.values()];
}

export const themeDefaults = {
  storageKey: 'lavini-theme',
  defaultThemeName: 'light',
  defaultDensity: 'comfortable',
  defaultChrome: 'glass',
  skin: 'classic',
} as const;
