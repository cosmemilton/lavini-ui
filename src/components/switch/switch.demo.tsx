import { useState } from 'react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniSwitch } from './switch';

export const props: Prop[] = [
  { nome: 'label', tipo: 'ReactNode', descricao: 'Nome visível da preferência. Sem texto, use aria-label ou aria-labelledby.' },
  { nome: 'size', tipo: "'sm' | 'md'", padrao: "'md'", descricao: 'Tamanho da chave.' },
  { nome: 'checked / defaultChecked', tipo: 'boolean', descricao: 'Valor controlado ou estado inicial.' },
  { nome: 'onCheckedChange', tipo: '(checked: boolean) => void', descricao: 'Recebe a nova posição da chave.' },
  { nome: 'name / value', tipo: 'string', descricao: 'Nome e valor enviados quando a chave está ligada.' },
  { nome: 'disabled / required', tipo: 'boolean', descricao: 'Bloqueia a interação ou exige ativação.' },
  { nome: 'error', tipo: 'string', descricao: 'Explica o erro para quem vê ou ouve a chave.' },
  { nome: 'inputProps', tipo: 'InputHTMLAttributes', descricao: 'Atributos adicionais da caixa de seleção nativa.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Preferências de leitura', largura: 'curta', render: Leitura },
  { titulo: 'Chave pequena controlada', largura: 'curta', render: Lembrete },
  { titulo: 'Permissão obrigatória', largura: 'curta', render: Permissao },
];

export function Miniatura() {
  return (
    <div style={{ display: 'grid', gap: 4 }}>
      <LaviniSwitch label="Avisar sobre novos textos" defaultChecked />
      <LaviniSwitch label="Enviar resumo semanal" />
    </div>
  );
}

export function Leitura() {
  return (
    <form>
      <LaviniSwitch label="Destacar o trecho em leitura" name="destaque" defaultChecked />
      <LaviniSwitch label="Mostrar notas de rodapé" name="notas" />
      <LaviniSwitch label="Ler o artigo em voz alta" name="voz" disabled />
    </form>
  );
}

export function Lembrete() {
  const [active, setActive] = useState(true);
  return <LaviniSwitch name="lembrete" size="sm" label="Lembrar a devolução dos livros"
    checked={active} onCheckedChange={setActive} />;
}

export function Permissao() {
  const [allowed, setAllowed] = useState(false);
  return <LaviniSwitch name="inscricoes" label="Abrir inscrições" required
    checked={allowed} onCheckedChange={setAllowed}
    error={allowed ? undefined : 'Abra as inscrições para divulgar o encontro.'} />;
}
