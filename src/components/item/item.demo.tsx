import type { Exemplo, Prop } from '@catalogo/tipos';
import { BookOpen, Camera, PenLine } from 'lucide-react';
import { LaviniBadge } from '../badge';
import { LaviniItem, LaviniItemGroup } from './item';

export const props: Prop[] = [
  { nome: 'title', tipo: 'ReactNode', descricao: 'Título da linha.' },
  { nome: 'description', tipo: 'ReactNode', descricao: 'Resumo abaixo do título.' },
  { nome: 'meta', tipo: 'ReactNode', descricao: 'Informação complementar, como data ou situação.' },
  { nome: 'icon', tipo: 'ReactNode', descricao: 'Ícone do azulejo inicial.' },
  { nome: 'photo', tipo: 'string', descricao: 'Endereço de uma foto no lugar do azulejo.' },
  { nome: 'photoAlt', tipo: 'string', descricao: 'Alternativa à foto quando ela acrescenta informação.' },
  { nome: 'href', tipo: 'string', descricao: 'Destino do link que cobre a linha e ativa o círculo com seta.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Fotos da edição', nota: 'Cada linha abre a foto original.', largura: 'media', render: Fotos },
  { titulo: 'Etapas da publicação', largura: 'media', render: Etapas },
  { titulo: 'Resultado avulso', largura: 'curta', render: Avulso },
];

export function Miniatura() {
  return (
    <div style={{ width: '100%', maxWidth: '18rem' }}>
      <LaviniItemGroup>
        <LaviniItem title="Clube de leitura" description="Encontro de abril" icon={<BookOpen />} href="/fotos/login-study.webp" />
        <LaviniItem title="Jornal da escola" description="Notas de campo" icon={<PenLine />} href="/fotos/home-notebook.webp" />
      </LaviniItemGroup>
    </div>
  );
}

export function Fotos() {
  return (
    <LaviniItemGroup>
      <LaviniItem title="A cidade ao entardecer" description="Vista do alto do bairro"
        meta="14 abr" photo="/fotos/home-city.webp" href="/fotos/home-city.webp" />
      <LaviniItem title="Na janela da biblioteca" description="As flores do pátio chegaram à sala"
        meta="12 abr" photo="/fotos/login-study.webp" href="/fotos/login-study.webp" />
      <LaviniItem title="Caderno de campo" description="Primeiras anotações da turma"
        meta="08 abr" photo="/fotos/home-notebook.webp" href="/fotos/home-notebook.webp" />
    </LaviniItemGroup>
  );
}

export function Etapas() {
  return (
    <LaviniItemGroup>
      <LaviniItem icon={<PenLine />} title="Revisão do texto" meta={<LaviniBadge tone="success">Concluída</LaviniBadge>} />
      <LaviniItem icon={<Camera />} title="Seleção das fotos" meta={<LaviniBadge>Em curso</LaviniBadge>} />
    </LaviniItemGroup>
  );
}

export function Avulso() {
  return <LaviniItem title="Vida de gato" description="Um cochilo à tarde" photo="/fotos/home-cat.webp" href="/fotos/home-cat.webp" />;
}
