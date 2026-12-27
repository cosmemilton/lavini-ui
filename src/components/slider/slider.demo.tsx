import { useState } from 'react';
import { Volume1, Volume2 } from 'lucide-react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniSlider } from './slider';
import { LaviniIcon } from '../icon';

export const props: Prop[] = [
  { nome: 'value / defaultValue', tipo: 'number', descricao: 'Valor controlado ou valor inicial. Sem eles, começa no meio da faixa.' },
  { nome: 'min / max / step', tipo: 'number', padrao: '0 / 100 / 1', descricao: 'Extremos e passo do controle nativo.' },
  { nome: 'onChange', tipo: '(value: number, event: ChangeEvent<HTMLInputElement>) => void', descricao: 'Recebe o número e o evento da entrada.' },
  { nome: 'label / aria-label', tipo: 'string', descricao: 'Nome do controle. Use aria-label quando não houver rótulo visível.' },
  { nome: 'srOnlyLabel', tipo: 'boolean', descricao: 'Preserva o nome acessível e oculta o rótulo visual.' },
  { nome: 'showValue', tipo: 'boolean', padrao: 'true', descricao: 'Mostra o valor atual na bolha.' },
  { nome: 'valueFormat', tipo: '(value: number) => ReactNode', descricao: 'Formata a bolha. Resultados em texto também viram aria-valuetext.' },
  { nome: 'marks', tipo: '(number | LaviniSliderMark)[]', descricao: 'Números ou objetos com value e label para marcar a trilha.' },
  { nome: 'size', tipo: "'sm' | 'md' | 'lg'", padrao: "'md'", descricao: 'Espessura da trilha e tamanho da alça.' },
  { nome: 'tone', tipo: 'LaviniBadgeTone', padrao: "'default'", descricao: 'Tom da trilha, da flor e da bolha.' },
  { nome: 'startAdornment / endAdornment', tipo: 'ReactNode', descricao: 'Símbolos decorativos nas extremidades.' },
  { nome: 'disabled', tipo: 'boolean', descricao: 'Impede a alteração e o envio do valor.' },
  { nome: 'name / form', tipo: 'string', descricao: 'Nome e formulário da entrada nativa.' },
  { nome: 'inputProps', tipo: 'ComponentProps<"input">', descricao: 'Outros atributos ou eventos do controle interno.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Qualidade das fotos do herbário', largura: 'curta', render: Fotos },
  { titulo: 'Tamanho da letra do jornal', largura: 'curta', render: Leitura,
    nota: 'Arraste a flor ou use as setas para ajustar a prévia.' },
  { titulo: 'Som do pátio', largura: 'curta', render: Som,
    nota: 'O volume de reprodução é ajustável. O volume de gravação está bloqueado.' },
];

export function Miniatura() {
  return <LaviniSlider label="Qualidade da foto" defaultValue={65} marks={[0, 25, 50, 75, 100]}
    valueFormat={valor => valor + '%'} style={{ maxWidth: 270 }} />;
}

export function Fotos() {
  return (
    <LaviniSlider
      name="qualidade"
      label="Qualidade da imagem"
      defaultValue={65}
      step={5}
      valueFormat={valor => valor + '%'}
      marks={[{ value: 0, label: 'Leve' }, 25, { value: 50, label: 'Média' }, 75, { value: 100, label: 'Máxima' }]}
    />
  );
}

export function Leitura() {
  const [tamanho, setTamanho] = useState(1.25);
  return (
    <div style={{ display: 'grid', gap: '1rem', width: '100%' }}>
      <LaviniSlider
        label="Tamanho da letra"
        size="lg" tone="info"
        min={1} max={2} step={0.125} marks={[1, 1.5, 2]}
        value={tamanho} onChange={setTamanho}
        valueFormat={valor => (valor * 100).toLocaleString('pt-BR') + '%'}
      />
      <span style={{ fontSize: tamanho + 'rem' }}>As primeiras folhas de manjericão já brotaram na horta.</span>
    </div>
  );
}

export function Som() {
  return (
    <div style={{ display: 'grid', gap: '1rem', width: '100%' }}>
      <LaviniSlider
        label="Reprodução" srOnlyLabel showValue={false}
        startAdornment={<LaviniIcon><Volume1 /></LaviniIcon>}
        endAdornment={<LaviniIcon><Volume2 /></LaviniIcon>}
        defaultValue={35} valueFormat={valor => valor + '%'}
      />
      <LaviniSlider label="Gravação" size="sm" defaultValue={80} disabled valueFormat={valor => valor + '%'} />
    </div>
  );
}
