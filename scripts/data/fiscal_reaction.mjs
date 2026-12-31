// States that cut back when debt rises: the fiscal reaction function (Bohn 1998), one rule for every country without a threshold.
// (1) The response of the primary balance to public debt, from Mendoza and Ostry (2008, 56 countries) and Checherita-Westphal and Zdarek
//     (ECB WP 2036, euro area 1970-2013, also over the crisis), checked in their text.
// (2) How much of the improvement came from taxes rather than spending: Eurostat government finance (gov_10a_main), ten EU states that
//     consolidated after 2009, revenue and spending without interest as shares of GDP, 2009 against 2014.
// Writes data/effects/fiscal_reaction.csv, data/sources/fiscal_reaction.csv and data/methods/fiscal_reaction.csv, and the method's formula
// in data/formulas/methods.csv. RESUME=1 reuses data/raw/fiscal. Downloads are parsed, never executed. Needs pdftotext.
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { quote } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, save, writeFileSync } from './lib/tables.mjs';

const READ = '2026-12-29';
const UA = 'Mozilla/5.0 (data research)';
const RAW = 'data/raw/fiscal/';
mkdirSync(RAW, { recursive: true });
const fetchTo = (url, file) => {
  if (!(process.env.RESUME === '1' && existsSync(RAW + file))) {
    curl(['-sS', '-L', '--fail', '--max-time', '300', '-A', UA, '-o', RAW + file, url]);
  }
  return RAW + file;
};
const text = (url, file) => execFileSync('pdftotext', ['-q', fetchTo(url, file), '-']).toString().replace(/\s+/g, ' ');
const must = (t, who, s) => {
  if (!t.includes(s)) {
    throw new Error(who + ' does not say: ' + s);
  }
  return s;
};

const mo = text('https://www.sas.upenn.edu/%7Eegme/pp/JMEprintout.pdf', 'mendoza_ostry_2008.pdf');
const MO1 = must(mo, 'Mendoza and Ostry', 'increases of 100 basis points in the debt–GDP ratio lead to an increase in the primary balance–GDP ratio of 3.8 basis points');
const MO2 = must(mo, 'Mendoza and Ostry', 'the positive response of the primary balance to debt is much weaker in emerging market countries with debt–GDP ratios in excess of 50 percent');
const MO3 = must(mo, 'Mendoza and Ostry', 'the estimate of r for emerging economies is again higher than for IC (0.041 vs. 0.022 in the LDEM and LDIC groups, respectively)');
const ecb = text('https://ecb.europa.eu/pub/pdf/scpwps/ecb.wp2036.ga.pdf', 'ecb_wp2036.pdf');
const E1 = must(ecb, 'ECB WP 2036', 'The primary balance improves by about 0.03–0.05 for every 1 percentage point increase in the debt-to-GDP ratio after controlling for other relevant factors');
const E2 = must(ecb, 'ECB WP 2036', 'the estimated FRF coefficient of interest (the response to the debt ratio) amounts to 0.034');
const E3 = must(ecb, 'ECB WP 2036', 'The FRF coefficient almost doubles over the crisis (the estimated coefficient of the interaction term between the crisis dummy and the debt ratio is 0.022, while the coefficient of the debt variable, denoting now the response before the crisis, declines to 0.029)');
const E4 = must(ecb, 'ECB WP 2036', 'while the output gap coefficient is generally positive, it is not found statistically significant');
const E5 = must(ecb, 'ECB WP 2036', 'Lagged primary balance Lagged debt Output gap Current account Election dummy Crisis dummy (2008+) Base Base A Base B m1 m2 m3 m4 m5 0.566*** [0.059] 0.034*** [0.006]');
const gh = text('https://www.sas.upenn.edu/%7Eegme/pp/w16782.pdf', 'ghosh_2013.pdf');
const G1 = must(gh, 'Ghosh et al.', 'at low levels of debt there is no, or even a slightly negative relationship between the primary balance and debt');

