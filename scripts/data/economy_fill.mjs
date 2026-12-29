// Fills gaps in the engine indicators by a stated method: the median of countries in the same ILO region and World Bank income level
// (income level only when fewer than 4 such countries have a value, all countries when fewer than 4 in the income level).
// Run last: node scripts/data/economy_fill.mjs. Reads data/facts/economy*.csv (not its own output), writes data/facts/economy_filled.csv,
// data/methods/economy.csv and data/checks/economy_filled.csv. Every filled row is quality=estimated with its method.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { donors as fillDonors, median, FILL_EXPLANATION, FILL_FORMULA } from './lib/fill.mjs';

const today = new Date().toISOString().slice(0, 10);
const q = (s) => (/[",\n]/.test(String(s)) ? '"' + String(s).replace(/"/g, '""') + '"' : String(s));
function parseCsv(t) {
  const out = [];
  let row = [];
  let f = '';
  let inq = false;
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (inq) {
      if (c === '"') {
        if (t[i + 1] === '"') {
          f += '"';
          i++;
        } else {
          inq = false;
        }
      } else {
        f += c;
      }
    } else if (c === '"') {
      inq = true;
    } else if (c === ',') {
      row.push(f);
      f = '';
    } else if (c === '\n') {
      row.push(f);
      out.push(row);
      row = [];
      f = '';
    } else if (c !== '\r') {
      f += c;
    }
  }
  if (f || row.length) {
    row.push(f);
    out.push(row);
  }
  return out;
}
// which indicators to fill: the engine ones of the contract with a plain or one-part category, from the contract file
const contract = readFileSync('src/contract/indicators.ts', 'utf8');
const WANT = new Map();
for (const m of contract.matchAll(/id: '([a-z_0-9]+)',\s*unit: '([a-z_]+)',\s*by: '([^']*)',\s*topic: 'economy',\s*need: 'engine'/g)) {
  if (m[3] === '' || m[3] === 'band' || m[3] === 'tax') {
    WANT.set(m[1], { unit: m[2], by: m[3] });
  }
}
WANT.delete('population');
WANT.delete('gdp');
// Last, because its fill asks who is covered by unemployment benefits, which may itself be filled.
const unemployment = WANT.get('unemployment_spending');
WANT.delete('unemployment_spending');
WANT.set('unemployment_spending', unemployment);
const countries = parseCsv(readFileSync('data/taxonomy/countries.csv', 'utf8')).slice(1).filter((r) => r.length > 3 && r[0]);
const meta = new Map(countries.map((r) => [r[0], { region: r[2], income: r[3] }]));
const have = new Map(); // indicator|category -> iso -> value: never a figure filled with m_fill_median (donors, lead's rule, task 385)
const present = new Map(); // indicator|category -> iso -> value: every figure, filled ones too (what needs no fill, totals)
for (const f of readdirSync('data/facts').filter((x) => (/^economy.*\.csv$/.test(x) && x !== 'economy_filled.csv') || x === 'countries_state_taxes.csv')) {
  for (const r of parseCsv(readFileSync('data/facts/' + f, 'utf8')).slice(1)) {
    if (r.length < 6 || !WANT.has(r[1] ?? '')) {
      continue;
    }
    const k = r[1] + '|' + r[2];
    if (!have.has(k)) {
      have.set(k, new Map());
      present.set(k, new Map());
    }
    present.get(k).set(r[0], Number(r[3]));
    if (r[9] !== 'm_fill_median') {
      have.get(k).set(r[0], Number(r[3]));
    }
  }
}
const facts = [];
const checks = [];
const counts = {};
const bands = ['d1', 'd2', 'd3', 'd4', 'd5', 'd6', 'd7', 'd8', 'd9', 'd10'];
const donors = (key, iso) => fillDonors(iso, have.get(key) ?? new Map(), meta);
for (const [ind, spec] of WANT) {
  const keys = [...have.keys()].filter((k) => k.startsWith(ind + '|'));
  if (keys.length === 0 || (have.get(keys[0]).size < 10)) {
    continue; // nothing to base a fill on yet
  }
  for (const iso of meta.keys()) {
    if (iso === 'WLD') {
      continue;
    }
    if (ind === 'unemployment_spending') {
      if (present.get(ind + '|').has(iso)) {
        continue;
      }
      const covers = present.get('benefit_coverage|');
      const paying = new Map([...have.get(ind + '|')].filter(([c, v]) => v > 0 && have.get('benefit_coverage|').get(c) > 0));
      const r = fillDonors(iso, paying, meta);
      const none = !(covers.get(iso) > 0);
      const v = none ? 0 : +median(r.d.map((x) => x.v)).toPrecision(6);
      present.get(ind + '|').set(iso, v);
      facts.push([iso, ind, '', v, spec.unit, '2025', 'ours_fill', none ? 'benefit_coverage is 0' : 'Median of ' + r.d.length + ' countries that pay unemployment benefits: ' + r.label, 'estimated', 'm_unemployment_spending', none ? 'Estimated, not measured: nobody is known to get unemployment benefits here' : 'Estimated, not measured; donors have values from different years, reference year 2025'].map(q).join(','));
      checks.push([iso, ind, '', 'second_source', '', '', '', 'no_second_source', 'job-shock-dev-2', today, 'A guess from other countries: there is nothing to compare it with'].map(q).join(','));
      counts[ind] = (counts[ind] ?? 0) + 1;
      continue;
    }
    if (spec.by === 'tax') {
      const types = ['income', 'profit', 'social', 'consumption', 'property', 'trade', 'other'];
      if (types.every((t) => present.get(ind + '|' + t)?.has(iso))) {
        continue;
      }
      // the total may itself be filled: it is the country's own total to scale to, not a donor
      const total = present.get('tax_revenue|')?.get(iso);
      if (total === undefined) {
        continue;
      }
      const ratio = new Map();
      for (const t of types) {
        const r = donors(ind + '|' + t, iso);
        const rs = r.d.map((x) => x.v / (have.get('tax_revenue|')?.get(x.c) ?? NaN)).filter((x) => Number.isFinite(x));
        ratio.set(t, { v: median(rs) ?? 0, r });
      }
      const tot = [...ratio.values()].reduce((s, x) => s + x.v, 0);
      const r0 = ratio.get('income').r;
      for (const t of types) {
        facts.push([iso, ind, t, +(((ratio.get(t)?.v ?? 0) / tot) * total).toPrecision(6), spec.unit, '2025', 'ours_fill', 'Median share of the total tax in ' + r0.d.length + ' countries: ' + r0.label, 'estimated', 'm_fill_median', 'Estimated, not measured; scaled to the total tax of the country, which may itself be estimated'].map(q).join(','));
        checks.push([iso, ind, t, 'second_source', '', '', '', 'no_second_source', 'job-shock-research-2', today, 'A guess from other countries: there is nothing to compare it with'].map(q).join(','));
      }
      counts[ind] = (counts[ind] ?? 0) + 1;
      continue;
    }
    if (spec.by === 'band') {
      if (bands.every((b) => present.get(ind + '|' + b)?.has(iso))) {
        continue;
      }
      // bands are filled together and rescaled to add up to 1
      const med = bands.map((b) => {
        const r = donors(ind + '|' + b, iso);
        return { v: median(r.d.map((x) => x.v)) ?? 0, r };
      });
      const tot = ind === 'saving_rate_by_band' ? 1 : med.reduce((s, x) => s + x.v, 0); // rates are not shares of a whole: no rescaling
      const r0 = med[0].r;
      bands.forEach((b, i) => {
        facts.push([iso, ind, b, +(med[i].v / tot).toPrecision(6), spec.unit, '2025', 'ours_fill', 'Median of ' + r0.d.length + ' countries: ' + r0.label, 'estimated', 'm_fill_median', 'Estimated, not measured; donors have values from different years, reference year 2025'].map(q).join(','));
      });
      if (ind !== 'saving_rate_by_band') {
        checks.push([iso, ind, 'd10', 'total', '', 1, 0, 'agrees', 'job-shock-research-2', today, 'The ten filled shares are rescaled to add up to 1'].map(q).join(','));
      }
      counts[ind] = (counts[ind] ?? 0) + 1;
      continue;
    }
    for (const key of keys) {
      if (present.get(key).has(iso)) {
        continue;
      }
      const r = donors(key, iso);
      if (r.d.length < 3) {
        continue;
      }
      const cat = key.split('|')[1];
      present.get(key).set(iso, +median(r.d.map((x) => x.v)).toPrecision(6)); // tax types scale to a filled total; never a donor
      facts.push([iso, ind, cat, +median(r.d.map((x) => x.v)).toPrecision(6), spec.unit, '2025', 'ours_fill', 'Median of ' + r.d.length + ' countries: ' + r.label, 'estimated', 'm_fill_median', 'Estimated, not measured; donors have values from different years, reference year 2025'].map(q).join(','));
      checks.push([iso, ind, cat, 'second_source', '', '', '', 'no_second_source', 'job-shock-research-2', today, 'A guess from other countries: there is nothing to compare it with'].map(q).join(','));
      counts[ind] = (counts[ind] ?? 0) + 1;
    }
  }
}
// Two limits on guesses (lead, task 385, after job-shock-model's look at all results):
// (1) a guessed tax_revenue is never more than all the state takes in (government_spending + government_balance), where
//     the spending is published; (2) where some parts of GDP are published and others guessed, the guessed parts are scaled
//     together so that household + government consumption + investment + exports - imports make 100%.
const factAt = (iso, ind) => facts.findIndex((f) => f.startsWith(iso + ',' + ind + ',,'));
const setFact = (i, value, note) => {
  const c = parseCsv(facts[i])[0];
  c[3] = String(+value.toPrecision(6));
  c[10] = (c[10] ?? '') + '. ' + note;
  facts[i] = c.map(q).join(',');
  present.get(c[1] + '|').set(c[0], Number(c[3]));
};
const capped = [];
for (const iso of meta.keys()) {
  const i = factAt(iso, 'tax_revenue');
  const spend = present.get('government_spending|')?.get(iso); // published or guessed (job-shock-model)
  if (i < 0 || spend === undefined) {
    continue;
  }
  const income = spend + (present.get('government_balance|')?.get(iso) ?? 0);
  const guess = Number(parseCsv(facts[i])[0][3]);
  if (income > 0 && guess > income) {
    setFact(i, income, 'Capped at all the state takes in (spending ' + (spend * 100).toFixed(1) + '% plus balance), the median of other countries was ' + (guess * 100).toFixed(1) + '% of GDP');
    capped.push(iso);
    // the kinds of tax were scaled to the guessed total: scale them down with it
    for (const [ind, spec] of WANT) {
      if (spec.by !== 'tax') {
        continue;
      }
      facts.forEach((f, k) => {
        if (f.startsWith(iso + ',' + ind + ',')) {
          const c = parseCsv(f)[0];
          c[3] = String(+((Number(c[3]) * income) / guess).toPrecision(6));
          c[10] = (c[10] ?? '') + '. Scaled down with the capped total';
          facts[k] = c.map(q).join(',');
        }
      });
    }
  }
}
const PARTS = [['household_consumption', 1], ['government_consumption', 1], ['investment', 1], ['exports', 1], ['imports', -1]];
const partsListed = [];
for (const iso of meta.keys()) {
  const rows = PARTS.map(([ind, sign]) => ({ ind, sign, i: factAt(iso, ind), v: present.get(ind + '|')?.get(iso) }));
  if (!rows.some((r) => r.i >= 0) || rows.some((r) => r.v === undefined)) {
    continue;
  }
  const sum = rows.reduce((s, r) => s + r.sign * (r.v ?? 0), 0);
  if (Math.abs(sum - 1) < 0.005) {
    continue;
  }
  // guessed parts times k, guessed imports divided by k, so that the sum is 100% and nothing becomes 0 (job-shock-model):
  // A k - B / k = c, with A the guessed parts, B the guessed imports, c what the published ones leave
  const A = rows.filter((r) => r.i >= 0 && r.sign > 0).reduce((s, r) => s + (r.v ?? 0), 0);
  const B = rows.filter((r) => r.i >= 0 && r.sign < 0).reduce((s, r) => s + (r.v ?? 0), 0);
  const c = 1 - rows.filter((r) => r.i < 0).reduce((s, r) => s + r.sign * (r.v ?? 0), 0);
  const k = A > 0 ? (c + Math.sqrt(c * c + 4 * A * B)) / (2 * A) : B > 0 && c < 0 ? -B / c : NaN;
  // scaled only while the factor stays between 0.5 and 1.5 (lead, task 385); else the medians stay and the country is listed
  if (!(k >= 0.5 && k <= 1.5)) {
    partsListed.push(iso + ' ' + (Number.isFinite(k) ? k.toFixed(2) : 'none'));
    continue;
  }
  for (const r of rows.filter((x) => x.i >= 0)) {
    setFact(r.i, r.sign > 0 ? (r.v ?? 0) * k : (r.v ?? 0) / k, 'Scaled with the other guessed parts of GDP so that all parts add up to 100% (they added up to ' + (sum * 100).toFixed(0) + '%): guessed parts times ' + k.toFixed(3) + ', guessed imports divided by it');
  }
}
// The world: GDP-weighted mean of the countries that have a value, when they make up at least 60% of world GDP and the publisher gives no world row.
const gdp = new Map();
// Taiwan's GDP stands in its own file (Dev 2, task 385): without it the world means left Taiwan out
for (const f of ['economy.csv', 'economy_taiwan.csv']) {
  for (const r of parseCsv(readFileSync('data/facts/' + f, 'utf8')).slice(1)) {
    if (r[1] === 'gdp' && r[0] !== 'WLD' && !gdp.has(r[0])) {
      gdp.set(r[0], Number(r[3]));
    }
  }
}
const worldGdp = [...gdp.values()].reduce((s, v) => s + v, 0);
// people at work (ILO modelled employment), used to weight the world shares of the ten income bands, as the simulation does
const emp = new Map();
for (const r of parseCsv(readFileSync('data/facts/labour.csv', 'utf8')).slice(1)) {
  if (r[1] === 'employment' && r[0] !== 'WLD') {
    emp.set(r[0], Number(r[3]));
  }
}
const worldEmp = [...emp.values()].reduce((s, v) => s + v, 0);
const filledNow = new Map(); // key -> iso -> value, including values just filled
for (const [k, m] of present) {
  filledNow.set(k, new Map(m));
}
for (const f of facts) {
  const c = parseCsv(f)[0] ?? [];
  const k = c[1] + '|' + c[2];
  if (!filledNow.has(k)) {
    filledNow.set(k, new Map());
  }
  filledNow.get(k).set(c[0], Number(c[3]));
}
for (const [k, m] of filledNow) {
  const [ind = '', cat = ''] = k.split('|');
  const spec = WANT.get(ind);
  if (!spec || m.has('WLD') || (spec.unit !== 'share_of_gdp' && spec.unit !== 'share')) {
    continue;
  }
  const byWork = ind === 'income_share_by_band';
  const weights = byWork ? emp : gdp;
  const total = byWork ? worldEmp : worldGdp;
  let w = 0;
  let s = 0;
  let wOwn = 0; // weight of countries with a published figure, not filled by us
  for (const [iso, v] of m) {
    const g = weights.get(iso);
    if (g !== undefined && Number.isFinite(v)) {
      w += g;
      s += g * v;
      if (have.get(k)?.has(iso)) {
        wOwn += g;
      }
    }
  }
  if (w / total < 0.6) {
    continue;
  }
  facts.push(['WLD', ind, cat, +(s / w).toPrecision(6), spec.unit, '2025', 'ours_fill', (byWork ? 'Mean weighted by people at work of ' : 'Mean weighted by GDP of ') + m.size + ' countries covering ' + Math.round((w / total) * 100) + (byWork ? '% of the world workforce' : '% of world GDP') + ', filled countries counted; ' + Math.round((wOwn / total) * 100) + '% has a published figure', 'estimated', byWork ? 'm_world_workforce' : 'm_world_weighted', 'Calculated by us, not published for the world'].map(q).join(','));
  checks.push(['WLD', ind, cat, 'second_source', '', '', '', 'no_second_source', 'job-shock-research-2', today, 'Nothing to compare it with'].map(q).join(','));
}
writeFileSync('data/facts/economy_filled.csv', 'iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note\n' + facts.join('\n') + '\n');
writeFileSync('data/checks/economy_filled.csv', 'iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note\n' + checks.join('\n') + '\n');
const method = ['m_fill_median', 'Gap filled with the median of similar countries', FILL_EXPLANATION, FILL_FORMULA, 'every indicator marked estimated with this method in data/facts/economy*.csv'];
const method2 = ['m_benefit_months', 'Months an unemployment benefit pays about as much as at the start', 'The OECD tax-benefit model gives the net replacement rate (benefit after tax as a share of earlier pay) for a single person without children who earned the average wage, for every month of unemployment from 1 to 60. We take the last month in which the rate is still at least 90% of the rate in month 2.', 'months = max{ d in 1..60 : rate(d) >= 0.9 * rate(2) }, every month the OECD gives', 'OECD DF_NRR'];
const method3 = ['m_tax_types', 'Seven kinds of tax from the OECD revenue codes', 'The OECD splits the taxes and social contributions of all levels of government into many codes. We keep income (personal income taxes, code 1100), profit (corporate income taxes, 1200), social (social security contributions, 2000), property (4000) and trade (customs and export duties, 5123 and 5124). Consumption is taxes on goods and services (5000) minus the trade duties. Other is payroll taxes (3000), other taxes (6000) and income taxes the country does not split by payer (1300). The seven add up to the total. We take the newest year in which the taxes of people and of companies stand apart: for Greece and Croatia that is 2024, because their figures for 2025 are not split yet.', 'consumption = T5000 - T5123 - T5124; trade = T5123 + T5124; other = T3000 + T6000 + T1300', 'OECD revenue codes'];
const method4 = ['m_world_weighted', 'World figure as the GDP-weighted mean of countries', 'No publisher gives this figure for the whole world, so we averaged the country figures, each weighted by the size of its economy (GDP at market exchange rates). It is only done where the countries with a figure make up at least 60% of world GDP.', 'world = sum(GDP_i * value_i) / sum(GDP_i) over countries with a value', 'country facts of the same indicator, gdp'];
const method5 = ['m_quintile_to_decile', 'Fifths of the population given to their two tenths', 'The OECD publishes household figures for five equal groups of the population by income. The engine uses ten groups. Rates (saving rate, sources of income) are those of the fifth for both its tenths: saving rate is one minus consumption divided by disposable income of the fifth. Amounts (the fifth\'s part of all income tax paid and of all household spending) are divided over its two tenths in proportion to their income, so both pay the same rate and the fifth keeps exactly its published total. Rates rise inside a fifth too, so the richest tenth\'s part of the tax is rather too low and the ninth\'s too high. Where a country has no income shares by tenth, the fifth is halved.', 'saving_rate(d2k-1) = saving_rate(d2k) = 1 - C_k / Y_k; share(d) = X_k / sum X * income(d) / (income(d2k-1) + income(d2k)) for tax and spending X', 'OECD DNA B6G, P31DC'];
const method6 = ['m_trade_mirror', 'Exports taken from what partners say they imported', 'Some countries do not report their exports by partner to the IMF. For them we take, for each partner that does report, what that partner says it imported from the country. Partners report imports including insurance and freight, so the figure runs a few percent higher than what the exporter would report, and countries that do not report at all are missing.', 'exports(A to B) = imports(B from A), as reported by B', 'IMF IMTS MG_CIF_USD'];
const method7 = ['m_sector_split', 'Kinds of business inside an OECD group of industries', 'The OECD publishes value added for eleven groups of industries (for example trade, transport and hotels together). The 28 kinds of business of this app are parts of these groups. Inside a group we divide the group\'s value added in proportion to how many people work in each kind of business, as if pay per worker were equal within the group. This understates capital-heavy kinds of business (for example pipelines against warehouses).', 'VA(sector) = VA(group) * employment(sector) / employment(group)', 'OECD T0101 value added by group, ILO employment by kind of business'];
const method8 = ['m_sector_estimate', 'Kinds of business for a country without OECD accounts', 'For a country without OECD national accounts we start from how many people work in each group of industries (ILO) and multiply by how productive that group is compared with the average, taken as the median over the 56 countries with such accounts in the OECD table (among them some that are not OECD members), counting a country for a group only where more than 0.2% of its people at work are in that group. We then scale the groups so that agriculture, industry and services match the World Bank value-added shares of that country (or the UN main aggregates where the World Bank has none or only old ones), and divide inside each group by employment as in m_sector_split. It is a reasoned guess: the real mix can differ, most where oil, mining or tourism dominate.', 'VA(group) = employment(group) * relative productivity(group), scaled to the World Bank agriculture, industry, services shares', 'World Bank NV.AGR/IND/SRV.TOTL.ZS or UN AMA value added, ILO employment, OECD T0101'];
const method9 = ['m_household_split', 'Household debt split into mortgage and other debt', 'The IMF Global Debt Database gives total household debt (loans and debt securities) as a share of GDP for most countries. The ECB gives, for euro-area countries, how much of bank loans to households were for house purchase, for consumer credit and for other purposes. We multiply the total by that share to get mortgage debt, and by one minus the share to get other (consumer) debt. Countries outside the euro area use the median euro-area share, which is a guess: in some countries mortgages are a far larger or smaller part of household debt.', 'mortgage = total * (house-purchase loans / all loans to households); consumer = total * (1 - that share)', 'IMF GDD F3T4_S14_POGDP_PT, ECB BSI A22, A21, A23'];
const method10 = ['m_interest_rate', 'Average interest rate on state debt', 'The average yearly interest a state pays on what it owes: its interest bill divided by its debt. Two bills are published. The IMF gives the budget balance with and without interest, and the difference is the bill after the interest that the state itself receives. The World Bank gives what the central government pays out in interest. Where a state owns a lot (Canada, Finland, Korea, Saudi Arabia, Norway), the first says next to nothing about what new debt costs. So we divide both by the same total debt and take the higher rate. The record says which of the two it is. The second leaves out what regions and towns pay, so it can still be a little low.', 'rate = max( (primary balance - overall balance) / gross debt, interest paid by the central government / (gross debt * GDP) ), each in its newest year since 2019', 'IMF WEO GGXONLB_NGDP, GGXCNL_NGDP, GGXWDG_NGDP, NGDP; World Bank GC.XPN.INTP.CN'];
const method11 = ['m_sector_shared_code', 'Kinds of business that the source does not tell apart', 'Some sources publish one figure for several of our kinds of business: for example wholesale with shops, hotels with restaurants, banks with insurance, or law firms with head offices and consultants. Which ones depends on the table: the OECD tables on trade in value added and on supply and use, the World Input-Output Database and Eurostat. Where only the group is published, we show the figure of the whole group for each of them. Where such a group is only a part of one of our kinds of business, it counts by how many divisions of the standard list of industries (ISIC) it brings.', 'figure(kind) = figure(group), or the sum over groups weighted by their share of divisions', 'OECD TiVA activity codes, OECD DF_USEBP_T1611, WIOD 2016 release, Eurostat naio_10_cp1700'];
const method12 = ['m_input_median', 'What kinds of business buy from each other, for countries without a table', 'Few countries publish tables of what kinds of business buy from each other. For the others, and for the world, we take the median, pair by pair, of all countries that have one: from Eurostat, the OECD and the World Input-Output Database. Only goods and services made in the country are counted, in all three. It shows the usual pattern (factories buy from factories and from services, shops buy from wholesalers) but not the differences between economies, for example farms and mines buying more in poorer countries.', 'value(buyer, seller) = median over all countries with a table of value(buyer, seller), domestic goods and services, share of the output of the buyer', 'Eurostat naio_10_cp1700, OECD DF_USEBP_T1611, WIOD 2016 release'];
const method18 = ['m_naio_split', 'What kinds of business buy from each other, where Eurostat puts two in one code', 'Eurostat publishes how much each kind of business buys from each other kind, counting only goods and services made in the country. Two of its codes hold two of our kinds of business: hotels with restaurants, and law and accounting firms with head offices and consultants. Five countries also publish the parts, and there we use them. France publishes only what the parts sell, so we share the code by that. For the other countries we give half to each, because each is one division of the standard list of industries. So hotels and restaurants there show the same purchases, although in reality restaurants buy far more food.', 'value(buyer, seller) = sum of flows(product of seller, buyer) * share of the code / (output of the buyer * share of the code); share = output(part) / output(code) where published, else 1/2', 'Eurostat naio_10_cp1700, stk_flow DOM'];
const method13 = ['m_wealth_deciles', 'Wealth of each tenth of households', 'The OECD publishes the share of all wealth held by the poorest 40% and by the richest 10% of households. The richest tenth is shown as published. For the nine other tenths we assume each holds a fixed multiple of the one below it, and pick that multiple so that the poorest four add up to the published 40% share and all nine add up to what the richest tenth leaves.', 'd(k) = (1 - top10) * g^k / (g + ... + g^9) for k = 1..9, with g chosen so that d1 + ... + d4 = bottom40', 'OECD DF_WEALTH SH_BOT40, SH_TOP10'];
const method14 = ['m_tax_progressivity', 'Who pays the income tax, where it is not measured', 'For some countries the OECD publishes how much income tax each tenth of households pays. For the others we take the tenth of households own share of income and multiply it by the median ratio (tax share divided by income share) of similar measured countries, chosen in the same steps as for m_fill_median, then scale the ten shares to add up to 1. It assumes the tax system is about as progressive as in similar countries.', 'tax share(k) = income share(k) * median over measured countries of (tax share(k) / income share(k)), scaled to sum 1', 'income_share_by_band (World Bank PIP), tax_share_by_band (OECD DNA D5)'];
const method16 = ['m_world_workforce', 'World figure as the mean of countries, weighted by people at work', 'No publisher gives this figure for the whole world, so we averaged the country figures, each weighted by the number of people at work (ILO modelled estimate), the same weights the simulation uses when it adds countries up. It is only done where the countries with a figure make up at least 60% of the world workforce. It says what a typical working person sees, not the share of world income.', 'world = sum(workers_i * value_i) / sum(workers_i) over countries with a value', 'country facts of the same indicator, employment'];
const method17 = ['m_trade_scaled', 'Exports to each partner, scaled to total exports', 'The customs reports give goods exported to each partner. For a few countries these add up to more than all exports of goods and services in the national accounts (different year or currency basis, re-exports). We scaled all partners down by the same factor so they add up to the national accounts total, which keeps the mix of partners but not the exact size.', 'value(partner) = reported(partner) * total exports of goods and services / sum of reported', 'exports_to (IMF IMTS), exports (World Bank, UN)'];
const method15 = ['m_sut_split', 'What kinds of business buy from each other, from supply and use tables', 'Supply and use tables list, for each product, how much each industry uses. We divide what an industry buys from a kind of business by all that the industry produces. Only goods and services made in the country count, at the prices of the same year. Some product and industry codes group several of our kinds of business (for example wholesale and shops together). We share such a flow between our kinds of business by how many divisions of the standard list of industries (ISIC) each takes.', 'value(buyer, seller) = sum of flows(product of seller, industry of buyer) * shares / output of the buyer', 'OECD DF_USEBP_T1611 (domestic use), OECD DF_USEVA_T1600 (output P1), WIOD 2016 release'];
const method19 = ['m_tax_unsplit', 'Kinds of tax that the OECD does not show apart', 'Some countries publish only one figure for two kinds of tax: the income taxes of people and companies together (Botswana, Pakistan, Nauru, and nearly half of them in Ecuador), or customs duties together with other taxes on goods (Cuba). We shared that sum in the proportion that is typical (median) of similar countries which publish both. The countries are chosen as for every other gap: same region and income level first, then wider, at least four. For Ecuador the split part is published in dollars, so we took its share of the income taxes. Where the OECD lists no tax of a kind at all, we take what is left of the total, which is 0 or close to it. That can mean that there is no such tax or that it was not reported. These are guesses. The total of all taxes is measured.', 'income = T1100 + unsplit * p; profit = T1200 + unsplit * (1 - p); p = median(T1100 / (T1100 + T1200)) of similar countries; trade = T5000 * median((T5123 + T5124) / T5000) of similar countries; not listed = total - the other kinds', 'OECD revenue codes'];
const method20 = ['m_unemployment_spending', 'What a state pays to the unemployed, where it is not published', 'Where neither the IMF nor the OECD has a figure, we first look whether anybody gets unemployment benefits in the country. If nobody is known to get any, the spending is 0. If somebody does, we took the middle value (median) of similar countries that pay such benefits and report what they cost. Countries without benefits, or that report 0, never lend a figure. Similar countries are chosen as for every other gap: same region and income level first, then wider, at least four. This is a guess, not a measurement.', 'value = 0 if benefit_coverage = 0, else median(unemployment_spending of similar countries with benefit_coverage > 0 and unemployment_spending > 0)', 'benefit_coverage;unemployment_spending'];
const method21 = ['m_taiwan_spending', 'What the state spends in Taiwan', 'The IMF counts the budgets of Taiwan’s government at all levels but leaves out its social insurances (health, pensions, work accidents, unemployment). For other countries they are included, and Taiwan’s taxes include what people and companies pay into them. So we add these contributions to the spending and take it that the insurances pay out as much as they collect. In truth they may save a part or spend more.', 'government_spending = GGX_NGDP + social contributions / GDP', 'IMF WEO GGX_NGDP; Ministry of Finance of Taiwan i0804 class 2000'];
writeFileSync('data/methods/economy.csv', 'method_id,title,explanation,formula,inputs\n' + method.map(q).join(',') + '\n' + method2.map(q).join(',') + '\n' + method3.map(q).join(',') + '\n' + method4.map(q).join(',') + '\n' + method5.map(q).join(',') + '\n' + method6.map(q).join(',') + '\n' + method7.map(q).join(',') + '\n' + method8.map(q).join(',') + '\n' + method9.map(q).join(',') + '\n' + method10.map(q).join(',') + '\n' + method11.map(q).join(',') + '\n' + method12.map(q).join(',') + '\n' + method18.map(q).join(',') + '\n' + method13.map(q).join(',') + '\n' + method14.map(q).join(',') + '\n' + method15.map(q).join(',') + '\n' + method16.map(q).join(',') + '\n' + method17.map(q).join(',') + '\n' + method19.map(q).join(',') + '\n' + method20.map(q).join(',') + '\n' + method21.map(q).join(',') + '\n');
console.log(counts, 'tax capped', capped.join(' '), 'GDP parts not scalable', partsListed.join(' '));
