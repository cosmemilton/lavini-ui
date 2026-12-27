import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniFrame, FrameMount } from './frame';

export const props: Prop[] = [
  { nome: 'title', tipo: 'string', obrigatoria: true, descricao: 'Nome acessível do documento e texto da plaqueta.' },
  { nome: 'framed', tipo: 'boolean', padrao: 'true', descricao: 'Envolve o documento com moldura e plaqueta.' },
  { nome: 'src, srcDoc', tipo: 'string', descricao: 'Endereço ou HTML do documento, como no iframe nativo.' },
  { nome: 'sandbox', tipo: 'string', descricao: 'Permissões concedidas ao conteúdo. O valor vazio aplica todas as restrições.' },
  { nome: 'width, height', tipo: 'string | number', padrao: '100% e 20rem', descricao: 'Dimensões do iframe dentro da moldura.' },
];
export const exemplos: Exemplo[] = [
  { titulo: 'Exposição de fotografia', nota: 'Documento local com imagem e sem permissão para executar scripts.', largura: 'media', render: Exposicao },
  { titulo: 'Recorte sem moldura', largura: 'media', render: Recorte },
];

export function Miniatura() {
  return (
    <div className="lavini-frame-study">
      <FrameMount title="À janela">
        <img className="lavini-frame" height={96} src="/fotos/login-study.webp"
          alt="Flores de jacarandá à janela" decoding="sync"
          style={{ objectFit: 'cover', objectPosition: '50% 25%' }} />
      </FrameMount>
    </div>
  );
}

export function Exposicao() {
  return (
    <LaviniFrame title="O bairro ao entardecer" sandbox=""
      style={{ background: 'url(/fotos/home-city.webp) center / cover' }}
      srcDoc={`<!doctype html><html lang="pt-BR">
        <style>body{margin:0}img{display:block;width:100%;height:100vh;object-fit:cover}</style>
        <img decoding="sync" src="/fotos/home-city.webp" alt="Casas entre árvores na luz do fim da tarde">
      </html>`} />
  );
}

export function Recorte() {
  return (
    <LaviniFrame title="Detalhe da mesa de estudos" height={180} framed={false} sandbox=""
      style={{ background: 'url(/fotos/home-notebook.webp) center / cover' }}
      srcDoc={`<!doctype html><html lang="pt-BR">
        <style>body{margin:0}img{display:block;width:100%;height:100vh;object-fit:cover}</style>
        <img decoding="sync" src="/fotos/home-notebook.webp" alt="Caderno e caneta sobre a mesa de estudos">
      </html>`} />
  );
}
