// How long a company may set an old loss against later profit, and against what share of a year's profit. Read in the laws and at the tax offices.
// Run: node scripts/data/company_losses.mjs (RESUME=1 reuses the downloads in data/raw/company_losses)
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { quote, readTable } from './lib/csv.mjs';
import { pdfText, quoteFrom } from './lib/pdf.mjs';

const READ = '2026-12-30';
const WHO = 'researcher-2';
const RAW = 'data/raw/company_losses/';
mkdirSync(RAW, { recursive: true });
const fetchTo = (url, file) => {
  if (!(process.env.RESUME === '1' && existsSync(RAW + file))) {
    execFileSync('curl', ['-sS', '-L', '--fail', '--max-time', '180', '-A', 'Mozilla/5.0 (data research)', '-o', RAW + file, url]);
  }
  return RAW + file;
};
const textOf = (path) => {
  const raw = readFileSync(path);
  return raw.subarray(0, 4).toString() === '%PDF' ? pdfText(path) : raw.toString('utf8').replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]*>/g, ' ').replace(/&nbsp;|&#160;/g, ' ').replace(/&#?[a-z0-9]+;/g, ' ');
};
// Where the law of a country says one thing only by saying nothing (no end, no limit), the record is ours and marked so.
// years: 0 is no end. end and share: the words of the source, all are checked. alsoIn: words of a second page behind the note.
// The rule is the general one: for a company that is neither small nor among the largest.
const LAWS = {
  USA: { years: 0, share: 0.8, year: 2026, end: 'shall be a net operating loss carryover to each taxable year following the taxable year of the loss', cap: '80 percent of the excess', title: '26 U.S. Code 172, net operating loss deduction', publisher: 'Legal Information Institute, Cornell Law School', url: 'https://www.law.cornell.edu/uscode/text/26/172', note: 'For losses since 2018' },
  DEU: { years: 0, share: 0.7, year: 2026, end: 'sind in den folgenden Veranlagungszeitr', silentEnd: true, cap: 'bis zu 70 Prozent des 1 Million Euro', title: 'Einkommensteuergesetz, § 10d Verlustabzug', publisher: 'Federal Ministry of Justice, Germany', url: 'https://www.gesetze-im-internet.de/estg/__10d.html', note: 'The first million euros of profit in full. For the tax on companies. The local trade tax stops at 60%', alsoIn: [['DEUtrade', 'https://www.gesetze-im-internet.de/gewstg/__10a.html', 'bis zu 60 Prozent'], ['DEUcompanies', 'https://www.gesetze-im-internet.de/kstg_1977/__8.html', 'bestimmt sich nach den Vorschriften des Einkommensteuergesetzes']] },
  GBR: { years: 0, share: 0.5, year: 2026, end: 'it will be carried forward to be set off against the profit for future periods', silentEnd: true, cap: 'plus 50% of remaining trading profits after deduction of the allowance', title: 'Corporation Tax: calculating and claiming a loss', publisher: 'HM Revenue and Customs', url: 'https://www.gov.uk/guidance/corporation-tax-calculating-and-claiming-a-loss', note: 'The first 5 million pounds of profit in full' },
  FRA: { years: 0, share: 0.5, year: 2026, end: 'peut être reporté sans limitation de durée', cap: 'majoré d\'un montant de 50 % du bénéfice imposable', title: 'Bulletin officiel des finances publiques, report en avant des déficits', publisher: 'Direction générale des Finances publiques', url: 'https://bofip.impots.gouv.fr/bofip/2103-PGP.html', note: 'The first million euros of profit in full' },
  ITA: { years: 0, share: 0.8, year: 2011, end: 'è venuto meno il limite temporale quinquennale', cap: 'in misura non superiore all’ottanta per cento del reddito imponibile', title: 'Circolare 53/E of 6 December 2011 on the carrying forward of losses', publisher: 'Agenzia delle Entrate', url: 'https://www.agenziaentrate.gov.it/portale/documents/20143/299711/Circolare+53+del+06+12+2011_Cir53e+del+6+12+11.pdf/59b7f541-ec2a-cd71-22da-65994321e32c', note: 'Losses of the first three years of a company have a rule of their own' },
  ESP: { years: 0, share: 0.7, year: 2026, end: 'Unlimited compensation over time is therefore permitted', cap: 'subject to a limit of 70 per cent of the taxable base', title: 'Offsetting negative tax bases', publisher: 'Agencia Tributaria', url: 'https://sede.agenciatributaria.gob.es/Sede/en_gb/impuesto-sobre-sociedades/que-base-imponible-se-determina-sociedades/compensacion-bases-imponibles-negativas.html', note: 'With sales of 20 million euros or more it is 50%, with 60 million or more 25% (Ley 27/2014, additional provision 15)', alsoIn: [['ESPlaw', 'https://www.boe.es/buscar/act.php?id=BOE-A-2014-12328', 'El 25 por ciento, cuando en los referidos 12 meses el importe neto de la cifra de negocios sea al menos de 60 millones de euros']] },
  NLD: { years: 0, share: 0.5, year: 2026, end: 'onbeperkt voorwaarts verrekenbaar', cap: 'Van de resterende winst mag u 50% gebruiken voor verliesverrekening', title: 'Verrekenen van verliezen, vennootschapsbelasting', publisher: 'Belastingdienst', url: 'https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/zakelijk/winst/vennootschapsbelasting/verrekenen_van_verliezen', note: 'The first million euros of profit in full' },
  POL: { years: 5, share: 1, year: 2026, end: 'pięciu latach podatkowych', cap: 'nie może przekroczyć 50% wysokości tej straty', silentShare: true, title: 'Corporate income tax act, article 7', publisher: 'LexLege, text of the act', url: 'https://lexlege.pl/ustawa-o-podatku-dochodowym-od-osob-prawnych/art-7/', note: 'The limit is on the loss, not on the profit: at most half of a loss in one year, or once up to 5 million zloty' },
  ROU: { years: 5, share: 0.7, year: 2024, end: 'în următorii 5 ani consecutivi', cap: 'în limita a 70% inclusiv', title: 'Emergency ordinance 115/2023, article 31 of the tax code', publisher: 'Agenția Națională de Administrare Fiscală', url: 'https://static.anaf.ro/static/10/Anaf/legislatie/OUG_115_2023.pdf', note: 'For losses since 2024' },
  SWE: { years: 0, share: 1, year: 2026, end: 'Underskottet rullas vidare så länge aktiebolaget finns kvar', cap: 'Normalt ska ett års underskott av näringsverksamhet i sin helhet dras av följande år', title: 'Underskott i aktiebolag', publisher: 'Skatteverket', url: 'https://www.skatteverket.se/underskottaktiebolag', note: 'Limits when the owner changes' },
  TUR: { years: 5, share: 1, year: 2026, end: 'Beş yıldan fazla nakledilmemek şartıyla geçmiş yılların beyannamelerinde yer alan zararlar', silentShare: true, title: 'Corporate tax law 5520, article 9', publisher: 'Mevzuat Bilgi Sistemi, Republic of Türkiye', url: 'https://www.mevzuat.gov.tr/mevzuatmetin/1.5.5520.pdf', note: '' },
  CHN: { years: 5, share: 1, year: 2018, end: 'the carry-forward period shall not exceed a maximum of five years', silentShare: true, title: 'Enterprise income tax law, article 18, as amended on 29 December 2018', publisher: 'State Taxation Administration, China', url: 'https://fgk.chinatax.gov.cn/eng/c102962/c102967/c102997/c103003/c5245840/content.html', note: '' },
  JPN: { years: 10, share: 0.5, year: 2026, end: '確定申告書を提出する法人の各事業年度開始の日前10年', cap: '平成30年4月1日から開始事業年度：100分の50', title: 'Tax answer 5762, carrying losses forward', publisher: 'National Tax Agency, Japan', url: 'https://www.nta.go.jp/taxes/shiraberu/taxanswer/hojin/5762.htm', note: 'Small companies up to their whole profit' },
  KOR: { years: 15, share: 0.8, year: 2025, end: 'within 15 years before the start date of the current business year', cap: 'shall be 80/100 of the income for each business year', title: 'Corporate tax act, article 13', publisher: 'Korea Legislation Research Institute', url: 'https://elaw.klri.re.kr/eng_service/lawViewContent.do?hseq=69803', note: 'Small and medium companies up to their whole profit' },
  BRA: { years: 0, share: 0.3, year: 2020, end: 'poderão ser compensados independentemente de qualquer prazo', cap: 'o limite de 30% (trinta por cento) do lucro líquido ajustado', title: 'Questions and answers for companies, chapter 10, edition of 2020', publisher: 'Receita Federal', url: 'https://www.gov.br/receitafederal/pt-br/assuntos/orientacao-tributaria/declaracoes-e-demonstrativos/ecf/perguntas-e-respostas-pessoa-juridica-2020-arquivos/capitulo-x-compensacao-de-prejuizos-2020.pdf', note: 'Farms are free of the limit' },
  ZAF: { years: 0, share: 0.8, year: 2024, end: 'Any unutilised portion of the assessed loss may be carried forward to a subsequent year of assessment', silentEnd: true, cap: 'the higher of R1 million and 80% of the amount of taxable income', title: 'Binding general ruling 73 on assessed losses', publisher: 'South African Revenue Service', url: 'https://www.sars.gov.za/legal-intr-r-bgr-73-meaning-of-taxable-income-for-purposes-of-setting-off-the-balance-of-an-assessed-loss-by-a-company', note: 'The first million rand of profit in full' },
  PHL: { years: 3, share: 1, year: 2021, end: 'shall be carried over as a deduction from gross income for the next three (3) consecutive taxable years', silentShare: true, title: 'Tax reform act of 1997, section 34(D)(3)', publisher: 'The Lawphil Project', url: 'https://lawphil.net/statutes/repacts/ra1997/ra_8424_1997.html', note: 'The reform of 2021 writes section 34 anew and leaves the part on losses as it was', alsoIn: [['PHLreform', 'https://lawphil.net/statutes/repacts/ra2021/ra_11534_2021.html', '(D) Losses. - x x x']] },
};
// The second source writes years times share as one number, and 25 to 100 for a share without an end.
const TABLE = 'https://raw.githubusercontent.com/TaxFoundation/international-tax-competitiveness-index/master/source_data/index_data_2026.csv';
const second = new Map(readTable(fetchTo(TABLE, 'second.csv')).map((r) => [r.ISO_3, Number(r.loss_carryforward)]));
const facts = [];
const checks = [];
const sources = [];
const differ = [];
for (const [iso, { years, share, year, end, cap, silentEnd, silentShare, title, publisher, url, note, alsoIn = [] }] of Object.entries(LAWS)) {
  const text = textOf(fetchTo(url, iso));
  [end, cap].filter(Boolean).forEach((w) => quoteFrom(text, iso, w));
  alsoIn.forEach(([file, address, words]) => quoteFrom(textOf(fetchTo(address, file)), file, words));
  const id = 'company_losses_' + iso.toLowerCase();
  const add = (indicator, category, value, unit, words, silent) => facts.push([iso, indicator, category, value, unit, year, id, '"' + words + '"', silent ? 'estimated' : 'measured', silent ? 'm_loss_law_silent' : '', note]);
  add('company_loss_ends', years > 0 ? 'yes' : 'no', 1, 'share', end, silentEnd);
  if (years > 0) {
    add('company_loss_years', '', years, 'years', end, false);
  }
  add('company_loss_share', '', share, 'share', cap ?? end, silentShare);
  sources.push([id, title, publisher, url, READ, 'quoted for figures']);
  const code = second.get(iso);
  for (const f of facts.filter((x) => x[0] === iso)) {
    if (code === undefined) {
      checks.push([iso, f[1], f[2], 'source_reread', '', '', '', 'no_second_source', WHO, READ, 'Read in the source itself. The table that we check against has only members of the OECD', '', '']);
      continue;
    }
    const ours = years > 0 ? years * share : 100 * share;
    const fits = Math.abs(code - ours) < 0.01;
    if (!fits) {
      differ.push(iso + ' ' + ours + '/' + code);
    }
    const why = { ESP: 'It takes the share for companies with sales of 60 million euros or more, 25%', POL: 'Its 2.5 is five years times the half that the law puts on the loss, not on the profit' }[iso];
    if (!fits && !why) {
      throw new Error(iso + ': ours ' + ours + ', second source ' + code);
    }
    checks.push([iso, f[1], f[2], 'second_source', 'company_losses_table', code, '', fits ? 'agrees' : 'differs_explained', WHO, READ, 'The table writes ' + (years > 0 ? 'years times share' : 'the share in percent, for losses without an end') + '. ' + (fits ? 'Ours gives the same' : why), 2026, ours]);
  }
}
sources.push(['company_losses_table', 'International Tax Competitiveness Index 2026, source data', 'Tax Foundation', TABLE, READ, 'quoted for figures']);
const method = ['m_loss_law_silent', 'What the law leaves unsaid', 'The law names a number of years but no share of the profit, or it carries a loss on to later years without naming a last one. We read that as no limit. It is our reading of the text, not a sentence in it.', '', ''];
const csv = (list) => list.map((r) => r.map((x) => quote(String(x))).join(',')).join('\n') + '\n';
writeFileSync('data/facts/economy_company_losses.csv', csv([['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'], ...facts]));
writeFileSync('data/checks/economy_company_losses.csv', csv([['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note', 'second_year', 'compared_value'], ...checks]));
writeFileSync('data/methods/company_losses.csv', csv([['method_id', 'title', 'explanation', 'formula', 'inputs'], method]));
writeFileSync('data/sources/company_losses.csv', csv([['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'], ...sources]));
console.log(Object.keys(LAWS).length, 'countries,', facts.length, 'records. Differ:', differ.join(', '));
