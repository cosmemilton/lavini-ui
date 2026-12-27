import { useState } from 'react';
import { BookOpen, Newspaper, Sprout } from 'lucide-react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniChoiceCard } from './choice-card';

export const props: Prop[] = [
  { nome: 'title', tipo: 'ReactNode', obrigatoria: true, descricao: 'Título e nome acessível da escolha.' },
  { nome: 'description / icon / meta', tipo: 'ReactNode', descricao: 'Explicação, ícone do azulejo e destaque na borda.' },
  { nome: 'name / value', tipo: 'string', descricao: 'Nome e valor do campo enviado pelo formulário.' },
  { nome: 'multiple', tipo: 'boolean', padrao: 'false', descricao: 'Troca o rádio por uma caixa de seleção.' },
  { nome: 'checked / defaultChecked', tipo: 'boolean', descricao: 'Marca controlada ou inicial.' },
  { nome: 'onCheckedChange', tipo: '(checked: boolean) => void', descricao: 'Recebe o novo estado da escolha.' },
  { nome: 'onChange', tipo: 'ChangeEventHandler<HTMLInputElement>', descricao: 'Recebe o evento do campo.' },
  { nome: 'required / disabled', tipo: 'boolean', descricao: 'Exige ou desabilita a escolha.' },
  { nome: 'error', tipo: 'string', descricao: 'Mensagem ligada ao campo.' },
  { nome: 'inputProps', tipo: 'InputHTMLAttributes', descricao: 'Outros atributos do controle, como form e ref.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Caderno de atividades', largura: 'curta', render: Caderno },
  { titulo: 'Inscrição com confirmação', largura: 'curta', render: Confirmacao },
];

export function Miniatura() {
  return (
    <LaviniChoiceCard style={{ maxWidth: 292 }} icon={<BookOpen />} title="Clube de leitura"
      description="Sextas, às 15h." meta="Vagas abertas" name="mini-clube" defaultChecked />
  );
}

export function Caderno() {
  return (
    <form style={{ display: 'grid', gap: 'var(--lavini-gap)' }}>
      <LaviniChoiceCard name="caderno" value="horta" title="Horta da escola" icon={<Sprout />}
        description="Acompanhe o plantio e registre a primeira colheita." meta="Recomendado" defaultChecked />
      <LaviniChoiceCard name="caderno" value="jornal" title="Jornal da turma" icon={<Newspaper />}
        description="Escreva as notícias da semana com a equipe de redação." />
      <LaviniChoiceCard name="caderno" value="leitura" title="Clube de leitura" icon={<BookOpen />}
        description="As vagas deste semestre já foram preenchidas." disabled />
    </form>
  );
}

export function Confirmacao() {
  const [confirmed, setConfirmed] = useState(false);
  return (
    <LaviniChoiceCard multiple name="turno" value="manha" title="Oficina da manhã" icon={<Sprout />}
      description="O encontro começa às oito, junto ao canteiro de ervas." required
      checked={confirmed} onCheckedChange={setConfirmed}
      error={confirmed ? undefined : 'Confirme o horário da oficina.'} />
  );
}
