import type { Exemplo, Prop } from '@catalogo/tipos';
import { BookOpen, Rows3, List, AlignJustify } from 'lucide-react';
import { LaviniButton } from '../button';
import { LaviniThemeToggle } from '../theme-toggle';
import { LaviniCard } from '../card';
import { LaviniGridContainer } from '../grid-container';
import { LaviniForm } from '../form';
import { LaviniInput } from '../input';
import { LaviniSelect } from '../select';
import { LaviniStack } from '../stack';
import { LaviniTable } from '../table';
import { LaviniText } from '../text';
import { LaviniPageHeader } from '../page-header';
import { LaviniThemeScope } from '../theme-scope';
import { LaviniThemeProvider, useLaviniTheme } from './theme-provider';

export const props: Prop[] = [
  { nome: 'themeName / defaultThemeName', tipo: 'string', padrao: "'light'", descricao: 'Escolha controlada ou inicial. Aceita light, dark, system e paletas registradas. Com scoped, a inicial vem do tema em volta.' },
  { nome: 'density / defaultDensity', tipo: "'comfortable' | 'compact' | 'dense'", padrao: "'comfortable'", descricao: 'Altera altura dos controles, espaçamento e tamanho de texto.' },
  { nome: 'storageKey', tipo: 'string | false', padrao: "'lavini-theme'", descricao: 'Chave de persistência no navegador. Use false para desligar.' },
  { nome: 'customThemes', tipo: 'LaviniThemeConfig[] | LaviniThemeRegistry', descricao: 'Paletas com nome, rótulo, base e substituições de tokens --lavini-.' },
  { nome: 'scoped', tipo: 'boolean', padrao: 'false', descricao: 'Aplica atributos em uma div local em vez do documento, sem persistência por padrão.' },
  { nome: 'skin / chrome / defaultChrome', tipo: 'string', descricao: 'Nomes para estilização com data-lavini-skin e data-lavini-chrome. Chrome também pode ser salvo.' },
  { nome: 'onThemeChange / onDensityChange / onChromeChange', tipo: '(value: string) => void', descricao: 'Recebe escolhas feitas por useLaviniTheme.' },
];

export const exemplos: Exemplo[] = [
  { titulo: 'Experimente a luz e o espaço entre os elementos', largura: 'media', render: Jornal },
  { titulo: 'Paleta do clube, apenas nesta seção', largura: 'curta', render: Clube },
  { titulo: 'Três densidades: o mesmo pedido em cada nível', largura: 'cheia', render: CompararDensidades,
    nota: 'Mesmos componentes e dados. Apenas a density do escopo muda; no celular os alvos de toque continuam confortáveis.' },
];

function Capa({ mini = false }: { mini?: boolean }) {
  const { density, setDensity } = useLaviniTheme();
  const next = density === 'comfortable' ? 'compact' : density === 'compact' ? 'dense' : 'comfortable';
  const label = next === 'comfortable' ? 'Confortável' : next === 'compact' ? 'Compacto' : 'Denso';
  return (
    <article className="lavini-theme-provider-news" data-mini={mini || undefined}>
      <header>
        <BookOpen aria-hidden="true" strokeWidth={1.75} />
        <strong>Jornal da escola</strong>
        {!mini && (
          <LaviniButton variant="ghost" size="sm" iconOnly aria-label={'Alterar densidade para ' + label} title={label} icon={next === 'comfortable' ? <Rows3 /> : next === 'compact' ? <List /> : <AlignJustify />}
            onClick={() => setDensity(next)} />
        )}
        <LaviniThemeToggle presentation="compact" themes={['light', 'dark']} />
      </header>
      <div>
        <img src="/fotos/home-cat.webp" alt="Gato descansando ao sol" />
        <section>
          <span className="lavini-kicker">Ciências</span>
          <h3>Por que os gatos <em>ronronam?</em></h3>
          {!mini && <p>O que os miados e as vibrações nos contam sobre os felinos.</p>}
        </section>
      </div>
    </article>
  );
}

export function Jornal() {
  return <LaviniThemeProvider scoped><Capa /></LaviniThemeProvider>;
}

export function Clube() {
  return (
    <LaviniThemeProvider scoped defaultThemeName="clube" customThemes={{
      clube: { label: 'Clube', base: 'dark', tokens: { '--lavini-plum': 'var(--lavini-warning-ink)' } },
    }}>
      <div className="lavini-theme-provider-club">
        <span className="lavini-kicker">Clube de leitura</span>
        <LaviniThemeToggle presentation="compact" themes={['dark', 'clube']} />
      </div>
    </LaviniThemeProvider>
  );
}

export function Miniatura() {
  return <LaviniThemeProvider scoped><Capa mini /></LaviniThemeProvider>;
}
export function CompararDensidades() {
  const niveis = [
    { value: 'comfortable', label: 'Confortável', description: 'Aplicações e uso geral' },
    { value: 'compact', label: 'Compacto', description: 'Interfaces administrativas' },
    { value: 'dense', label: 'Denso', description: 'ERP e alta densidade de dados' },
  ] as const;
  const pagamentos = [{ value: 'pix', label: 'Pix' }, { value: 'cartao', label: 'Cartão' }];
  return (
    <LaviniGridContainer minColumnWidth="15.5rem" autoFit gap="md" aria-label="Comparação de densidades">
      {niveis.map(nivel => (
        <LaviniThemeScope key={nivel.value} density={nivel.value}>
          <LaviniStack gap="sm">
            <LaviniText as="h3" variant="title" size="md">{nivel.label}</LaviniText>
            <LaviniText variant="note">{nivel.value} · {nivel.description}</LaviniText>
            <LaviniCard>
              <LaviniStack>
                <LaviniPageHeader title="Pedido 1042" description="Venda no balcão" />
                <LaviniForm surface="plain" layout="stack" actions={<LaviniButton type="button">Salvar</LaviniButton>}>
                  <LaviniInput label="Cliente" defaultValue="Maria Silva" reserveMessage={false} />
                  <LaviniSelect label="Pagamento" options={pagamentos} defaultValue="pix" />
                </LaviniForm>
                <LaviniTable label={'Itens do pedido, ' + nivel.label}>
                  <thead><tr><th scope="col">Produto</th><th scope="col">Qtd.</th><th scope="col">Total</th></tr></thead>
                  <tbody>
                    <tr><td>Café</td><td>2</td><td>R$ 24,00</td></tr>
                    <tr><td>Pão</td><td>4</td><td>R$ 8,00</td></tr>
                    <tr><td>Leite</td><td>1</td><td>R$ 6,50</td></tr>
                  </tbody>
                </LaviniTable>
                <LaviniText tone="strong" size="sm">Total: R$ 38,50</LaviniText>
              </LaviniStack>
            </LaviniCard>
          </LaviniStack>
        </LaviniThemeScope>
      ))}
    </LaviniGridContainer>
  );
}
