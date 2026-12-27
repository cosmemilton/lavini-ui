import { Fragment } from 'react';

/** Permite a quebra entre as palavras sem alterar a grafia ao copiar o nome. */
export function Nome({ nome }: { nome: string }) {
  return nome.split(/(?=[A-Z][a-z])/).map((parte, i) =>
    <Fragment key={i}>{i > 0 && <wbr />}{parte}</Fragment>);
}
