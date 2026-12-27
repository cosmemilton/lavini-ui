import type { ComponentType } from 'react';
export type Ficha = {
    n: number;
    slug: string;
    nome: string;
    categoria: string;
    entrada: 'client' | 'server' | 'theme' | 'map';
    lote: string;
    proposito: string;
    ideia: string;
};
export type Prop = {
    nome: string;
    tipo: string;
    padrao?: string;
    descricao: string;
    obrigatoria?: boolean;
};
export type Exemplo = {
    titulo: string;
    nota?: string;
    /** Largura do palco: curta 420px, média 720px, cheia 100%. */
    largura?: 'curta' | 'media' | 'cheia';
    render: ComponentType;
    /** Código de uso, quando a cena viva só ilustra (ex.: ThemeScript, que mora no head). Constante com template string. */
    codigo?: string;
};
export type Demonstracao = {
    props: Prop[];
    exemplos: Exemplo[];
    Miniatura: ComponentType;
};
