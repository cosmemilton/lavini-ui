import type { Exemplo, Prop } from '@catalogo/tipos';
import { LaviniCarousel } from './carousel';

export const props: Prop[] = [
  { nome: 'items', tipo: 'LaviniCarouselItem[]', descricao: 'Cada destaque recebe id e, opcionalmente, media, eyebrow, title, description, content e action.' },
  { nome: 'variant', tipo: "'card' | 'bleed'", padrao: "'card'", descricao: 'Foto embutida ou preenchendo o cartão.' },
  { nome: 'height', tipo: 'string | number', descricao: 'Altura mínima, preservando textos maiores.' },
  { nome: 'mediaPadding', tipo: 'string | number', descricao: 'Recuo interno da mídia.' },
  { nome: 'index / defaultIndex', tipo: 'number', padrao: '0', descricao: 'Posição controlada ou inicial.' },
  { nome: 'onIndexChange', tipo: '(index: number) => void', descricao: 'Recebe a nova posição.' },
  { nome: 'autoPlay', tipo: 'boolean', padrao: 'false', descricao: 'Avanço automático com controle para pausar.' },
  { nome: 'interval', tipo: 'number', padrao: '6000', descricao: 'Tempo entre avanços em milissegundos.' },
  { nome: 'showControls / showDots', tipo: 'boolean', padrao: 'true', descricao: 'Exibe setas e marcadores.' },
  { nome: 'previousLabel / nextLabel / playLabel / pauseLabel', tipo: 'string', descricao: 'Nomes acessíveis dos controles.' },
  { nome: 'slideLabel', tipo: '(index: number, total: number) => string', descricao: 'Nome de cada posição.' },
  { nome: 'emptyMessage', tipo: 'ReactNode', descricao: 'Mensagem para lista vazia.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Na capa do jornal', nota: 'Use as setas ou deslize sobre a foto.', largura: 'media', render: Capa },
  { titulo: 'Agenda da semana', largura: 'media', render: Agenda },
];

export function Miniatura() {
  return (
    <LaviniCarousel variant="bleed" height="7.2rem" items={[
      { id: 'cidade', title: 'Luzes da cidade', media: <img src="/fotos/home-city.webp" alt="" /> },
      { id: 'leituras', title: 'Leituras', media: <img src="/fotos/login-study.webp" alt="" /> },
      { id: 'gato', title: 'Vida de gato', media: <img src="/fotos/home-cat.webp" alt="" /> },
    ]} />
  );
}

export function Capa() {
  return (
    <LaviniCarousel variant="bleed" height="17rem" items={[
      { id: 'cidade', eyebrow: 'Geografia', title: <>A cidade ao <em>entardecer</em></>,
        media: <img src="/fotos/home-city.webp" alt="Pôr do sol no bairro" /> },
      { id: 'estudo', eyebrow: 'Literatura', title: 'À janela da biblioteca',
        media: <img src="/fotos/login-study.webp" alt="Livros e flores" /> },
      { id: 'gato', eyebrow: 'Biologia', title: 'Por que os gatos ronronam?',
        media: <img src="/fotos/home-cat.webp" alt="Gato na manta lilás" /> },
    ]} />
  );
}

export function Agenda() {
  return (
    <LaviniCarousel aria-label="Agenda da semana" items={[
      { id: 'leitura', eyebrow: 'Segunda', title: 'Clube de leitura', description: 'Às 15h, na biblioteca. Traga um conto para ler em voz alta.',
        media: <img src="/fotos/login-study.webp" alt="Livros na janela" /> },
      { id: 'jornal', eyebrow: 'Terça', title: 'Oficina de escrita', description: 'Às 10h, na sala de redação do jornal da turma.',
        media: <img src="/fotos/home-notebook.webp" alt="Caneta e caderno" /> },
      { id: 'foto', eyebrow: 'Sexta', title: 'Saída fotográfica', description: 'Às 16h, no pátio. Vamos fotografar as cores do bairro.',
        media: <img src="/fotos/home-city.webp" alt="Cidade ao pôr do sol" /> },
    ]} />
  );
}
