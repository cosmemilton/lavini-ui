'use client';

import type { ComponentProps } from 'react';
import { densities, themeDefaults, themeList, type LaviniThemeDefaults } from '../theme-provider/config';

export type LaviniThemeScriptProps = LaviniThemeDefaults & Omit<ComponentProps<'script'>,
  'children' | 'dangerouslySetInnerHTML' | 'src' | 'type' | 'async' | 'defer'>;

/** Inicialização síncrona e autocontida. O JSON não pode fechar a tag de script. */
export function laviniGetThemeScript({
  storageKey = themeDefaults.storageKey, defaultThemeName = themeDefaults.defaultThemeName,
  defaultDensity = themeDefaults.defaultDensity, defaultChrome = themeDefaults.defaultChrome,
  skin = themeDefaults.skin, customThemes,
}: LaviniThemeDefaults = {}) {
  const options = { storageKey, defaultThemeName, defaultDensity, defaultChrome, skin, densities, themes: themeList(customThemes) };
  const json = JSON.stringify(options).replaceAll('<', '\\u003c');
  return `(function(o){
    var root=document.documentElement,p={};
    try{if(o.storageKey)p=JSON.parse(localStorage.getItem(o.storageKey))||{}}catch(e){}
    function theme(name){return o.themes.find(function(t){return t.name===name})}
    var t=theme(p.themeName)||theme(o.defaultThemeName)||o.themes[0];
    root.dataset.laviniTheme=t.base==='system'?(window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'):t.base;
    root.dataset.laviniThemeName=t.name;
    root.dataset.laviniDensity=o.densities.indexOf(p.density)>=0?p.density:o.defaultDensity;
    root.dataset.laviniSkin=o.skin;
    root.dataset.laviniChrome=typeof p.chrome==='string'?p.chrome:o.defaultChrome;
    Object.keys(t.tokens||{}).forEach(function(k){if(k.indexOf('--lavini-')===0)root.style.setProperty(k,t.tokens[k])});
  })(${json});`;
}

/** Coloque no head antes da primeira pintura, com as mesmas opções do provedor. */
export function LaviniThemeScript({ storageKey, defaultThemeName, defaultDensity, defaultChrome,
  skin, customThemes, ...props }: LaviniThemeScriptProps) {
  const __html = laviniGetThemeScript({ storageKey, defaultThemeName, defaultDensity, defaultChrome, skin, customThemes });
  return <script {...props} dangerouslySetInnerHTML={{ __html }} />;
}
