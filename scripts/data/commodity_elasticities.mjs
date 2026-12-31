// How far supply and demand of fuel, ores and food give way when their price moves, in the first year and over many years.
// From studies whose text is checked here. With them a price follows from supply and demand instead of from old prices.
// RESUME=1 uses the saved downloads. Downloads are parsed, never executed.
import { mkdirSync } from 'node:fs';
import { toCsv } from './lib/csv.mjs';
import { pdfText, quoteFrom } from './lib/pdf.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, save, writeFileSync } from './lib/tables.mjs';

const RAW = 'data/raw/commodity_elasticities';
const READ = '2026-12-30';
const UA = 'Mozilla/5.0 (X11; Linux x86_64) research-data-reader';
const PAPERS = {
  caldara_2019: ['cci.pdf', 'https://www.matteoiacoviello.com/research_files/CCI.pdf', 'Oil price elasticities and oil price fluctuations. D. Caldara, M. Cavallo and M. Iacoviello, Journal of Monetary Economics 103 (2019)', 'Elsevier; copy of an author'],
  baumeister_hamilton_2019: ['bh2.pdf', 'https://econweb.ucsd.edu/~jhamilto/bh2.pdf', 'Structural Interpretation of Vector Autoregressions with Incomplete Identification: Revisiting the Role of Oil Supply and Demand Shocks. C. Baumeister and J. D. Hamilton, American Economic Review 109 (2019)', 'American Economic Association; copy of an author'],
  fally_sayre_2018: ['fally2.pdf', 'https://escholarship.org/content/qt5tg3j2fn/qt5tg3j2fn.pdf', 'Commodity Trade Matters. T. Fally and J. E. Sayre, as chapter 2 of the thesis of J. E. Sayre, with its survey of price elasticities', 'University of California, Berkeley'],
  boer_2021: ['metals_mpra.pdf', 'https://mpra.ub.uni-muenchen.de/110364/1/MPRA_paper_110364.pdf', 'Energy Transition Metals. L. Boer, A. Pescatori and M. Stuermer, working paper (2021)', 'Munich Personal RePEc Archive'],
  berry_2012: ['rs.pdf', 'https://conference.nber.org/conf_papers/f63751.pdf', 'Identifying Agricultural Demand and Supply Elasticities: Implications for Food Price Volatility. S. T. Berry, M. J. Roberts and W. Schlenker, conference paper (2012)', 'National Bureau of Economic Research'],
};
mkdirSync(RAW, { recursive: true });
const texts = new Map();
const quote = (id, words) => {
  const [name, url] = PAPERS[id];
  const path = RAW + '/' + name;
  if (process.env.RESUME !== '1' || !existsSync(path)) {
    curl(['-s', '-f', '-L', '--compressed', '-m', '300', '-A', UA, '-o', path, url]);
  }
  if (!texts.has(id)) {
    texts.set(id, pdfText(path).replace(/\s+/g, ' '));
  }
  return '"' + quoteFrom(texts.get(id), id, words) + '"';
};
const oil = quote('caldara_2019', 'VAR-consistent elasticities of 0.10 for supply, and of−0.14 for demand').replace('of−', 'of −');
const panel = quote('caldara_2019', 'ηS 0.021 0.054 0.081');
quote('baumeister_hamilton_2019', 'The posterior median of the short-run price elasticity of oil supply, αqp, is 0.15');
quote('baumeister_hamilton_2019', 'The posterior median of the short-run price elasticity of oil demand, βqp, is−0.35');
const petrol = quote('baumeister_hamilton_2019', 'implies an absolute value for the demand elasticity of 0.51 with a standard error of 0.23');
const narrow = quote('caldara_2019', 'supply elasticity of 0.08, and a demand elasticity of −0.08');
const oilLong = quote('fally_sayre_2018', 'Crude Oil (-0.32 to -0.26) (0.12 to 0.46) World Krichene (2005)');
const oilLong2 = quote('fally_sayre_2018', 'Crude Oil (-0.13 to -0.005) (0.1 to 1.1) World Krichene (2002)');
const mode = quote('fally_sayre_2018', 'The modal estimate for both distributions appears to be somewhat less than 0.2 (in absolute value)');
const metal = quote('boer_2021', 'increases the same-year output of copper by 3.5 percent, nickel by 7.1 percent');
const metalLong = quote('boer_2021', 'After 20 years, the same price shock raises output of copper by 7.5 percent, nickel by 13.0 percent');
const copperDemand = quote('fally_sayre_2018', 'Copper -0.4 12 Countries Stuermer (2017)');
const zincDemand = quote('fally_sayre_2018', 'Zinc -0.064 12 Countries Stuermer (2017)');
const copperLong = quote('fally_sayre_2018', 'Copper -0.51 1.67 World Fisher et al. (1972)');
const ironLong = quote('fally_sayre_2018', 'Iron -0.48 0.24 World Priovolos (1987)');
const food = quote('berry_2012', 'Demand and supply elasticities for calories remain rather robust at -0.05 and 0.11');
const aluminium = quote('fally_sayre_2018', '(-0.07 to -0.7) (0.05 to 1.15)');
const nickelLong = quote('fally_sayre_2018', '(-1.22 to -0.1) (1.2 to 5.5) World Rafati (1984b)');
const copperOther = quote('fally_sayre_2018', '(-0.82 to -0.12) World Behrman (1975)');
quote('berry_2012', 'varying between 0.086 and 0.114 for supply and -0.028 and -0.067 for demand');
quote('berry_2012', 'Supply Elast. βs 0.121∗∗ 0.114∗ 0.097∗∗ 0.128∗∗∗ 0.129∗∗∗ 0.117∗∗∗');
quote('berry_2012', 'Demand Elast. βd -0.017 -0.052 -0.052 -0.017 -0.053∗ -0.056∗∗');
const sugar = quote('fally_sayre_2018', 'Sugar (-0.47 to -0.03) (0.15 to 0.71) World Adams and Behrman (1976)');