// Taxes against spending in ten consolidations
const GEO = ['EL', 'PT', 'IE', 'ES', 'CY', 'LV', 'LT', 'RO', 'HU', 'IT'];
const gov = JSON.parse(
  readFileSync(
    fetchTo(
      'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/gov_10a_main?format=JSON&lang=EN&unit=PC_GDP&sector=S13&na_item=TE&na_item=TR&na_item=D41PAY&' + GEO.map((g) => 'geo=' + g).join('&') + '&sinceTimePeriod=2009&untilTimePeriod=2014',
      'gov_10a_main_consolidations.json',
    ),
    'utf8',
  ),
);
const ix = gov.id.map((d) => gov.dimension[d].category.index);
const val = (sel) => gov.value[gov.id.reduce((i, d, k) => i * gov.size[k] + ix[k][sel[d] ?? Object.keys(ix[k])[0]], 0)];
const moves = GEO.map((geo) => {
  const at = (item, time) => val({ geo, time, na_item: item });
  const rev = at('TR', '2014') - at('TR', '2009');
  const spend = at('TE', '2014') - at('D41PAY', '2014') - (at('TE', '2009') - at('D41PAY', '2009'));
  if (![rev, spend].every(Number.isFinite)) {
    throw new Error('no government finance for ' + geo);
  }
  return [geo, rev, spend];
});
const meanRev = moves.reduce((s, m) => s + m[1], 0) / moves.length;
const meanSpend = moves.reduce((s, m) => s + m[2], 0) / moves.length;
const taxShare = meanRev / (meanRev - meanSpend);
const r2 = (x) => Number(x.toFixed(2));
const listed = moves.map(([g, r, s]) => g + ' ' + (r >= 0 ? '+' : '') + r.toFixed(1) + '/' + (s >= 0 ? '+' : '') + s.toFixed(1)).join(', ');

const effects = [
  ['fiscal_debt_response', 'public_debt', 'primary_balance', 'slope', 0.034, 0.02, 0.051, 'points of GDP by which taxes minus spending without interest rise in a year, per point of debt to GDP', 12, 'WLD',
    'checherita_zdarek_2017|mendoza_ostry_2008',
    'ECB WP 2036 (euro area, 1970-2013), abstract: "' + E1 + '"; section 4: "' + E2 + '"; "' + E3 + '". Mendoza and Ostry (2008), 56 countries: "' + MO1 + '"; "' + MO3 + '"',
    'medium',
    'One rule for every state, no switch at a level of debt: the higher the debt, the more the state saves each year, in slumps too, which is what makes high-debt states cut when they can least afford it. Default 0.034 (euro area, all years); 0.05 where lenders have lost trust (euro area over the crisis, IMF programmes); 0.02 for rich states with their own currency. Very high debt weakens it again ("fiscal fatigue", Ghosh et al.: "' + G1 + '"; Mendoza and Ostry: "' + MO2 + '"), which is not modelled. The cycle itself stays in state_spending_elasticity_rich and _developing: here too "' + E4 + '".'],
  ['fiscal_balance_persistence', 'primary_balance', 'primary_balance', 'share', 0.57, 0.57, 0.72, 'share of last year\'s primary balance that carries over to this year', 12, 'WLD',
    'checherita_zdarek_2017',
    'ECB WP 2036, Table 1, lagged primary balance: "' + E5 + '" (Base); 0.716 with time effects (Base A)',
    'medium',
    'States adjust gradually: about 0.43 of the gap to where debt pushes the balance is closed in a year. With 0.034 a year, debt 10 points higher ends up raising the balance by about 0.8 points of GDP.'],
  ['fiscal_tax_share', 'primary_balance', 'tax_revenue', 'share', r2(taxShare), 0, 0.9, 'share of a rise in the primary balance that comes from higher taxes; the rest is lower spending', 0, 'WLD',
    'eurostat_gov_10a_main',
    'Ours: Eurostat gov_10a_main, general government, percent of GDP, 2014 against 2009, revenue (TR) and spending without interest (TE - D41PAY) in ' + GEO.join(' ') + ': ' + listed + '; mean revenue ' + meanRev.toFixed(2) + ', mean spending ' + meanSpend.toFixed(2),
    'low',
    'About half taxes, half spending on average, but countries differ: Greece and Portugal raised taxes most, Ireland, Latvia and Lithuania cut spending. As shares of a falling GDP these understate the cuts in money; Cyprus has bank rescue costs in 2014. No study of the split was opened (IMF pages refuse programs).'],
];
const METHOD = ['m_fiscal_reaction', 'How the state reacts to its own debt',
  'Each year the state saves a little more for every point its debt stands above the level it started with: taxes rise and spending falls, together adding about 0.034 of a point of GDP per point of debt. It moves there gradually, carrying over 0.57 of last year\'s balance. About half of the saving comes from taxes. This holds for every country with one rule: high-debt states cut most because their debt is high, not because they cross a line.',
  'primary_balance_change = (1 - fiscal_balance_persistence) x (fiscal_debt_response / (1 - fiscal_balance_persistence) x (debt_ratio - debt_ratio_start) - primary_balance_gap)',
  'public_debt|fiscal_debt_response|fiscal_balance_persistence|fiscal_tax_share'];
