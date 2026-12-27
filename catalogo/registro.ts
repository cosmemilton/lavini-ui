import dados from './fichas.json';
import type { Demonstracao, Ficha } from './tipos';

export const fichas = dados as Ficha[];

const demos = import.meta.glob<Demonstracao>('../src/components/*/*.demo.tsx');
const fontes = import.meta.glob<string>('../src/components/*/*.demo.tsx', { query: '?raw', import: 'default' });

const caminho = (slug: string) => `../src/components/${slug}/${slug}.demo.tsx`;

export const pronto = (slug: string) => caminho(slug) in demos;

export function carregarDemonstracao(slug: string): Promise<Demonstracao> {
  const carregar = demos[caminho(slug)];
  return carregar ? carregar() : Promise.reject(new Error(`Sem demonstração: ${slug}`));
}

export async function carregarFonte(slug: string): Promise<string> {
  return (await fontes[caminho(slug)]?.()) ?? '';
}

/** O CSS dos componentes chega junto, em `virtual:lavini.css`. Folha com erro de sintaxe fica de fora e aparece aqui. */
export function folhasComErro(): string[] {
  const aviso = getComputedStyle(document.documentElement).getPropertyValue('--lavini-folhas-com-erro').trim().slice(1, -1);
  return aviso ? aviso.split(' | ') : [];
}

export const entradaDe = (slug: string) => fichas.find((ficha) => ficha.slug === slug)?.entrada;
