'use client';

import {
  createContext, useContext, useLayoutEffect, useMemo, useState, useSyncExternalStore,
  type ComponentProps, type CSSProperties,
} from 'react';
import { cx } from '../../internal/cx';
import { themeDefaults, themeList, type LaviniDensity, type LaviniThemeConfig, type LaviniThemeDefaults } from './config';

type Preferences = { themeName: string; density: LaviniDensity; chrome: string };

export type LaviniThemeValue = Preferences & {
  theme: LaviniThemeConfig;
  resolvedTheme: 'light' | 'dark';
  themes: readonly LaviniThemeConfig[];
  skin: string;
  setTheme: (name: string) => void;
  setDensity: (density: LaviniDensity) => void;
  setChrome: (chrome: string) => void;
};

export type LaviniThemeProviderProps = ComponentProps<'div'> & LaviniThemeDefaults & Partial<Preferences> & {
  onThemeChange?: (name: string) => void;
  onDensityChange?: (density: LaviniDensity) => void;
  onChromeChange?: (chrome: string) => void;
  /** Restringe as mudanças à subárvore, parte do tema em volta e desativa a persistência por padrão. */
  scoped?: boolean;
};

const ThemeContext = createContext<LaviniThemeValue | null>(null);

/** Lê as preferências e a paleta efetiva do provedor mais próximo. */
export function useLaviniTheme(): LaviniThemeValue {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('Use useTheme dentro de ThemeProvider ou ThemeScope.');
  return context;
}

function stored(key: string | false): Partial<Preferences> {
  if (!key) return {};
  try {
    const data = JSON.parse(localStorage.getItem(key) || '{}');
    return {
      themeName: typeof data?.themeName === 'string' ? data.themeName : undefined,
      density: data?.density === 'compact' || data?.density === 'comfortable' ? data.density : undefined,
      chrome: typeof data?.chrome === 'string' ? data.chrome : undefined,
    };
  } catch {
    return {};
  }
}

const darkQuery = '(prefers-color-scheme: dark)';
function subscribeSystem(notify: () => void) {
  const media = window.matchMedia?.(darkQuery);
  media?.addEventListener('change', notify);
  return () => media?.removeEventListener('change', notify);
}

const prefersDark = () => window.matchMedia?.(darkQuery).matches ?? false;

/** Aplica as escolhas no documento ou em uma prévia isolada. */
export function LaviniThemeProvider({
  scoped = false, storageKey = scoped ? false : themeDefaults.storageKey,
  themeName, density, chrome, onThemeChange, onDensityChange, onChromeChange,
  skin, defaultThemeName, defaultDensity, defaultChrome,
  customThemes, className, style, children, ...props
}: LaviniThemeProviderProps) {
  // Com escopo, o que não foi informado acompanha o provedor em volta.
  const parent = useContext(ThemeContext);
  const around = scoped ? parent : null;
  const themes = useMemo(() => (customThemes ? themeList(customThemes) : around?.themes ?? themeList()),
    [customThemes, around?.themes]);
  const initial = defaultThemeName ?? around?.themeName ?? themeDefaults.defaultThemeName;
  const [local, setLocal] = useState<Partial<Preferences>>({});
  const [loaded, setLoaded] = useState<string | false>();
  const dark = useSyncExternalStore(subscribeSystem, prefersDark, () => false);
  const theme = themes.find(item => item.name === (themeName ?? local.themeName))
    ?? themes.find(item => item.name === initial) ?? themes[0];
  const resolvedTheme = theme.base === 'system' ? (dark ? 'dark' : 'light') : theme.base;
  const currentDensity = density ?? local.density ?? defaultDensity ?? around?.density ?? themeDefaults.defaultDensity;
  const currentChrome = chrome ?? local.chrome ?? defaultChrome ?? around?.chrome ?? themeDefaults.defaultChrome;
  const currentSkin = skin ?? around?.skin ?? themeDefaults.skin;

  useLayoutEffect(() => {
    const restore = () => setLocal(stored(storageKey));
    restore();
    setLoaded(storageKey);
    if (!storageKey) return;
    function sync(event: StorageEvent) {
      if (event.key === storageKey || event.key === null) restore();
    }
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, [storageKey]);

  useLayoutEffect(() => {
    if (!storageKey || loaded !== storageKey) return;
    try {
      localStorage.setItem(storageKey, JSON.stringify({
        themeName: theme.name, density: currentDensity, chrome: currentChrome,
      }));
    } catch {
      // A troca continua funcionando em memória se a gravação estiver bloqueada.
    }
  }, [storageKey, loaded, theme.name, currentDensity, currentChrome]);

  useLayoutEffect(() => {
    if (scoped || loaded !== storageKey) return;
    const root = document.documentElement;
    const attrs = {
      'data-lavini-theme': resolvedTheme, 'data-lavini-theme-name': theme.name,
      'data-lavini-density': currentDensity, 'data-lavini-skin': currentSkin, 'data-lavini-chrome': currentChrome,
    };
    for (const [attr, value] of Object.entries(attrs)) root.setAttribute(attr, value);
    // O script no head pode ter aplicado outro conjunto de tokens antes da hidratação.
    for (const config of themes) {
      for (const key of Object.keys(config.tokens ?? {})) {
        if (key.startsWith('--lavini-')) root.style.removeProperty(key);
      }
    }
    for (const [key, value] of Object.entries(theme.tokens ?? {})) {
      if (key.startsWith('--lavini-') && value != null) root.style.setProperty(key, value);
    }
    return () => {
      for (const key of Object.keys(theme.tokens ?? {})) {
        if (key.startsWith('--lavini-')) root.style.removeProperty(key);
      }
    };
  }, [scoped, loaded, storageKey, resolvedTheme, theme, themes, currentDensity, currentSkin, currentChrome]);

  const value: LaviniThemeValue = {
    theme, themeName: theme.name, resolvedTheme, density: currentDensity, chrome: currentChrome, themes,
    skin: currentSkin,
    setTheme(name) {
      if (theme.name === name || !themes.some(option => option.name === name)) return;
      if (themeName === undefined) setLocal(previous => ({ ...previous, themeName: name }));
      onThemeChange?.(name);
    },
    setDensity(next) {
      if (currentDensity === next) return;
      if (density === undefined) setLocal(previous => ({ ...previous, density: next }));
      onDensityChange?.(next);
    },
    setChrome(next) {
      if (currentChrome === next) return;
      if (chrome === undefined) setLocal(previous => ({ ...previous, chrome: next }));
      onChromeChange?.(next);
    },
  };

  return (
    <ThemeContext.Provider value={value}>
      {scoped || className || style || Object.keys(props).length ? (
        <div {...props} className={cx('lavini-theme-provider', className)}
          data-lavini-theme={scoped ? resolvedTheme : undefined}
          data-lavini-theme-name={scoped ? theme.name : undefined}
          data-lavini-density={scoped ? currentDensity : undefined}
          data-lavini-skin={scoped ? currentSkin : undefined}
          data-lavini-chrome={scoped ? currentChrome : undefined}
          style={{ ...(scoped && theme.tokens), ...style } as CSSProperties}>
          {children}
        </div>
      ) : children}
    </ThemeContext.Provider>
  );
}

/** Escopos estáticos herdam os temas registrados e a densidade local. */
export function useParentTheme() {
  return useContext(ThemeContext);
}
