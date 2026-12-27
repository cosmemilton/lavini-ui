import { useRef, useState } from 'react';
import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniButton } from '../button';
import { LaviniRichTextEditor, type LaviniRichTextEditorHandle } from './rich-text-editor';

export const props: Prop[] = [
  { nome: 'value / defaultValue', tipo: 'string', descricao: 'HTML controlado ou conteúdo inicial da folha.' },
  { nome: 'onChange', tipo: '(html: string) => void', descricao: 'Recebe o HTML da edição sem estilos externos.' },
  { nome: 'ariaLabel / placeholder', tipo: 'string', descricao: 'Nome acessível e orientação da folha vazia.' },
  { nome: 'minHeight', tipo: 'number | string', padrao: "'10rem'", descricao: 'Altura mínima da área de escrita.' },
  { nome: 'pastePlainText', tipo: 'boolean', padrao: 'true', descricao: 'Cola só texto. Desative para manter a formatação compatível.' },
  { nome: 'toolbar', tipo: 'false | LaviniRichTextToolbarItem[]', descricao: 'Use bold, italic, underline, heading, quote, unorderedList, orderedList, link, undo, redo e separator. Passe false para ocultar.' },
  { nome: 'toolbarStart / toolbarEnd', tipo: 'ReactNode', descricao: 'Conteúdo nas pontas da barra.' },
  { nome: 'onLinkRequest', tipo: '() => string | null', descricao: 'Substitui o diálogo. Retorne o endereço, uma string vazia para remover ou null para cancelar.' },
  { nome: 'labels', tipo: 'LaviniRichTextLabels', descricao: 'Substitui os textos dos comandos e do diálogo de link.' },
  { nome: 'editorApiRef', tipo: 'Ref<LaviniRichTextEditorHandle>', descricao: 'Acesso a focus(), getHTML(), execute(comando) e clear().' },
  { nome: 'readOnly / disabled', tipo: 'boolean', descricao: 'Somente leitura preserva o foco. Desabilitar também tira a folha da ordem de tabulação.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Diário da horta', largura: 'media', render: Diario,
    nota: 'Use Ctrl ou ⌘ com B, I, U ou K para editar. Alt + F10 leva à barra, as setas percorrem os comandos e Esc volta ao texto.' },
  { titulo: 'Legenda com HTML controlado', largura: 'curta', render: Legenda,
    nota: 'Confira o HTML em modo de leitura. A colagem preserva somente texto.' },
  { titulo: 'Escrita sem barra', largura: 'curta', render: Anotacoes,
    nota: 'A folha aceita colagem formatada e comandos externos pela referência.' },
];

export function Miniatura() {
  return (
    <LaviniRichTextEditor style={{ width: 286 }} minHeight={0} ariaLabel="Diário da horta"
      toolbar={['bold', 'italic', 'separator', 'heading', 'quote', 'separator', 'link']}
      defaultValue="<h2>Depois da <em>chuva</em></h2><p>A horta amanheceu em flor.</p>" />
  );
}

export function Diario() {
  const texto = '<h2>Depois da <em>chuva</em></h2>'
    + '<p>Na volta do recreio, encontramos as primeiras flores de <strong>manjericão</strong>. Uma abelha pousou bem na ponta do ramo.</p>'
    + '<blockquote>A horta amanheceu com cheiro de terra molhada.</blockquote>'
    + '<ul><li>Desenhar as flores no caderno de campo.</li><li>Separar sementes para a feira de ciências.</li></ul>';

  return <LaviniRichTextEditor ariaLabel="Diário da horta" defaultValue={texto} />;
}

export function Legenda() {
  const [html, setHtml] = useState('<p><strong>Ipê-amarelo</strong> no pátio da escola.</p>');
  const [preview, setPreview] = useState(false);
  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <LaviniRichTextEditor ariaLabel="Legenda da foto" minHeight={88} value={html} onChange={setHtml}
        toolbar={['bold', 'italic', 'link']} readOnly={preview}
        toolbarEnd={<LaviniButton variant="soft" size="sm" onClick={() => setPreview(!preview)}>
          {preview ? 'Editar' : 'Ver HTML'}
        </LaviniButton>} />
      {preview && <code style={{ overflowWrap: 'anywhere' }}>{html}</code>}
    </div>
  );
}

export function Anotacoes() {
  const editor = useRef<LaviniRichTextEditorHandle>(null);
  return (
    <div style={{ display: 'grid', justifyItems: 'start', gap: 16 }}>
      <LaviniRichTextEditor ariaLabel="Anotações de campo" editorApiRef={editor}
        toolbar={false} pastePlainText={false} placeholder="O que mudou na horta hoje?" />
      <LaviniButton size="sm" variant="secondary" onClick={() => editor.current?.execute('unorderedList')}>
        Alternar lista
      </LaviniButton>
    </div>
  );
}
