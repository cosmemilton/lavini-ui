import { useState } from 'react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniCard } from '../card';
import { LaviniText } from '../text';
import { LaviniTabs, LaviniTabsList, LaviniTabsTrigger, LaviniTabsContent } from './tabs';

export const props: Prop[] = [
  { nome: 'variant', tipo: "'line' | 'pill' | 'vertical' | 'folder'", padrao: "'line'", descricao: 'Fio, cápsula, trilho lateral ou pasta.' },
  { nome: 'defaultValue', tipo: 'string', descricao: 'Aba inicial. Se omitida, abre a primeira disponível.' },
  { nome: 'value', tipo: 'string', descricao: 'Identificador da aba ativa no modo controlado.' },
  { nome: 'onValueChange', tipo: '(value: string) => void', descricao: 'Recebe o identificador escolhido.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Fio de navegação', nota: 'Use as setas para alternar de seção sem sair da página.', largura: 'media', render: Jornal },
  { titulo: 'Cápsula controlada', largura: 'media', render: Horta },
  { titulo: 'Trilho lateral', nota: 'Em espaço estreito, o trilho passa para cima do conteúdo.', largura: 'cheia', render: Trabalho },
];

export function Miniatura() {
  return (
    <LaviniTabs defaultValue="inicio" style={{ maxWidth: 286 }}>
      <LaviniTabsList aria-label="Jornal da escola">
        <LaviniTabsTrigger value="inicio">Início</LaviniTabsTrigger>
        <LaviniTabsTrigger value="textos">Artigos</LaviniTabsTrigger>
        <LaviniTabsTrigger value="feira">Trabalhos</LaviniTabsTrigger>
      </LaviniTabsList>
      <LaviniTabsContent value="inicio">
        <LaviniText variant="title" size="md" style={{ marginBottom: '.28rem' }}>Manhã de <em>leituras</em></LaviniText>
        <LaviniText tone="soft" size="sm">A roda de hoje começa às dez.</LaviniText>
      </LaviniTabsContent>
      <LaviniTabsContent value="textos">Crônicas do pátio</LaviniTabsContent>
      <LaviniTabsContent value="feira">Feira de ciências</LaviniTabsContent>
    </LaviniTabs>
  );
}

export function Jornal() {
  return (
    <LaviniTabs defaultValue="artigos">
      <LaviniTabsList aria-label="Jornal da escola">
        <LaviniTabsTrigger value="inicio">Início</LaviniTabsTrigger>
        <LaviniTabsTrigger value="artigos">Artigos</LaviniTabsTrigger>
        <LaviniTabsTrigger value="trabalhos">Trabalhos escolares</LaviniTabsTrigger>
      </LaviniTabsList>
      <LaviniTabsContent value="inicio">
        <LaviniCard title="Jornal do pátio" description="Leia a edição de setembro." />
      </LaviniTabsContent>
      <LaviniTabsContent value="artigos">
        <LaviniCard layout="horizontal" image="/fotos/home-cat.webp" imageAlt="Gato ao sol"
          title="Por que os gatos ronronam?" description="As descobertas do clube de ciências." />
      </LaviniTabsContent>
      <LaviniTabsContent value="trabalhos">
        <LaviniCard title="O bairro visto do alto" description="Nosso primeiro mapa de ruas arborizadas." />
      </LaviniTabsContent>
    </LaviniTabs>
  );
}

export function Horta() {
  const [periodo, escolher] = useState('manha');
  return (
    <LaviniTabs variant="pill" value={periodo} onValueChange={escolher}>
      <LaviniTabsList aria-label="Turno da horta">
        <LaviniTabsTrigger value="manha">Manhã</LaviniTabsTrigger>
        <LaviniTabsTrigger value="tarde">Tarde</LaviniTabsTrigger>
        <LaviniTabsTrigger value="noite">Noite</LaviniTabsTrigger>
      </LaviniTabsList>
      <LaviniTabsContent value="manha">Regar as mudas antes da primeira aula.</LaviniTabsContent>
      <LaviniTabsContent value="tarde">Colher a hortelã para a oficina de chás.</LaviniTabsContent>
      <LaviniTabsContent value="noite">Guardar as ferramentas no galpão.</LaviniTabsContent>
    </LaviniTabs>
  );
}

export function Trabalho() {
  return (
    <LaviniTabs variant="vertical" defaultValue="metodo">
      <LaviniTabsList aria-label="Neste trabalho">
        <LaviniTabsTrigger value="inicio">A pergunta</LaviniTabsTrigger>
        <LaviniTabsTrigger value="metodo">Coleta de dados</LaviniTabsTrigger>
        <LaviniTabsTrigger value="mapa">Mapa do bairro</LaviniTabsTrigger>
        <LaviniTabsTrigger value="fim">Conclusão</LaviniTabsTrigger>
      </LaviniTabsList>
      <LaviniTabsContent value="inicio">Quais ruas oferecem sombra na saída da escola?</LaviniTabsContent>
      <LaviniTabsContent value="metodo">
        <LaviniText variant="kicker">Caderno de campo</LaviniText>
        <LaviniText variant="title" size="lg" style={{ marginBlock: '.6rem' }}>O caminho da <em>escola</em></LaviniText>
        <LaviniText tone="soft" wrap="pretty" style={{ maxWidth: '62ch' }}>Durante uma semana, a turma percorreu três rotas a pé. A cada esquina, marcamos onde a copa das árvores cobria a calçada.</LaviniText>
      </LaviniTabsContent>
      <LaviniTabsContent value="mapa">Cada ponto no mapa representa uma árvore.</LaviniTabsContent>
      <LaviniTabsContent value="fim">A rua da biblioteca foi a mais fresca das três.</LaviniTabsContent>
    </LaviniTabs>
  );
}
