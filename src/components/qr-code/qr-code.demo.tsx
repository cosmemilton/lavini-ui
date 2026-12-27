import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniQrCode, LaviniQrCodeShare } from './qr-code';

export const props: Prop[] = [
  { nome: 'value', tipo: 'string', obrigatoria: true, descricao: 'Texto exato a codificar. Para páginas, inclua o endereço completo com protocolo.' },
  { nome: 'size', tipo: 'number', padrao: '192', descricao: 'Lado do SVG em pixels. Preserve tamanho suficiente para a leitura.' },
  { nome: 'title', tipo: 'string', padrao: "'QR Code'", descricao: 'Nome acessível da imagem. Aceita aria-label e aria-describedby no SVG.' },
  { nome: 'level', tipo: "'L' | 'M' | 'Q' | 'H'", padrao: "'M'", descricao: 'Correção mínima. Mais correção pode deixar o desenho mais denso.' },
  { nome: 'flower', tipo: 'boolean', padrao: 'false', descricao: 'Usa correção H e abre espaço para a flor se não houver marcas de alinhamento no centro.' },
  { nome: 'caption', tipo: 'ReactNode', descricao: 'Em LaviniQrCodeShare, substitui o texto da legenda, por exemplo por um link.' },
  { nome: 'filename', tipo: 'string', padrao: "'qr-code.svg'", descricao: 'Nome do arquivo baixado por LaviniQrCodeShare.' },
  { nome: 'copyLabel, copiedLabel, copyErrorLabel, downloadLabel', tipo: 'string', descricao: 'Nomes das ações e estados de LaviniQrCodeShare.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Convite com flor', largura: 'curta', render: Convite,
    nota: 'Copie o texto ou guarde o SVG para imprimir. A margem de quatro módulos faz parte do código.' },
  { titulo: 'Endereço completo', largura: 'curta', render: Acervo,
    nota: 'A geração é local. Confira a leitura no celular e as permissões da página antes de distribuir.' },
];

export function Miniatura() {
  return <LaviniQrCode value="Clube de leitura" size={156} flower title="Clube de leitura" />;
}

export function Convite() {
  return (
    <LaviniQrCodeShare value="Clube de leitura · Sexta, 15h" title="Encontro do clube de leitura"
      filename="encontro.svg" flower
      caption={<><strong>Clube de <em>leitura</em></strong>Sexta, 15h</>} />
  );
}

export function Acervo() {
  const endereco = 'https://example.org/acervo?turma=2';
  return (
    <div style={{ display: 'grid', justifyItems: 'center', gap: '1rem' }}>
      <LaviniQrCode value={endereco} title="Acervo da turma" level="Q" size={220} />
      <a className="lavini-focusable" style={{ color: 'var(--lavini-plum)', overflowWrap: 'anywhere' }}
        href={endereco}>Acervo da turma</a>
    </div>
  );
}
