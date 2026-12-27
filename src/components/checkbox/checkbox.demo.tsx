import { useState } from 'react';
import { Search } from 'lucide-react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniInput } from '../input';
import { LaviniCheckbox } from './checkbox';

export const props: Prop[] = [
  { nome: 'label / description', tipo: 'ReactNode', descricao: 'Nome da opção e explicação da escolha.' },
  { nome: 'presentation', tipo: "'default' | 'compact' | 'inputSuffix'", padrao: "'default'", descricao: 'Linha, pílula ou controle ao fim de um campo.' },
  { nome: 'checked / defaultChecked', tipo: 'boolean', descricao: 'Valor controlado ou inicial.' },
  { nome: 'indeterminate', tipo: 'boolean', padrao: 'false', descricao: 'Indica seleção parcial. O valor enviado ainda depende de checked.' },
  { nome: 'onCheckedChange', tipo: '(checked: boolean) => void', descricao: 'Informa a nova seleção.' },
  { nome: 'name / value', tipo: 'string', descricao: 'Nome e valor no formulário.' },
  { nome: 'disabled / required', tipo: 'boolean', descricao: 'Desabilita a opção ou exige seleção.' },
  { nome: 'error', tipo: 'string', descricao: 'Mensagem vinculada à caixa de seleção.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Acesso ao jornal', largura: 'curta', render: Acesso },
  { titulo: 'Seleção parcial', largura: 'curta', render: Cadernos },
  { titulo: 'Assuntos em pílulas', largura: 'curta', render: Assuntos },
  { titulo: 'No fim da busca', largura: 'curta', render: Busca },
  { titulo: 'Confirmação obrigatória', largura: 'curta', render: Confirmacao },
];

export function Miniatura() {
  return (
    <div>
      <LaviniCheckbox label="Lembrar de mim" defaultChecked />
      <LaviniCheckbox label="Receber o jornal da escola" />
    </div>
  );
}

export function Acesso() {
  return (
    <form>
      <LaviniCheckbox name="lembrar" label="Lembrar de mim"
        description="Use apenas em um computador pessoal." />
      <LaviniCheckbox name="resumo" label="Receber a edição de sexta" defaultChecked />
      <LaviniCheckbox name="impresso" label="Solicitar um exemplar impresso" disabled />
    </form>
  );
}

export function Cadernos() {
  const [selected, setSelected] = useState(['Cultura']);
  const sections = ['Cultura', 'Esporte', 'Ciência'];
  return (
    <div>
      <LaviniCheckbox label="Todos os cadernos" checked={selected.length === sections.length}
        indeterminate={selected.length > 0 && selected.length < sections.length}
        onCheckedChange={all => setSelected(all ? sections : [])} />
      <div style={{ paddingInlineStart: '2.125rem' }}>
        {sections.map(section => (
          <LaviniCheckbox key={section} name="cadernos" label={section} value={section}
            checked={selected.includes(section)}
            onCheckedChange={on => setSelected(on ? [...selected, section] : selected.filter(s => s !== section))} />
        ))}
      </div>
    </div>
  );
}

export function Assuntos() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
      <LaviniCheckbox name="tema" value="horta" label="Horta" presentation="compact" defaultChecked />
      <LaviniCheckbox name="tema" value="artes" label="Artes" presentation="compact" />
      <LaviniCheckbox name="tema" value="poesia" label="Poesia" presentation="compact" />
    </div>
  );
}

export function Busca() {
  return <LaviniInput type="search" label="Buscar no jornal" name="busca" placeholder="Palavra"
    startIcon={<Search />} reserveMessage={false}
    endButton={<LaviniCheckbox name="exata" label="Exata" presentation="inputSuffix" />} />;
}

export function Confirmacao() {
  const [confirmed, setConfirmed] = useState(false);
  return <LaviniCheckbox name="confirmacao" label="Revisei o texto" required
    checked={confirmed} onCheckedChange={setConfirmed}
    error={confirmed ? undefined : 'Confirme a revisão antes de publicar.'} />;
}
