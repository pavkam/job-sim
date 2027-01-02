/**
 * One ordinary job in Brazil in 2026: what the worker, the employer and the tax office settle. Amounts are reais. The app doesn't use it
 * yet, see BRAZIL.missing. docs/research/tax_reductions.md explains the rules.
 */
import { amountOf, billOf, type Pending, type Read, type Slice } from './slices.ts';

export const BRAZIL_SOURCES = {
  inss: {
    title: 'Tabela de contribuição mensal, from January 2026',
    url: 'https://www.gov.br/inss/pt-br/direitos-e-deveres/inscricao-e-contribuicao/tabela-de-contribuicao-mensal/',
    place: 'Table 1 for employees, and note 3 on thirteenth pay',
    read: '2027-01-02',
  },
  tax: {
    title: 'Tributação de 2026',
    url: 'https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/tabelas/2026',
    place: 'Monthly and annual rates, simplified deductions and both reductions',
    read: '2027-01-02',
  },
  thirteenth: {
    title: 'Receita Federal, Perguntas e Respostas IRPF 2026',
    url: 'https://www.gov.br/receitafederal/pt-br/centrais-de-conteudo/publicacoes/perguntas-e-respostas/dirpf/p-r-irpf-2026-v1-00-2026-04-23.pdf#page=170',
    place: 'Question 332, notes 1 and 2, separate taxation and the more favourable deduction',
    read: '2027-01-02',
  },
  reductions: {
    title: 'Law 15,270 of 2025',
    url: 'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/l15270.htm',
    place: 'Law 9,250 as changed, arts. 3-A (with § 3 on thirteenth pay), 10 and 11-A',
    read: '2027-01-02',
  },
  example: {
    title: 'Exemplos de aplicação da Lei 15.270/2025',
    url: 'https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/tabelas/exemplos-de-aplicacao-da-lei-15-270-2025',
    place: 'Example 4',
    read: '2027-01-02',
  },
  employer: {
    title: 'Law 8,212 of 1991',
    url: 'https://anttlegis.antt.gov.br/action/ActionDatalegis.php?acao=detalharAto&cod_menu=7145&cod_modulo=420&desItem=&desItemFim=&nomeTitulo=codigos&numeroAto=00008212&orgao=NI&seqAto=000&tipo=LEI&valorAno=1991',
    place: 'Art. 22, I and II',
    read: '2027-01-01',
  },
  risk: {
    title: 'Informativo 004, accident prevention factor',
    url: 'https://www.scge.pe.gov.br/wp-content/uploads/2020/05/2010_Informativo-004-%E2%80%93-Fator-acident%C3%A1rio-de-preven%C3%A7%C3%A3o.pdf',
    place: 'Page 1',
    read: '2027-01-01',
  },
  fund: {
    title: 'FGTS for workers',
    url: 'https://www.fgts.gov.br/Paginas/Trabalhador/saque.aspx',
    place: 'Monthly deposit',
    read: '2027-01-01',
  },
  simples: {
    title: 'Contribuição Previdenciária, Anexo IV do Simples Nacional',
    url: 'https://www.gov.br/receitafederal/pt-br/assuntos/orientacao-tributaria/cobrancas-e-intimacoes/contribuicao-previdenciaria-anexo-iv-do-simples-nacional',
    place: 'Orientações gerais',
    read: '2027-01-02',
  },
  transition: {
    title: 'Nota Orientativa S-1.3, 01.2024 (revisada)',
    url: 'https://www.gov.br/esocial/pt-br/documentacao-tecnica/manuais/nota-orientativa-s-1-3-01-2024-revisada.pdf/@@download/file',
    place: 'Section 2, a and c: 10% in 2026, no charge of art. 22 I and III on thirteenth pay',
    read: '2027-01-02',
  },
} as const satisfies Readonly<Record<string, Read>>;

export const BRAZIL: Pending = {
  active: false,
  worker: 'One employee with one ordinary job all year, no dependants and no other income',
  leavesOut: [
    'Informal and self-employed workers, domestic and public service jobs, apprentices',
    'Levies for third parties and additions of single sectors, unless the caller gives their rate',
    'Vacation supplement, pay below the minimum wage and several jobs at once',
  ],
  missing: [
    'Nominal full-time pay of formal private employees for all of 2026. IBGE publishes the earnings of private employees with a signed card only in prices of the latest quarter, and part-time jobs are in them',
    'The average exchange rate of 2026. The World Bank has none after 2025',
    'How many employees work under each payroll regime, and the average risk charge',
  ],
};

/** What each slice of a month's pay bears. Nothing above the last. */
const INSS: readonly Slice[] = [
  { from: 0, rate: 0.075 },
  { from: 1621, rate: 0.09 },
  { from: 2902.84, rate: 0.12 },
  { from: 4354.27, rate: 0.14 },
  { from: 8475.55, rate: 0 },
];
/** The contribution of the worker for one month. Thirteenth pay is a payment of its own, with the same slices from the start. */
export const inssOf = (payment: number): number => billOf(INSS, amountOf(payment, 'Pay'));

