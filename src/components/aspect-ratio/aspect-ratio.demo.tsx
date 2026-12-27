import type { Exemplo, Prop } from '@catalogo/tipos';
import { Image } from 'lucide-react';
import { LaviniIcon } from '../icon';
import { LaviniText } from '../text';
import { LaviniAspectRatio } from './aspect-ratio';

export const props: Prop[] = [
  { nome: 'ratio', tipo: 'number', padrao: '16 / 9', descricao: 'Razão entre largura e altura, como 4 / 3.' },
  { nome: 'center', tipo: 'boolean', padrao: 'false', descricao: 'Centraliza o conteúdo nos dois eixos.' },
  { nome: 'radius', tipo: 'Radius | string | number', padrao: 'photo', descricao: 'Raio de tema ou medida em CSS.' },
  { nome: 'surface', tipo: 'none | glass | tint | deep', padrao: 'none', descricao: 'Fundo visível enquanto a mídia carrega.' },
  { nome: 'label', tipo: 'ReactNode', descricao: 'Etiqueta de identificação no canto da foto.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Folha de contato', nota: 'Quatro recortes para o ensaio fotográfico do jornal.', largura: 'cheia', render: Contato },
  { titulo: 'À espera da capa', largura: 'curta', render: Capa },
];

export function Miniatura() {
  return (
    <div className="lavini-aspect-ratio-proof" style={{ width: 280 }}>
      <LaviniAspectRatio ratio={16 / 9} label="16:9">
        <img src="/fotos/home-city.webp" alt="Pôr do sol sobre a cidade" />
      </LaviniAspectRatio>
    </div>
  );
}

export function Contato() {
  const provas = [
    { corte: '1:1', formato: 1, foto: 'home-cat', nome: 'Gato deitado ao sol' },
    { corte: '4:3', formato: 4 / 3, foto: 'login-study', nome: 'Flores à janela' },
    { corte: '16:9', formato: 16 / 9, foto: 'home-notebook', nome: 'Caderno do jornal' },
    { corte: '21:9', formato: 21 / 9, foto: 'home-city', nome: 'Bairro no fim da tarde' },
  ];
  return (
    <div className="lavini-aspect-ratio-strip">
      {provas.map(({ corte, formato, foto, nome }) => (
        <div key={corte} className="lavini-aspect-ratio-proof" style={{ flexGrow: formato }}>
          <LaviniAspectRatio ratio={formato} label={corte} surface="tint">
            <img decoding="sync" fetchPriority="high" src={`/fotos/${foto}.webp`} alt={nome} />
          </LaviniAspectRatio>
        </div>
      ))}
    </div>
  );
}

export function Capa() {
  return (
    <LaviniAspectRatio ratio={21 / 9} surface="deep" radius="card" center label="21:9">
      <div style={{ textAlign: 'center' }}>
        <LaviniIcon size={30} color="var(--lavini-ink-on-plum-soft)"><Image /></LaviniIcon>
        <LaviniText variant="title" tone="onPlum">Capa do jornal</LaviniText>
      </div>
    </LaviniAspectRatio>
  );
}
