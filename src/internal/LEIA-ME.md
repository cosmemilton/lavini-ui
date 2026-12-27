# Oficina interna do Lavini UI

Prefira LaviniButton, LaviniField, LaviniInput, LaviniPopover e LaviniDialog quando já resolverem o caso.
Importe cada recurso do seu arquivo em `../../internal/`. O CSS comum está em `styles/base.css`.

- `cx.ts` junta classes opcionais. Use atributos data-* para variações.
- `blossom.tsx` traz Blossom (petals de 0 a 5, center, spinning) e Bud (botão fechado). Ambos aceitam size e props SVG, herdam currentColor e funcionam no servidor. Dê nome ao controle, não à flor.
- `strings.ts` oferece strings em pt-BR. Use-as como padrão de props substituíveis.
- `use-controllable.ts` fornece `[value, setValue] = useControllable(valueProp, defaultValue, onChange)`. Passe o novo valor ao setter.
- `use-form-reset.ts` devolve o valor inicial quando o formulário em volta é redefinido.
- `use-now.ts` traz o relógio do navegador em minutos ou dias. É undefined no servidor: nunca use `new Date()` no render para marcar hoje.
- `layer-portal.tsx` oferece LayerPortal com source e root opcionais. Copia tema, densidade e tokens locais da origem.
- `use-layer.ts` oferece useLayer, LayerOptions e Layer. Escolha mode click, hover (também por foco) ou manual. Configure open, defaultOpen, onOpenChange, role, placement, gap, dismissOnEscape e dismissOnOutsidePress. Ambos os fechamentos vêm ativos.
- `layer.tsx` traz LayerTree, LayerTrigger, LayerPanel, LayerPanelProps e Stem. Envolva **o componente que chama o hook** em LayerTree para coordenar Escape nos submenus. O filho do gatilho deve repassar ref e eventos.
- LayerPanel já faz portal, foco, entrada e saída. Não o desmonte ao fechar. Aceita portal, portalRoot, modal, initialFocus, returnFocus, closeOnFocusOut, manageFocus e stem. Use Stem avulsa só em prévias.
- A haste fica fora do painel. Ponha overflow no corpo interno e use --lavini-layer-height, --lavini-layer-width e --lavini-anchor-width. Com centered, estilize o véu via overlayProps. data-state percorre initial, open e close.
- Em LaviniCombobox, use mode manual e mantenha o foco na entrada com initialFocus={-1}. Para LaviniHoverCard use mode hover. Em conteúdo sem interação, desative manageFocus.

## Menu
Use React, LaviniButton e os imports acima. useInteractions e useListNavigation vêm de @floating-ui/react.
Renderize `<LayerTree><Menu /></LayerTree>`. Combine as interações antes de passar layer aos dois elementos.

```tsx
function Menu() {
  const base = useLayer({ role: 'menu' });
  const listRef = useRef<(HTMLElement | null)[]>([]);
  const [activeIndex, onNavigate] = useState<number | null>(null);
  const nav = useListNavigation(base.context, { listRef, activeIndex, onNavigate, loop: true });
  const layer = { ...base, ...useInteractions([...base.interactions, nav]) };
  return <>
    <LayerTrigger layer={layer}><LaviniButton>Leituras</LaviniButton></LayerTrigger>
    <LayerPanel layer={layer} initialFocus={-1} className="lavini-popover" aria-label="Leituras">
      <div className="lavini-popover-body">
        {['Poemas', 'Contos'].map((label, i) =>
          <a key={label} role="menuitem" href={'#' + label} tabIndex={activeIndex === i ? 0 : -1}
            ref={el => { listRef.current[i] = el; }}
            {...layer.getItemProps({ onClick: () => layer.setOpen(false) })}>{label}</a>)}
      </div>
    </LayerPanel>
  </>;
}
```

## Diálogo
Use `<LayerTree><Detalhes /></LayerTree>`. Para LaviniAlertDialog, passe role alertdialog e defina o foco na ação segura.

```tsx
function Detalhes() {
  const layer = useLayer({ centered: true, role: 'dialog' });
  const id = useId();
  return <>
    <LayerTrigger layer={layer}><LaviniButton>Ver horário</LaviniButton></LayerTrigger>
    <LayerPanel layer={layer} className="lavini-dialog" aria-modal="true" aria-labelledby={id}>
      <div className="lavini-dialog-content">
        <h2 id={id}>Clube de leitura às 15h</h2>
        <LaviniButton onClick={() => layer.setOpen(false)}>Fechar</LaviniButton>
      </div>
    </LayerPanel>
  </>;
}
```
