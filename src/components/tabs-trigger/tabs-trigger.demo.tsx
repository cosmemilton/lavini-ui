import { Bookmark, Feather, FileText, Heart, Send } from 'lucide-react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniTabs, LaviniTabsList, LaviniTabsContent } from '../tabs';
import { LaviniText } from '../text';
import { LaviniTabsTrigger } from './tabs-trigger';

export const props: Prop[] = [
  { nome: 'value', tipo: 'string', obrigatoria: true, descricao: 'Identificador único dentro do grupo. Use o mesmo valor no painel.' },
  { nome: 'icon', tipo: 'ReactNode', descricao: 'Ícone antes do rótulo.' },
  { nome: 'count', tipo: 'number | string', descricao: 'Contador ao lado do rótulo, inclusive zero.' },
  { nome: 'disabled', tipo: 'boolean', padrao: 'false', descricao: 'Impede a seleção. A navegação por setas pula esta aba.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Ícones e contadores', nota: 'O rótulo ganha peso ao ser selecionado e mantém a largura.', largura: 'media', render: Acervo },
  { titulo: 'Publicação indisponível', nota: 'A turma só poderá publicar depois da revisão.', largura: 'media', render: Redacao },
];

export function Miniatura() {
  return (
    <LaviniTabs variant="pill" defaultValue="salvos" style={{ maxWidth: 292 }}>
      <LaviniTabsList aria-label="Acervo">
        <LaviniTabsTrigger value="salvos" icon={<Bookmark />} count={7}>Salvos</LaviniTabsTrigger>
        <LaviniTabsTrigger value="curtidos" icon={<Heart />} count={12}>Curtidos</LaviniTabsTrigger>
      </LaviniTabsList>
      <LaviniTabsContent value="salvos">
        <LaviniText variant="title" size="sm">Leituras para <em>sábado</em></LaviniText>
      </LaviniTabsContent>
      <LaviniTabsContent value="curtidos">Doze textos favoritos da turma.</LaviniTabsContent>
    </LaviniTabs>
  );
}

export function Acervo() {
  return (
    <LaviniTabs variant="pill" defaultValue="favoritos">
      <LaviniTabsList aria-label="Minha estante">
        <LaviniTabsTrigger value="textos" icon={<FileText />} count={24}>Lidos</LaviniTabsTrigger>
        <LaviniTabsTrigger value="favoritos" icon={<Heart />} count={8}>Curtidos</LaviniTabsTrigger>
        <LaviniTabsTrigger value="salvos" icon={<Bookmark />} count={3}>Salvos</LaviniTabsTrigger>
      </LaviniTabsList>
      <LaviniTabsContent value="textos">Textos que li na oficina de escrita.</LaviniTabsContent>
      <LaviniTabsContent value="favoritos">Oito poemas que guardei para reler.</LaviniTabsContent>
      <LaviniTabsContent value="salvos">Três crônicas para ler no ônibus.</LaviniTabsContent>
    </LaviniTabs>
  );
}

export function Redacao() {
  return (
    <LaviniTabs defaultValue="rascunhos">
      <LaviniTabsList aria-label="Etapas da redação">
        <LaviniTabsTrigger value="rascunhos" icon={<Feather />}>Rascunhos</LaviniTabsTrigger>
        <LaviniTabsTrigger value="publicados" icon={<Send />} disabled>Publicados</LaviniTabsTrigger>
        <LaviniTabsTrigger value="revisao" count={2}>Em revisão</LaviniTabsTrigger>
      </LaviniTabsList>
      <LaviniTabsContent value="rascunhos">Entrevista com o grêmio estudantil</LaviniTabsContent>
      <LaviniTabsContent value="publicados">A edição de maio sairá em breve.</LaviniTabsContent>
      <LaviniTabsContent value="revisao">Caderno de esportes e coluna de cultura</LaviniTabsContent>
    </LaviniTabs>
  );
}