interface Band {
  readonly from: number;
  readonly rate: number;
  /** The published amount to take off, rounded to cents by the tax office. */
  readonly less: number;
}
interface Schedule {
  readonly bands: readonly Band[];
  readonly free: { readonly upTo: number; readonly most: number };
  readonly fades: { readonly upTo: number; readonly start: number; readonly slope: number };
}
const MONTH: Schedule = {
  bands: [
    { from: 0, rate: 0, less: 0 },
    { from: 2428.8, rate: 0.075, less: 182.16 },
    { from: 2826.65, rate: 0.15, less: 394.16 },
    { from: 3751.05, rate: 0.225, less: 675.49 },
    { from: 4664.68, rate: 0.275, less: 908.73 },
  ],
  free: { upTo: 5000, most: 312.89 },
  fades: { upTo: 7350, start: 978.62, slope: 0.133145 },
};
const YEAR: Schedule = {
  bands: [
    { from: 0, rate: 0, less: 0 },
    { from: 29_145.6, rate: 0.075, less: 2185.92 },
    { from: 33_919.8, rate: 0.15, less: 4729.91 },
    { from: 45_012.6, rate: 0.225, less: 8105.85 },
    { from: 55_976.16, rate: 0.275, less: 10_904.66 },
  ],
  free: { upTo: 60_000, most: 2694.15 },
  fades: { upTo: 88_200, start: 8429.73, slope: 0.095575 },
};
const SIMPLE_MONTH = 607.2;
const SIMPLE_YEAR = { share: 0.2, most: 17_640 };

export interface TaxBill {
  readonly deducted: number;
  /** By the ordinary bands. */
  readonly ordinary: number;
  /** What the law of 2025 takes off again. */
  readonly reduction: number;
  readonly tax: number;
}
/** The reduction looks at income before the deduction, the bands at income after it. */
function settled(income: number, deducted: number, by: Schedule): TaxBill {
  const base = Math.max(0, income - deducted);
  const band = by.bands.findLast(({ from }) => base > from) ?? by.bands[0]!;
  const ordinary = Math.max(0, base * band.rate - band.less);
  const offered =
    income <= by.free.upTo
      ? by.free.most
      : income <= by.fades.upTo
        ? by.fades.start - by.fades.slope * income
        : 0;
  const reduction = Math.min(ordinary, Math.max(0, offered));
  return { deducted, ordinary, reduction, tax: ordinary - reduction };
}

/** Withheld from one month's pay. `contribution` is what the worker may deduct, so that an example can bring its own. */
export const withheldIn = (pay: number, contribution = inssOf(pay)): TaxBill =>
  settled(
    amountOf(pay, 'Pay'),
    Math.min(pay, Math.max(amountOf(contribution, 'Contribution'), SIMPLE_MONTH)),
    MONTH,
  );

/** The liability for the year on income in the annual adjustment. Thirteenth pay never goes in here. */
export const annualTax = (income: number, contributions: number): TaxBill =>
  settled(
    amountOf(income, 'Income'),
    Math.min(
      income,
      Math.max(
        amountOf(contributions, 'Contributions'),
        Math.min(SIMPLE_YEAR.share * income, SIMPLE_YEAR.most),
      ),
    ),
    YEAR,
  );

/** Receita, question 332. Apply the better monthly deduction to this payment
 * alone, then the reduction in art. 3-A § 3. Neither amount enters the annual adjustment. */
export function thirteenthPay(pay: number): { readonly inss: number; readonly tax: TaxBill } {
  const inss = inssOf(pay);
  return { inss, tax: withheldIn(pay, inss) };
}

/** How the employer settles its contribution on pay. */
export type Regime =
  /** Art. 22 of Law 8,212 in full. */
  | 'ordinary'
  /** Small firms in services of Annex IV, which settle it as all others do. */
  | 'simples_annex_iv'
  /** Other small firms: it is inside one payment on turnover, so nothing can be read off pay. */
  | 'simples_unified'
  /** Firms that go back from a tax on turnover to one on pay. */
  | 'transition';
const ON_PAY = { ordinary: 0.2, simples_annex_iv: 0.2, transition: 0.1 } as const;
const RISKS = [0.01, 0.02, 0.03] as const;
const FACTOR = { low: 0.5, high: 2 };
const FUND = 0.08;

export interface EmployerCase {
  readonly regime: Regime;
  /** The charge for accidents by kind of business, before the record of the firm. */
  readonly risk: (typeof RISKS)[number];
  /** The record of the firm, 0.5 to 2. */
  readonly factor: number;
  /** Levies for third parties as a share of pay. They differ by sector, so there is no default. */
  readonly thirdParties?: number;
  readonly thirteenth?: boolean;
}
export interface EmployerBill {
  /** What goes to social security. */
  readonly toState: number;
  /** What goes to third parties. Undefined where nobody said, and then it is missing from the cost. */
  readonly toThirdParties: number | undefined;
  /** Paid into the worker's own account. Never a receipt of the state. */
  readonly toWorkerFund: number;
}
/** What the employer owes on one payment. There is no ceiling. Undefined where the charge doesn't depend on pay. */
export function employerOn(pay: number, one: EmployerCase): EmployerBill | undefined {
  amountOf(pay, 'Pay');
  if (!RISKS.includes(one.risk)) {
    throw new Error('The risk charge is 1%, 2% or 3%');
  }
  if (!(one.factor >= FACTOR.low && one.factor <= FACTOR.high)) {
    throw new Error('The accident factor lies between 0.5 and 2');
  }
  if (one.regime === 'simples_unified') {
    return undefined;
  }
  // In the transition the 20% of art. 22 I, and its part of 2026, isn't due on thirteenth pay. The risk charge of art. 22 II is.
  const ordinary = one.regime === 'transition' && one.thirteenth ? 0 : ON_PAY[one.regime];
  return {
    toState: pay * (ordinary + one.risk * one.factor),
    toThirdParties:
      one.thirdParties === undefined ? undefined : pay * amountOf(one.thirdParties, 'The levy'),
    toWorkerFund: pay * FUND,
  };
}
