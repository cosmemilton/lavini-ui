'use client';

import { cx } from '../../internal/cx';
import { LaviniThemeProvider, useParentTheme } from '../theme-provider/theme-provider';
import type { LaviniThemeProviderProps } from '../theme-provider';

export type LaviniThemeScopeProps = Omit<LaviniThemeProviderProps, 'scoped' | 'storageKey' | 'onThemeChange' |
  'onDensityChange' | 'onChromeChange' | 'defaultThemeName' | 'defaultDensity' | 'defaultChrome'>;

/** Fixa os atributos da subárvore sem alterar a preferência do documento. */
export function LaviniThemeScope({ className, themeName, density, chrome, customThemes, skin, ...props }: LaviniThemeScopeProps) {
  const parent = useParentTheme();
  return (
    <LaviniThemeProvider {...props} scoped storageKey={false} className={cx('lavini-theme-scope', className)}
      themeName={themeName ?? parent?.themeName ?? 'light'}
      density={density ?? parent?.density ?? 'comfortable'} chrome={chrome ?? parent?.chrome ?? 'glass'}
      skin={skin ?? parent?.skin} customThemes={customThemes ?? parent?.themes} />
  );
}
