'use client';

import { useId, type ComponentProps } from 'react';
import { ChevronDown, List, Rows3, AlignJustify } from 'lucide-react';
import { LaviniButton } from '../button';
import { LaviniPopover } from '../popover';
import { Blossom } from '../../internal/blossom';
import { strings } from '../../internal/strings';
import { cx } from '../../internal/cx';
import { useLaviniTheme, type LaviniDensity } from '../theme-provider';
import { densities } from '../theme-provider/config';
import { choices, Sky, SkyIcon, type LaviniThemeChoiceProps } from '../theme-toggle/sky';

type Options = Omit<LaviniThemeChoiceProps, 'labelVisibility'> & {
  label?: string;
  densityLabel?: string;
  getDensityLabel?: (density: LaviniDensity) => string;
};

export type LaviniThemeMenuProps = Omit<ComponentProps<'button'>, 'children'> & Options & {
  align?: 'start' | 'center' | 'end';
  labelVisibility?: LaviniThemeChoiceProps['labelVisibility'];
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
};

/** Os dois grupos nativos aceitam setas, Tab e leitura dos rótulos. */
export function ThemeOptions({
  label = strings.theme, densityLabel = strings.density, themes, getThemeLabel, getThemeIcon, getDensityLabel,
}: Options) {
  const id = useId();
  const { themeName, themes: registered, density, setTheme, setDensity } = useLaviniTheme();

  return (
    <div className="lavini-theme-menu-options">
      <fieldset>
        <legend className="lavini-kicker">{label}</legend>
        <div className="lavini-theme-menu-themes">
          {choices(registered, themes).map(theme => (
            <label key={theme.name} className="lavini-theme-menu-choice">
              <input type="radio" name={id} className="lavini-sr-only" value={theme.name}
                checked={themeName === theme.name} onChange={() => setTheme(theme.name)} />
              <span className="lavini-theme-menu-picture" aria-hidden="true" data-mode={theme.base}>
                <Sky mode={theme.base} />
                <span>{getThemeIcon?.(theme) ?? <SkyIcon mode={theme.base} />}</span>
                {themeName === theme.name && <Blossom className="lavini-theme-menu-mark" />}
              </span>
              {getThemeLabel?.(theme) ?? theme.label}
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="lavini-kicker">{densityLabel}</legend>
        <div className="lavini-theme-menu-sizes">
          {densities.map(option => (
            <label key={option} className="lavini-theme-menu-density">
              <input type="radio" className="lavini-sr-only" name={id + '-density'} value={option}
                checked={density === option} onChange={() => setDensity(option)} />
              {option === 'dense' ? <AlignJustify aria-hidden="true" /> : option === 'compact' ? <List aria-hidden="true" /> : <Rows3 aria-hidden="true" />}
              {getDensityLabel?.(option) ?? strings[option]}
            </label>
          ))}
        </div>
      </fieldset>
    </div>
  );
}

/** Seletor ancorado com uma prévia de cada céu e a densidade da leitura. */
export function LaviniThemeMenu({
  themes, getThemeIcon, getThemeLabel, getDensityLabel, labelVisibility = 'auto',
  align = 'start', label = strings.theme, densityLabel, className, open, defaultOpen,
  onOpenChange, ...props
}: LaviniThemeMenuProps) {
  const { theme } = useLaviniTheme();
  const name = getThemeLabel?.(theme) ?? theme.label;
  const hidden = labelVisibility === 'hidden';
  return (
    <LaviniPopover aria-label={label} align={align} width="21.5rem"
      open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}
      trigger={<LaviniButton variant="secondary" className={cx('lavini-theme-menu', className)}
        icon={getThemeIcon?.(theme) ?? <SkyIcon mode={theme.base} />} iconOnly={hidden}
        trailingIcon={<ChevronDown />} aria-label={`${label} · ${name}`} {...props}>{name}</LaviniButton>}>
      <ThemeOptions {...{ themes, label, densityLabel, getThemeIcon, getThemeLabel, getDensityLabel }} />
    </LaviniPopover>
  );
}