const TEX = ['m_fiscal_reaction', '\\text{primary balance change} = (1 - \\text{fiscal balance persistence}) \\left( \\dfrac{\\text{fiscal debt response}}{1 - \\text{fiscal balance persistence}} (\\text{debt ratio} - \\text{debt ratio start}) - \\text{primary balance gap} \\right)', 'primary balance gap: how far the balance already moved'];
const SOURCES = [
  ['checherita_zdarek_2017', 'Fiscal reaction function and fiscal fatigue: evidence for the euro area. C. Checherita-Westphal and V. Zdarek, ECB Working Paper 2036 (2017)', 'European Central Bank', 'https://ecb.europa.eu/pub/pdf/scpwps/ecb.wp2036.ga.pdf', 'quoted for findings; the ECB and the authors keep all rights'],
  ['mendoza_ostry_2008', 'International evidence on fiscal solvency: is fiscal policy "responsible"? E. G. Mendoza and J. D. Ostry, Journal of Monetary Economics 55 (2008) 1081-1093 (author copy)', 'University of Pennsylvania (author page)', 'https://www.sas.upenn.edu/%7Eegme/pp/JMEprintout.pdf', 'quoted for findings; the authors and the publisher keep all rights'],
  ['ghosh_2013', 'Fiscal fatigue, fiscal space and debt sustainability in advanced economies. Ghosh, Kim, Mendoza, Ostry and Qureshi, NBER Working Paper 16782 (2011); Economic Journal 123 (2013)', 'University of Pennsylvania (author page)', 'https://www.sas.upenn.edu/%7Eegme/pp/w16782.pdf', 'quoted for findings; the authors keep all rights'],
  ['eurostat_gov_10a_main', 'Government revenue, expenditure and main aggregates (gov_10a_main)', 'Eurostat', 'https://ec.europa.eu/eurostat/databrowser/view/gov_10a_main/default/table', 'CC BY 4.0'],
];
const csv = (header, list) => header + '\n' + list.map((r) => r.map(quote).join(',')).join('\n') + '\n';
writeFileSync('data/effects/fiscal_reaction.csv', csv('effect_id,cause,outcome,form,default,low,high,unit,lag_months,applies_to,source_ids,locator,confidence,note', effects));
writeFileSync('data/sources/fiscal_reaction.csv', csv('source_id,title,publisher,url,accessed,licence', SOURCES.map(([id, t, p, u, l]) => [id, t, p, u, READ, l])));
writeFileSync('data/methods/fiscal_reaction.csv', csv('method_id,title,explanation,formula,inputs', [METHOD]));
const formulas = readFileSync('data/formulas/methods.csv', 'utf8').split('\n').filter(Boolean).filter((l) => !l.startsWith(TEX[0] + ','));
writeFileSync('data/formulas/methods.csv', formulas.join('\n') + '\n' + TEX.map(quote).join(',') + '\n');
console.log('tax share', r2(taxShare), listed);
await save();
