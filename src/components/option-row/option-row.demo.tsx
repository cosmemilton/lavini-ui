import { useState } from 'react';
import { Bell, BookOpen, Mail, Newspaper, MoonStar } from 'lucide-react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniCard } from '../card';
import { LaviniRadioGroup } from '../radio-group';
import { LaviniOptionRow } from './option-row';

export const props: Prop[] = [
  { nome: 'title', tipo: 'ReactNode', obrigatoria: true, descricao: 'Nome visível e acessível da preferência.' },
  { nome: 'description', tipo: 'ReactNode', descricao: 'O efeito de ativar a opção ou a razão do bloqueio.' },
  { nome: 'icon', tipo: 'ReactNode', descricao: 'Ícone no azulejo à esquerda.' },
  { nome: 'checked / defaultChecked', tipo: 'boolean', descricao: 'Valor controlado ou estado inicial da chave.' },
  { nome: 'onCheckedChange', tipo: '(checked: boolean) => void', descricao: 'Recebe o estado da chave.' },
  { nome: 'name / value', tipo: 'string', descricao: 'Valores usados pela chave no formulário.' },
  { nome: 'disabled / required', tipo: 'boolean', descricao: 'Bloqueia a chave ou exige ativação.' },
  { nome: 'error', tipo: 'string', descricao: 'Mensagem vinculada à descrição.' },
  { nome: 'control', tipo: '({ titleId, descriptionId }) => ReactNode', descricao: 'Substitui a chave. Ligue os identificadores ao controle personalizado.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Avisos do jornal', largura: 'media', render: Avisos },
  { titulo: 'Preferências de leitura', largura: 'media', render: Leitura },
];

export function Miniatura() {
  return (
    <LaviniCard bodyPadding="0 1rem" style={{ width: 300, maxWidth: '100%' }}>
      <LaviniOptionRow title="Novas edições" description="Avisar por e-mail" icon={<Mail />} defaultChecked />
      <hr style={{ margin: 0, border: 0, borderTop: '1px solid var(--lavini-line)' }} />
      <LaviniOptionRow title="Lembretes" description="Avisar na véspera" icon={<Bell />} />
    </LaviniCard>
  );
}

export function Avisos() {
  const [mail, setMail] = useState(true);
  return (
    <form>
      <LaviniCard bodyPadding="0 1.25rem">
        <LaviniOptionRow title="Receber o jornal" icon={<Newspaper />}
          description="Toda sexta, a nova edição chega ao seu e-mail."
          name="jornal" checked={mail} onCheckedChange={setMail} />
        <hr style={{ margin: 0, border: 0, borderTop: '1px solid var(--lavini-line)' }} />
        <LaviniOptionRow title="Lembretes do clube" icon={<Bell />}
          description={mail ? 'Inclui os próximos encontros no e-mail.' : 'Ative o envio do jornal para receber lembretes.'}
          name="lembretes" disabled={!mail} />
        <hr style={{ margin: 0, border: 0, borderTop: '1px solid var(--lavini-line)' }} />
        <LaviniOptionRow title="Edição impressa" icon={<BookOpen />}
          description="As reservas reabrem em agosto." name="impresso" disabled />
      </LaviniCard>
    </form>
  );
}

export function Leitura() {
  return (
    <LaviniCard bodyPadding="0 1.25rem">
      <LaviniOptionRow title="Modo noturno" icon={<MoonStar />} description="Ao anoitecer, a página adota o tema escuro." name="noite" />
      <hr style={{ margin: 0, border: 0, borderTop: '1px solid var(--lavini-line)' }} />
      <LaviniOptionRow title="Tamanho da letra" description="Vale para todos os artigos." icon={<BookOpen />}
        control={({ titleId, descriptionId }) => (
          <LaviniRadioGroup name="letra" presentation="inline" aria-labelledby={titleId}
            aria-describedby={descriptionId} defaultValue="normal"
            options={[{ value: 'normal', label: 'Normal' }, { value: 'grande', label: 'Grande' }]} />
        )} />
    </LaviniCard>
  );
}
