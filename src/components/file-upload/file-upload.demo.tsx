import { useState } from 'react';
import { LaviniFileUpload } from './file-upload';
import type { Exemplo, Prop } from '@catalogo/tipos';

const folha = new File([
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 72 72">' +
  '<rect width="72" height="72" fill="#f0dfc7"/>' +
  '<path d="M28 63Q26 33 51 13" fill="none" stroke="#506548" stroke-width="2"/>' +
  '<path d="M30 47Q12 45 11 26Q31 29 30 47M36 33Q21 23 31 9Q41 20 36 33M44 22Q45 6 64 6Q60 19 44 22" fill="#507953"/>' +
  '<path d="M30 49Q38 27 61 33Q48 51 30 49M28 59Q31 48 51 51Q45 60 28 59" fill="#92a660"/></svg>',
], 'folha-de-goiabeira.svg', { type: 'image/svg+xml' });

const notas = new File(['Coleta no pátio da escola. A goiabeira fica perto da horta.'], 'notas-de-campo.txt', { type: 'text/plain' });

export function Miniatura() {
  return <LaviniFileUpload defaultValue={[folha]} getStatus={() => ({ progress: 64 })} />;
}

export function Herbario() {
  return (
    <LaviniFileUpload name="herbario" label="Folhas do herbário" browseLabel="Escolher arquivos"
      accept="image/*,.txt" maxFiles={4} maxSize={5 * 1024 * 1024}
      hint="Até 4 imagens ou textos de 5 MB cada"
      defaultValue={[folha, notas]}
      getStatus={file => file === folha ? { progress: 64 } : file === notas ? { progress: 100 } : undefined}
    />
  );
}

export function Capa() {
  const [arquivos, setArquivos] = useState<File[]>(() => [
    new File([folha], 'capa do jornal.svg', { type: folha.type }),
  ]);
  return (
    <LaviniFileUpload label="Capa do jornal" browseLabel={arquivos.length ? 'Trocar imagem' : 'Escolher imagem'}
      value={arquivos} onChange={setArquivos} name="capa" multiple={false}
      accept="image/png,image/jpeg,image/svg+xml" maxSize={2 * 1024 * 1024}
      hint="PNG, JPEG ou SVG de até 2 MB"
      getStatus={file => file.name.includes(' ') ? { error: 'Use um nome sem espaços' } : undefined}
    />
  );
}

export const exemplos: Exemplo[] = [
  { titulo: 'Coleção com prévia e progresso', nota: 'O progresso é simulado. Arraste outros arquivos para testar os limites.', largura: 'curta', render: Herbario },
  { titulo: 'Imagem única controlada', nota: 'Cada escolha válida substitui a anterior. O jornal sinaliza arquivos com espaços no nome.', largura: 'curta', render: Capa },
];

export const props: Prop[] = [
  { nome: 'name', tipo: 'string', descricao: 'Campo com os arquivos aceitos no envio do formulário.' },
  { nome: 'form', tipo: 'string', descricao: 'ID do formulário associado.' },
  { nome: 'accept', tipo: 'string', descricao: 'Tipos MIME ou extensões separados por vírgula.' },
  { nome: 'maxSize', tipo: 'number', descricao: 'Tamanho máximo de cada arquivo em bytes.' },
  { nome: 'maxFiles', tipo: 'number', descricao: 'Limite de arquivos na lista.' },
  { nome: 'multiple', tipo: 'boolean', padrao: 'true', descricao: 'Permite acumular arquivos.' },
  { nome: 'value', tipo: 'File[]', descricao: 'Lista controlada.' },
  { nome: 'defaultValue', tipo: 'File[]', descricao: 'Lista inicial no modo não controlado.' },
  { nome: 'onChange', tipo: '(files: File[]) => void', descricao: 'Lista completa após incluir ou remover arquivos.' },
  { nome: 'onUpload', tipo: '(files: File[]) => void', descricao: 'Somente os novos arquivos aceitos, para envio pela aplicação.' },
  { nome: 'onReject', tipo: '(rejections: LaviniFileUploadRejection[]) => void', descricao: 'Arquivos recusados com motivo type, size ou count.' },
  { nome: 'getStatus', tipo: '(file: File) => LaviniFileUploadStatus | undefined', descricao: 'Andamento de 0 a 100 em progress ou mensagem em error.' },
  { nome: 'showPreview', tipo: 'boolean', padrao: 'true', descricao: 'Mostra miniaturas das imagens.' },
  { nome: 'label', tipo: 'ReactNode', descricao: 'Título da área de seleção.' },
  { nome: 'hint', tipo: 'ReactNode', descricao: 'Formatos e limites permitidos.' },
  { nome: 'ariaLabel', tipo: 'string', descricao: 'Nome acessível do seletor.' },
  { nome: 'browseLabel', tipo: 'string', descricao: 'Texto da ação de procurar arquivos.' },
  { nome: 'completeLabel', tipo: 'string', descricao: 'Texto ao completar o envio.' },
  { nome: 'removeLabel', tipo: '(file: File) => string', descricao: 'Nome da ação de remover.' },
  { nome: 'rejectLabel', tipo: '(rejection: LaviniFileUploadRejection) => string', descricao: 'Motivo de recusa na linha do arquivo.' },
  { nome: 'disabled', tipo: 'boolean', descricao: 'Desativa seleção e remoção.' },
];
