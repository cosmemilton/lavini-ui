import type { Exemplo, Prop } from '@catalogo/tipos';
import { Stem } from '../../internal/layer';
import { LaviniButton } from '../button';
import { LaviniLink } from '../link';
import { LaviniText } from '../text';
import { LaviniHoverCard, Preview } from './hover-card';

export const props: Prop[] = [
  { nome: 'trigger', tipo: 'ReactElement', obrigatoria: true, descricao: 'Elemento focável que aceita eventos e ref.' },
  { nome: 'image, imageAlt', tipo: 'string', descricao: 'Foto da capa e descrição alternativa.' },
  { nome: 'subject, title, description, author', tipo: 'ReactNode', descricao: 'Assunto, título, resumo e autoria da prévia.' },
  { nome: 'children', tipo: 'ReactNode', descricao: 'Conteúdo complementar ou painel personalizado.' },
  { nome: 'placement', tipo: 'Placement', padrao: 'bottom', descricao: 'Lado preferido em relação ao gatilho.' },
  { nome: 'interactive', tipo: 'boolean', padrao: 'false', descricao: 'Use com controles internos para permitir navegação por Tab. Nomeie o painel com aria-label.' },
  { nome: 'open, defaultOpen', tipo: 'boolean', descricao: 'Abertura controlada ou inicial.' },
  { nome: 'onOpenChange', tipo: '(open: boolean) => void', descricao: 'Acompanha mudanças de abertura.' },
  { nome: 'portal', tipo: 'boolean', padrao: 'true', descricao: 'Leva o cartão até a raiz de camadas.' },
];
export const exemplos: Exemplo[] = [
  { titulo: 'Prévia no texto', largura: 'curta', render: Artigo },
  { titulo: 'Com link de leitura', largura: 'curta', render: Leitura },
];

export function Miniatura() {
  return (
    <div className="lavini-hover-card lavini-popover" data-preview>
      <Stem />
      <Preview image="/fotos/home-cat.webp" subject="Curiosidades"
        title={<>A vida dos <em>gatos</em></>} author="Clube de Ciências · 2º ano" />
    </div>
  );
}

export function Artigo() {
  return (
    <LaviniText as="div">
      <LaviniHoverCard trigger={<LaviniLink data-abrir="hover" href="/fotos/home-cat.webp">O gato da escola</LaviniLink>}
        image="/fotos/home-cat.webp" subject="Curiosidades"
        title={<>A vida dos <em>gatos</em></>} author="Clube de Ciências · 2º ano"
        description="Por que os gatos piscam devagar e amassam o cobertor antes de dormir?" /> inspirou a nossa pesquisa.
    </LaviniText>
  );
}

export function Leitura() {
  return (
    <LaviniHoverCard interactive aria-label="Diário do jardim" placement="bottom-start"
      trigger={<LaviniButton data-abrir="focus" variant="secondary">Conheça o herbário</LaviniButton>}
      image="/fotos/login-study.webp" subject="Herbário"
      title={<>Diário do <em>jardim</em></>} description="Uma coleção de folhas e flores da nossa escola.">
      <LaviniLink variant="standalone" href="/fotos/login-study.webp">Ver fotografia</LaviniLink>
    </LaviniHoverCard>
  );
}
