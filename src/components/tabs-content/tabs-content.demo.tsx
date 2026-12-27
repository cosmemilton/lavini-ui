import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniTabs, LaviniTabsList, LaviniTabsTrigger } from '../tabs';
import { LaviniInput } from '../input';
import { LaviniText } from '../text';
import { LaviniTabsContent } from './tabs-content';

export const props: Prop[] = [
  { nome: 'value', tipo: 'string', obrigatoria: true, descricao: 'Mesmo identificador do gatilho associado.' },
  { nome: 'unmountOnHide', tipo: 'boolean', padrao: 'false', descricao: 'Desmonta os filhos ao sair da aba e reinicia o estado local ao voltar.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Rascunho preservado', nota: 'Edite o título, abra a pauta e volte. A edição permanece no campo.', largura: 'curta', render: Rascunho },
  { titulo: 'Busca temporária', nota: 'Escreva um termo e troque de aba. Ao voltar, o campo estará vazio.', largura: 'curta', render: Busca },
];

export function Miniatura() {
  return (
    <LaviniTabs defaultValue="texto" style={{ maxWidth: 268 }}>
      <LaviniTabsList aria-label="Leitura">
        <LaviniTabsTrigger value="texto">Crônica</LaviniTabsTrigger>
        <LaviniTabsTrigger value="notas">Anotações</LaviniTabsTrigger>
      </LaviniTabsList>
      <LaviniTabsContent value="texto">
        <LaviniText variant="title" size="md" style={{ marginBottom: '.28rem' }}>O relógio do <em>pátio</em></LaviniText>
        <LaviniText tone="soft" size="sm" wrap="pretty">Ao primeiro sinal, as andorinhas já sabiam que era hora do recreio.</LaviniText>
      </LaviniTabsContent>
      <LaviniTabsContent value="notas">Observar os pássaros na hora do recreio.</LaviniTabsContent>
    </LaviniTabs>
  );
}

export function Rascunho() {
  return (
    <LaviniTabs defaultValue="texto">
      <LaviniTabsList aria-label="Crônica">
        <LaviniTabsTrigger value="texto">Rascunho</LaviniTabsTrigger>
        <LaviniTabsTrigger value="pauta">Pauta</LaviniTabsTrigger>
      </LaviniTabsList>
      <LaviniTabsContent value="texto">
        <LaviniInput label="Título da crônica" defaultValue="O relógio do pátio" reserveMessage={false} />
      </LaviniTabsContent>
      <LaviniTabsContent value="pauta">Contar a hora do recreio pelo olhar de uma andorinha.</LaviniTabsContent>
    </LaviniTabs>
  );
}

export function Busca() {
  return (
    <LaviniTabs defaultValue="busca">
      <LaviniTabsList aria-label="Biblioteca">
        <LaviniTabsTrigger value="busca">Busca</LaviniTabsTrigger>
        <LaviniTabsTrigger value="dicas">Dicas</LaviniTabsTrigger>
      </LaviniTabsList>
      <LaviniTabsContent value="busca" unmountOnHide>
        <LaviniInput label="Pesquisar no acervo" type="search" placeholder="Título ou assunto" reserveMessage={false} />
      </LaviniTabsContent>
      <LaviniTabsContent value="dicas">Experimente procurar por uma palavra do título.</LaviniTabsContent>
    </LaviniTabs>
  );
}
