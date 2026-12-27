import { useState } from 'react';
import { Camera, Leaf, Mic, PenLine, Sprout } from 'lucide-react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniChoiceCardGroup } from './choice-card-group';

export const props: Prop[] = [
  { nome: 'options', tipo: 'LaviniChoiceCardOption[]', obrigatoria: true, descricao: 'Cada opção tem value e title. Aceita description, icon, meta e disabled.' },
  { nome: 'name / form', tipo: 'string', descricao: 'Nome dos campos e vínculo com um formulário externo.' },
  { nome: 'label', tipo: 'string', descricao: 'Legenda da grade. Se omitida, informe aria-labelledby.' },
  { nome: 'columns', tipo: 'number', padrao: '2', descricao: 'Colunas em telas amplas. Abaixo de 40rem as opções se empilham.' },
  { nome: 'multiple', tipo: 'boolean', padrao: 'false', descricao: 'Permite várias escolhas com caixas de seleção.' },
  { nome: 'value / defaultValue', tipo: 'string | null | string[]', descricao: 'Escolha controlada ou inicial. Use uma lista no modo múltiplo.' },
  { nome: 'onChange', tipo: '((value: string) => void) | ((values: string[]) => void)', descricao: 'Entrega a escolha ou uma lista na ordem das opções.' },
  { nome: 'required / disabled', tipo: 'boolean', descricao: 'Exige pelo menos uma escolha ou desativa o grupo.' },
  { nome: 'error', tipo: 'string', descricao: 'Mensagem associada ao grupo e seus campos.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Visita guiada', largura: 'media', nota: 'Use as setas para trocar de roteiro.', render: Roteiro },
  { titulo: 'Equipe do jornal', nota: 'Navegue com as setas e marque com a barra de espaço.', largura: 'media', render: Jornal },
];

export function Miniatura() {
  return (
    <LaviniChoiceCardGroup label="Oficinas" data-lavini-density="compact" name="mini-oficina" defaultValue="poemas" style={{ maxWidth: 282 }}
      options={[{ value: 'poemas', title: 'Poesia de cordel' }, { value: 'horta', title: 'Horta suspensa' }]} />
  );
}

export function Roteiro() {
  return (
    <LaviniChoiceCardGroup name="roteiro" label="Roteiro de campo" defaultValue="horta" required options={[
      { value: 'horta', title: 'Horta escolar', icon: <Sprout />, meta: 'Ao ar livre',
        description: 'Conheça a estufa e prepare o solo para as mudas.' },
      { value: 'herbario', title: 'Herbário', icon: <Leaf />,
        description: 'Descubra como as folhas viram peças de uma coleção.' },
    ]} />
  );
}

export function Jornal() {
  const [roles, setRoles] = useState(['texto', 'foto']);
  return (
    <LaviniChoiceCardGroup multiple name="equipe" label="O que você quer fazer?" columns={3}
      required value={roles} onChange={setRoles} error={roles.length ? undefined : 'Escolha ao menos uma atividade.'}
      options={[
        { value: 'texto', title: 'Redação', icon: <PenLine />, description: 'Escrever as matérias.' },
        { value: 'foto', title: 'Fotografia', icon: <Camera />, description: 'Retratar a escola.' },
        { value: 'audio', title: 'Entrevistas', icon: <Mic />, description: 'Gravar depoimentos.' },
      ]} />
  );
}
