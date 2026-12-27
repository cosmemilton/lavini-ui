import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniButton } from '../button';
import { LaviniText } from '../text';
import { LaviniCollapsible } from './collapsible';

export const props: Prop[] = [
  { nome: 'trigger', tipo: 'ReactNode', obrigatoria: true, descricao: 'Rótulo do gatilho ou um botão pronto.' },
  { nome: 'asChild', tipo: 'boolean', descricao: 'Repassa eventos e atributos ao seu botão personalizado. LaviniButton e button são reconhecidos automaticamente.' },
  { nome: 'defaultOpen', tipo: 'boolean', padrao: 'false', descricao: 'Começa com o detalhe aberto.' },
  { nome: 'open', tipo: 'boolean', descricao: 'Controla a visibilidade do detalhe.' },
  { nome: 'onOpenChange', tipo: '(open: boolean) => void', descricao: 'Recebe a próxima visibilidade.' },
  { nome: 'disabled', tipo: 'boolean', padrao: 'false', descricao: 'Desativa o gatilho.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Nota de campo', largura: 'curta', render: Nota },
  { titulo: 'Com o próprio botão', largura: 'curta', render: Leitura },
];

export function Miniatura() {
  return (
    <LaviniCollapsible trigger="O que levar à horta?" defaultOpen style={{ maxWidth: 260 }}>
      Luvas, água e um caderno para desenhar as folhas.
    </LaviniCollapsible>
  );
}

export function Nota() {
  return (
    <LaviniCollapsible defaultOpen trigger="Como secar as folhas?">
      Ponha as folhas entre páginas de jornal. Cubra com um livro pesado e troque o papel a cada manhã.
    </LaviniCollapsible>
  );
}

export function Leitura() {
  const [aberto, mostrar] = useState(false);
  return (
    <LaviniCollapsible open={aberto} onOpenChange={mostrar}
      trigger={<LaviniButton variant="secondary" icon={<BookOpen />}>{aberto ? 'Fechar trecho' : 'Ler trecho'}</LaviniButton>}>
      <LaviniText variant="title" size="md" as="blockquote">
        “No pátio vazio, as flores do jacarandá formavam um mapa de ilhas.”
      </LaviniText>
    </LaviniCollapsible>
  );
}
