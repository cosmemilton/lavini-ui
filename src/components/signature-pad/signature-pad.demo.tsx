import { useRef, useState } from 'react';
import { Download } from 'lucide-react';
import { LaviniButton } from '../button';
import { LaviniSignaturePad, type LaviniSignaturePadHandle } from './signature-pad';
import type { Exemplo, Prop } from '@catalogo/tipos';

const rubrica = [
  [[72, 97], [63, 77], [92, 73], [138, 68], [169, 45], [185, 19], [159, 24], [133, 71],
    [109, 118], [79, 134], [68, 118], [91, 102], [139, 111], [184, 131], [242, 133], [312, 113]],
  [[132, 106], [170, 83], [166, 104], [153, 114], [165, 118], [194, 92], [188, 81], [179, 102],
    [208, 88], [219, 83], [196, 107], [201, 119], [229, 97], [248, 83], [240, 77], [215, 96],
    [222, 117], [257, 80], [243, 110], [252, 116], [300, 89], [350, 80], [318, 98], [243, 103]],
  [[176, 64], [181, 57]],
] as const;

export function Miniatura() {
  return <LaviniSignaturePad height={112} defaultStrokes={rubrica} />;
}

export function Permissao() {
  return <LaviniSignaturePad name="autorizacao" ariaLabel="Assinatura do responsável" defaultStrokes={rubrica} />;
}

export function Vetor() {
  const pad = useRef<LaviniSignaturePadHandle>(null);
  const [assinou, setAssinou] = useState(false);

  function baixar() {
    const link = document.createElement('a');
    link.href = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(pad.current!.toSVG());
    link.download = 'rubrica.svg';
    link.click();
  }

  return (
    <div style={{ display: 'grid', gap: '1rem', justifyItems: 'start' }}>
      <LaviniSignaturePad apiRef={pad} placeholder="Faça sua rubrica" ariaLabel="Rubrica"
        onChange={png => setAssinou(Boolean(png))} />
      <LaviniButton icon={<Download />} disabled={!assinou} onClick={baixar}>Baixar em SVG</LaviniButton>
    </div>
  );
}

export const exemplos: Exemplo[] = [
  { titulo: 'Autorização de passeio', largura: 'curta', render: Permissao,
    nota: 'O campo envia a assinatura em PNG pelo formulário. Desfaça cada traço da amostra ou limpe a folha.' },
  { titulo: 'Rubrica para o jornal', largura: 'curta', render: Vetor,
    nota: 'Assine com o dedo, o mouse ou uma caneta. O SVG preserva as curvas, sem a pauta.' },
];

export const props: Prop[] = [
  { nome: 'name', tipo: 'string', descricao: 'Nome do campo oculto com o PNG em data URL.' },
  { nome: 'form', tipo: 'string', descricao: 'ID do formulário associado ao campo.' },
  { nome: 'defaultValue', tipo: 'string | null', descricao: 'Imagem inicial em data URL, lida na montagem.' },
  { nome: 'defaultStrokes', tipo: 'LaviniSignatureStroke[]', descricao: 'Traços iniciais em pares [x, y] numa folha de 420 × 160.' },
  { nome: 'value', tipo: 'string | null', descricao: 'Imagem controlada em data URL. Passe null para limpar.' },
  { nome: 'onChange', tipo: '(png: string | null) => void', descricao: 'Recebe o PNG após cada traço ou null ao limpar.' },
  { nome: 'apiRef', tipo: 'Ref<LaviniSignaturePadHandle>', descricao: 'Expõe undo, clear, isEmpty, toDataURL e toSVG. A imagem importada continua rasterizada.' },
  { nome: 'ariaLabel', tipo: 'string', padrao: 'Assinatura', descricao: 'Rótulo do campo.' },
  { nome: 'placeholder', tipo: 'string', padrao: 'Assine aqui', descricao: 'Instrução na folha vazia.' },
  { nome: 'clearLabel', tipo: 'string', descricao: 'Nome da ação de limpar.' },
  { nome: 'undoLabel', tipo: 'string', descricao: 'Nome da ação de desfazer.' },
  { nome: 'strokeColor', tipo: 'string', descricao: 'Cor da tinta sobre fundo branco na exportação.' },
  { nome: 'height', tipo: 'number | string', padrao: '180', descricao: 'Altura da folha.' },
  { nome: 'disabled', tipo: 'boolean', descricao: 'Desativa desenho e ações.' },
];
