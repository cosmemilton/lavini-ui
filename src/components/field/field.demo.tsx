import { useState } from 'react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniField } from './field';

export const props: Prop[] = [
  { nome: 'label / labelHint', tipo: 'ReactNode', descricao: 'Rótulo e dica curta à direita.' },
  { nome: 'htmlFor', tipo: 'string', descricao: 'Identificador do controle. Em native, pode vir do próprio filho.' },
  { nome: 'description / error', tipo: 'ReactNode', descricao: 'O erro substitui a descrição.' },
  { nome: 'required / optional', tipo: 'boolean', descricao: 'Marca o rótulo e repassa required ao filho nativo.' },
  { nome: 'layout', tipo: "'vertical' | 'inline'", padrao: "'vertical'", descricao: 'Rótulo acima ou ao lado.' },
  { nome: 'control', tipo: "'custom' | 'native'", padrao: "'custom'", descricao: 'Native veste e associa um input, textarea ou select.' },
  { nome: 'density', tipo: "'comfortable' | 'compact' | 'dense'", descricao: 'Ajusta o tamanho dos controles.' },
  { nome: 'success', tipo: 'boolean', descricao: 'Realça a descrição de sucesso.' },
  { nome: 'reserveMessage', tipo: 'boolean', padrao: 'true', descricao: 'Reserva a altura da primeira linha de retorno.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Inscrição na feira', nota: 'Edite o título para testar a validação.', largura: 'curta', render: Feira },
  { titulo: 'Editor compacto', largura: 'curta', render: Compacto },
];

export function Miniatura() {
  return (
    <LaviniField label="Projeto" labelHint="até 40 letras" required control="native" error="Informe o título do projeto." style={{ width: 274 }}>
      <input id="mini-projeto" placeholder="Título do trabalho" />
    </LaviniField>
  );
}

export function Feira() {
  const [title, setTitle] = useState('');
  return (
    <div style={{ display: 'grid', gap: 10 }}>
      <LaviniField label="Projeto" labelHint="até 40 letras" required control="native"
        description="Use o título do cartaz." error={!title.trim() && 'Informe o título do projeto.'}>
        <input id="titulo-projeto" value={title} maxLength={40} placeholder="Título do trabalho"
          onChange={event => setTitle(event.target.value)} />
      </LaviniField>
      <LaviniField label="Resumo" optional control="native" description="Conte o que o grupo descobriu.">
        <textarea id="resumo-projeto" rows={3} />
      </LaviniField>
    </div>
  );
}

export function Compacto() {
  return (
    <LaviniField htmlFor="turno" label="Turno" control="native" density="compact" layout="inline" reserveMessage={false}>
      <select><option>Manhã</option><option>Tarde</option></select>
    </LaviniField>
  );
}
