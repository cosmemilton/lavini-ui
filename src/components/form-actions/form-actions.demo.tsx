import { useId, useRef, useState } from 'react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { BookOpen } from 'lucide-react';
import { LaviniForm } from '../form';
import { LaviniInput } from '../input';
import { LaviniFormActions } from './form-actions';

export const props: Prop[] = [
  { nome: 'formId', tipo: 'string', obrigatoria: true, descricao: 'O mesmo id informado no formulário.' },
  { nome: 'submitLabel', tipo: 'string', padrao: 'Salvar', descricao: 'Texto da ação principal.' },
  { nome: 'submitAriaLabel', tipo: 'string', descricao: 'Nome acessível mais específico para a ação de envio.' },
  { nome: 'onCancel', tipo: '() => void', descricao: 'Ação de cancelar. Sem esta função, o botão restaura os valores iniciais.' },
  { nome: 'cancelLabel', tipo: 'string', padrao: 'Cancelar', descricao: 'Texto da ação discreta.' },
  { nome: 'submitDisabled', tipo: 'boolean', descricao: 'Impede o envio pelo botão.' },
  { nome: 'loading', tipo: 'boolean', descricao: 'Mostra o envio em curso e bloqueia os dois botões.' },
  { nome: 'sticky', tipo: 'boolean', descricao: 'Mantém a barra visível ao rolar o painel.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Rodapé externo', largura: 'curta', render: Sugestao },
  { titulo: 'Barra fixa no painel', largura: 'curta', render: Revisao },
];

export function Miniatura() {
  return <LaviniFormActions formId="mini-edicao" submitLabel="Publicar" style={{ width: 292 }} />;
}

export function Sugestao() {
  const id = useId();
  const form = useRef<HTMLFormElement>(null);
  const [sent, setSent] = useState(false);
  return (
    <div style={{ display: 'grid', gap: 24 }}>
      <LaviniForm id={id} ref={form} surface="plain" title="Clube de leitura"
        onChange={() => setSent(false)} onReset={() => setSent(false)}
        onSubmit={event => { event.preventDefault(); setSent(true); }}>
        <LaviniInput name="livro" label="Livro para o próximo encontro" required
          startIcon={<BookOpen />} placeholder="Título do livro" reserveMessage={false} />
      </LaviniForm>
      <LaviniFormActions formId={id} submitLabel={sent ? 'Enviado' : 'Enviar'}
        submitAriaLabel={sent ? 'Enviado' : 'Enviar sugestão de leitura'} submitDisabled={sent}
        cancelLabel="Limpar" onCancel={() => form.current?.reset()} />
    </div>
  );
}

export function Revisao() {
  const id = useId();
  return (
    <div style={{ display: 'grid', gap: 24 }}>
      <LaviniForm id={id} layout="stack" surface="plain" kicker="Jornal" title={<>Revisão do <em>texto</em></>}>
        <LaviniInput name="titulo" label="Título" defaultValue="A horta da escola" reserveMessage={false} />
        <LaviniInput name="secao" label="Seção" defaultValue="Meio ambiente" reserveMessage={false} />
        <LaviniInput name="autoria" label="Autoria" defaultValue="Turma de biologia" reserveMessage={false} />
      </LaviniForm>
      <LaviniFormActions formId={id} sticky cancelLabel="Restaurar" submitLabel="Salvar" submitDisabled />
    </div>
  );
}
