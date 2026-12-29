import { useState } from 'react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { BookOpen, LockKeyhole, Mail, UserRound } from 'lucide-react';
import { LaviniButton } from '../button';
import { LaviniInput } from '../input';
import { LaviniNativeInput } from '../native-input';
import { LaviniNativeSelect } from '../native-select';
import { LaviniForm } from './form';

export const props: Prop[] = [
  { nome: 'kicker, title, description', tipo: 'ReactNode', descricao: 'Etiqueta com fio, título e texto de apoio.' },
  { nome: 'art', tipo: 'ReactNode', descricao: 'Imagem lateral, acima dos campos em espaços estreitos.' },
  { nome: 'layout', tipo: 'grid | stack', padrao: 'grid', descricao: 'Grade responsiva ou uma única coluna.' },
  { nome: 'columns', tipo: 'LaviniFormColumns', padrao: '{ sm: 2 }', descricao: 'Colunas por espaço útil. base, sm, md, lg e xl começam em 0, 28, 40, 54 e 68 rem.' },
  { nome: 'gap', tipo: 'string | number', descricao: 'Distância entre campos. Números são pixels.' },
  { nome: 'density', tipo: 'comfortable | compact | dense', descricao: 'Densidade do formulário e dos controles.' },
  { nome: 'surface', tipo: 'card | plain', padrao: 'card', descricao: 'Folha de vidro ou conteúdo sem fundo.' },
  { nome: 'actions', tipo: 'ReactNode', descricao: 'Ações no fim do formulário. Para um rodapé externo, use LaviniFormActions com o id deste LaviniForm.' },
  { nome: 'actionsAlign', tipo: 'start | end | stretch | between', padrao: 'end', descricao: 'Alinhamento das ações.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Acesso com foto', largura: 'cheia', render: Acesso },
  { titulo: 'Inscrição em duas colunas', largura: 'media', render: Inscricao },
  { titulo: 'Dentro de outro painel', largura: 'curta', render: Compacto },
];

export function Miniatura() {
  return (
    <LaviniForm kicker="Clube de leitura" title={<>Próximo <em>encontro</em></>}
      density="compact" style={{ width: 292 }}>
      <LaviniInput aria-label="Livro em discussão" defaultValue="Contos do jardim" startIcon={<BookOpen />} reserveMessage={false} />
    </LaviniForm>
  );
}

export function Acesso() {
  return (
    <LaviniForm layout="stack" kicker="Jornal da escola" title={<>De volta à <em>redação</em></>}
      description="Entre para revisar os textos da próxima edição."
      art={<img src="/fotos/login-study.webp" alt="" style={{ objectPosition: '50% 32%' }} />}
      actions={<LaviniButton type="submit">Entrar</LaviniButton>} actionsAlign="stretch"
      onSubmit={event => event.preventDefault()}>
      <LaviniInput type="email" name="email" aria-label="E-mail" placeholder="E-mail" required
        startIcon={<Mail />} autoComplete="username" reserveMessage={false} />
      <LaviniInput type="password" name="senha" aria-label="Senha" placeholder="Senha" required
        startIcon={<LockKeyhole />} autoComplete="current-password" reserveMessage={false} />
    </LaviniForm>
  );
}

export function Inscricao() {
  const [registered, setRegistered] = useState(false);
  return (
    <LaviniForm kicker="Feira de ciências" title={<>Oficina de <em>botânica</em></>}
      description="Reserve um horário para a sua turma visitar o herbário."
      columns={{ base: 1, sm: 2 }} actionsAlign="between"
      actions={<><LaviniButton variant="ghost" type="reset">Limpar</LaviniButton>
        <LaviniButton type="submit" disabled={registered}>{registered ? 'Horário reservado' : 'Reservar'}</LaviniButton></>}
      onChange={() => setRegistered(false)} onReset={() => setRegistered(false)}
      onSubmit={event => { event.preventDefault(); setRegistered(true); }}>
      <LaviniInput name="turma" label="Turma" placeholder="2º ano B" required reserveMessage={false} />
      <LaviniNativeSelect name="turno" label="Turno" required options={[
        { value: 'manha', label: 'Manhã' }, { value: 'tarde', label: 'Tarde' },
      ]} />
      <LaviniNativeInput name="dia" label="Data da visita" type="date" required />
      <LaviniNativeInput name="total" label="Estudantes" type="number" min={1} max={30} defaultValue={18} required />
    </LaviniForm>
  );
}

export function Compacto() {
  return (
    <LaviniForm surface="plain" density="compact" layout="stack" gap={12}
      title="Ficha de leitura" actions={<LaviniButton type="reset" variant="secondary">Restaurar</LaviniButton>}>
      <LaviniInput name="livro" label="Livro" startIcon={<BookOpen />} defaultValue="Contos do jardim" reserveMessage={false} />
      <LaviniInput name="autor" label="Autor" startIcon={<UserRound />} defaultValue="Clube de leitura" reserveMessage={false} />
    </LaviniForm>
  );
}