const GIVES = 'percent less that is offered, for each percent that the price falls';
const WINS = 'percent more that is wanted, for each percent that the price falls';
const effect = (effect_id, side, values, source_ids, locator, confidence, note) => {
  const kind = effect_id.split('_')[0];
  const [def, low, high] = values;
  return { effect_id, cause: kind + '_price', outcome: kind + '_' + side, form: 'elasticity', default: def, low, high, unit: (side === 'supply' ? GIVES : WINS) + (effect_id.endsWith('_years') ? ', after many years' : ', within a year or so'), lag_months: 0, applies_to: 'WLD', source_ids, locator, confidence, note };
};
const NOT_FITTED = 'Not chosen by how well a crisis then fits.';
const rows = [
  effect('fuel_supply_by_price', 'supply', [0.1, 0.05, 0.15], 'caldara_2019|baumeister_hamilton_2019', 'Caldara and others, introduction: ' + oil + '; table 3, supply: ' + panel + '; other countries: ' + narrow + '. Baumeister and Hamilton, section 4: median 0.15', 'medium', 'Crude oil stands in for coal and gas. Both studies measure within one month. We use it for the first year, in which a little more may give way. Wells that are drilled go on pumping even at a low price. ' + NOT_FITTED),
  effect('fuel_demand_by_price', 'demand', [0.14, 0.08, 0.35], 'caldara_2019|baumeister_hamilton_2019', 'Caldara and others, introduction: ' + oil + '; low: ' + narrow + '. Baumeister and Hamilton, section 4: median 0.35 (shown there as a minus)', 'medium', 'Within one month, as for supply. People drive the same car and heat the same home for years. The two studies agree on supply and differ on demand, so the price falls by 2 to 4% for each percent that is wanted less. ' + NOT_FITTED),
  effect('fuel_supply_by_price_years', 'supply', [0.29, 0.1, 1.1], 'fally_sayre_2018', 'Survey of studies, table B.3, long run: ' + oilLong + ', ' + oilLong2, 'low', 'The middle of the newer study, the range of both. No new wells are drilled where they do not pay, and old ones run dry. We read the numbers in a survey, not in the studies themselves.'),
  effect('fuel_demand_by_price_years', 'demand', [0.29, 0.13, 0.51], 'fally_sayre_2018|baumeister_hamilton_2019', 'Survey of studies, table B.3, long run: ' + oilLong + ', ' + oilLong2 + '. High: Baumeister and Hamilton, figure 6, oil use of 23 rich countries by their price of petrol: ' + petrol, 'low', 'The middle of the newer study. With years to go, people buy other cars and heat in another way.'),
  effect('metals_supply_by_price', 'supply', [0.35, 0.05, 0.71], 'boer_2021|fally_sayre_2018', 'Boer and others, introduction: a rise of 10% ' + metal + '. Low: aluminium in the survey, table B.1: ' + aluminium, 'medium', 'Copper, the metal most traded; nickel is the high value. A mine that is open goes on, since closing costs a lot.'),
  effect('metals_demand_by_price', 'demand', [0.2, 0.06, 0.4], 'fally_sayre_2018', 'Survey of studies: ' + mode + '; table B.1: ' + copperDemand + '; ' + zincDemand, 'low', 'The survey puts most studies of all raw materials a little below 0.2. Metal is a small part of what a car or a house costs, so few buy more of it because it is cheap.'),
  effect('metals_supply_by_price_years', 'supply', [0.75, 0.24, 1.67], 'boer_2021|fally_sayre_2018', 'Boer and others, introduction: ' + metalLong + '. Range from the survey, table B.3: ' + ironLong + '; ' + copperLong, 'low', 'Copper after 20 years. One study of nickel finds far more (1.2 to 5.5), which we left out of the range. New mines are not opened and old ones close.'),
  effect('metals_demand_by_price_years', 'demand', [0.5, 0.1, 0.82], 'fally_sayre_2018', 'Survey of studies, table B.3, long run: ' + copperLong + '; ' + ironLong + '; high: copper ' + copperOther + '; low: nickel ' + nickelLong, 'low', 'Copper 0.51 and iron 0.48, rounded. Other studies of copper give 0.12 to 0.82, and one of nickel begins at 0.1.'),
  effect('food_supply_by_price', 'supply', [0.11, 0.09, 0.13], 'berry_2012', 'Abstract: ' + food + '; range: tables 3 and 4', 'medium', 'Calories of maize, wheat, rice and soybeans. Fields are sown again every year, so this is what farmers change from one year to the next.'),
  effect('food_demand_by_price', 'demand', [0.05, 0.02, 0.07], 'berry_2012', 'Abstract: ' + food + '; range: tables 3 and 4 (0.017 to 0.067)', 'medium', 'Calories of maize, wheat, rice and soybeans. People eat about the same whatever it costs, so small changes move the price of food a lot.'),
  effect('food_supply_by_price_years', 'supply', [0.43, 0.15, 0.71], 'fally_sayre_2018', 'Survey of studies, table B.3, long run: ' + sugar, 'low', 'The middle for sugar, the only food crop in the survey with both sides over many years. For grain we found no number.'),
  effect('food_demand_by_price_years', 'demand', [0.25, 0.03, 0.47], 'fally_sayre_2018', 'Survey of studies, table B.3, long run: ' + sugar, 'low', 'The middle for sugar. For grain it may well be less, as nobody needs more of it.'),
  { effect_id: 'commodity_price_years', cause: 'time', outcome: 'commodity_supply_and_demand', form: 'years', default: 5, low: 2, high: 10, unit: 'years until half of the way from the first year to the long run is gone', lag_months: 0, applies_to: 'WLD', source_ids: 'team_model|boer_2021', locator: 'docs/research/commodity_prices.md; Boer and others give the first year and year 20 only', confidence: 'low',
    note: 'Our judgement. The studies tell what happens at once and after many years, not how fast it goes from one to the other. With 5 years, 94% of the way is gone after 20 years, the time after which the study of metals looks.' },
];
writeFileSync('data/effects/commodity_elasticities.csv', toCsv(['effect_id', 'cause', 'outcome', 'form', 'default', 'low', 'high', 'unit', 'lag_months', 'applies_to', 'source_ids', 'locator', 'confidence', 'note'], rows));
writeFileSync('data/sources/commodity_elasticities.csv', toCsv(['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'], Object.entries(PAPERS).map(([source_id, [, url, title, publisher]]) => ({ source_id, title, publisher, url, accessed: READ, licence: 'quoted for findings; the authors and the publisher keep all rights' }))));
for (const kind of ['fuel', 'metals', 'food']) {
  const v = (id) => rows.find((r) => r.effect_id === kind + id).default;
  console.log(kind + ': 1% less wanted lowers the price by ' + (1 / (v('_supply_by_price') + v('_demand_by_price'))).toFixed(1) + '% in the first year, by ' + (1 / (v('_supply_by_price_years') + v('_demand_by_price_years'))).toFixed(1) + '% after many');
}
await save();
