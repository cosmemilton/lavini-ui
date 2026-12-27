import type { ReactNode } from 'react';
import { LaviniArticleLayout, LaviniCodeBlock } from 'lavini-ui/client';
import { LaviniBox } from 'lavini-ui/server';

export type Secao = { id: string; titulo: string; };
export function Leitura({ nome, title, lead, badges, beforeContent, secoes, children }: {
  nome: string; title: ReactNode; lead?: ReactNode; badges?: ReactNode; beforeContent?: ReactNode; secoes: Secao[]; children: ReactNode;
}) {
  return <LaviniArticleLayout breadcrumbs={[{ href: '#/', label: 'Componentes' }, { label: nome }]}
    sections={secoes.map(({ id, titulo }) => ({ id, title: titulo }))} title={title}
    longTitle={nome.length >= 15} lead={lead} badges={badges} beforeContent={beforeContent}>{children}</LaviniArticleLayout>;
}

export function Codigo({ texto, linha, embedded }: { texto: string; linha?: boolean; embedded?: boolean }) {
  return <LaviniBox marginBlock={embedded ? 0 : '1.1rem'}>
    <LaviniCodeBlock code={texto} language="tsx" layout="side" compact={linha} wrap showLanguage={false} selectOnCopyError copyErrorLabel="Use a opção Copiar do dispositivo."
      copyLabel={linha ? 'Copiar importação' : 'Copiar código'} copyButtonProps={{ title: 'Copiar' }} />
  </LaviniBox>;
}
