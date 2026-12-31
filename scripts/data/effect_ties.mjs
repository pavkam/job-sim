// Groups of effects that are likely wrong together, for correlated draws in the ranges (asked by the lead, 2026-12-30, for proofs).
// One row per tied effect: tie_id names the group; direction +1 means the effect moves towards its high when the group's common
// cause is up, -1 towards its low; rho is its loading on that cause (two members correlate by rho_i x rho_j x d_i x d_j).
// basis: formula (one follows from the other), study (the same estimate) or judgement (ours). Checks every effect_id against
// data/effects. Usage: node scripts/data/effect_ties.mjs. Writes data/ties/effects.csv and data/methods/effect_ties.csv.
import { mkdirSync } from 'node:fs';
import { parseLine, quote } from './lib/csv.mjs';
import { readFileSync, readdirSync, save, writeFileSync } from './lib/tables.mjs';

const rows = (file) => {
  const out = [];
  let buf = '';
  for (const line of readFileSync(file, 'utf8').split('\n')) {
    buf = buf ? buf + '\n' + line : line;
    if ((buf.match(/"/g) ?? []).length % 2 === 0) {
      if (buf.trim()) {
        out.push(parseLine(buf));
      }
      buf = '';
    }
  }
  return out;
};
const known = new Map();
for (const f of readdirSync('data/effects').filter((x) => x.endsWith('.csv'))) {
  const [head, ...body] = rows('data/effects/' + f);
  for (const r of body) {
    const o = Object.fromEntries(head.map((k, i) => [k, r[i]]));
    (known.get(o.effect_id) ?? known.set(o.effect_id, []).get(o.effect_id)).push(o);
  }
}
const SPENDING = [...known.keys()].filter((id) => id.startsWith('spending_elasticity_') && !/_(rich|poorer)$/.test(id) === false);

// [tie_id, rho, rho_low, rho_high, basis, reason, members: [effect_id, direction] or [effect_id, direction, applies_to]]
const TIES = [
  ['spending_cut_after_job_loss', 0.7, 0.5, 0.85, 'judgement',
    'How much households cut spending when a job is lost comes from the same few US studies (Gruber; Ganong and Noel), and how much of extra income they spend (Fagereng and others) answers the same question: how many live from pay to pay. All deciles of mpc_by_band already move together in a draw.',
    [...Array.from({ length: 10 }, (_, i) => ['mpc_by_band', 1, 'd' + (i + 1), 0.5]), ['consumption_drop_benefits', 1], ['consumption_drop_no_income', 1], ['consumption_drop_job_loss', 1], ['consumption_drop_benefits_end', 1], ['consumption_drop_per_replacement', 1]]],
  ['slumps_hit_luxuries', 0.55, 0.3, 0.75, 'judgement',
    'All the spending elasticities come from the same few downturns (European slumps, the US in 2007-2009) by one method; if those slumps were unusual, for example a credit crunch that hit cars and furniture, the goods people can put off are all overstated and the necessities understated together.',
    SPENDING.map((id) => [id, null])],
  ['jobs_follow_sales', 0.8, 0.6, 0.9, 'study',
    'How fast jobs follow sales is estimated from the same Eurostat series by the same regression, in total and for industry and building.',
    [['jobs_per_output_first_year', 1], ['jobs_per_output_years', 1], ['jobs_per_output_years_industry', 1], ['jobs_per_output_years_building', 1]]],
  ['fiscal_multipliers', 0.8, 0.5, 0.9, 'judgement',
    'The three multipliers rest on the same literature and largely the same panels (Ilzetzki, Mendoza and Vegh; Ramey); Leeper, Traum and Walker show how much the long-run size depends on how monetary and fiscal policy work together, which moves them all.',
    [['fiscal_multiplier', 1], ['fiscal_multiplier_high_debt', 1], ['fiscal_multiplier_low_debt', 1]]],
  ['pay_scar', 0.7, 0.5, 0.85, 'judgement',
    'Lasting pay losses after a layoff come from the same mass-layoff studies and designs (Davis and von Wachter, Frenette, the California records), so a bias in how they pick laid-off workers moves all of them together.',
    [['lasting_pay_loss', 1], ['lasting_pay_loss_high_unemployment', 1], ['new_work_pay', -1], ['downgrade_share', 1]]],
  ['harm_after_job_loss', 0.6, 0.4, 0.8, 'judgement',
    'Deaths, alcohol, suicide and illness after job loss lean on the same Swedish and US plant-closure studies (Eliason and Storrie; Sullivan and von Wachter) and the European panel of Stuckler and others, with the same question of how much is cause and how much who loses a job.',
    [['mortality_after_job_loss', 1], ['mortality_after_job_loss_long', 1], ['alcohol_deaths_after_job_loss', 1], ['suicide_unemployment', 1], ['suicide_unemployment_population', 1], ['illness_after_job_loss', 1], ['mental_illness_unemployment', 1], ['crime_violent_unemployment', 1]]],
  ['retired_or_disabled', 0.5, 0.2, 0.7, 'judgement',
    'In the US survey a laid-off older person who stops working answers either retired or disabled; if the survey overcounts one it undercounts the other, and each band is counted the same way.',
    [['early_retirement_y15_44', 1], ['early_retirement_y45_54', 1], ['early_retirement_y55_59', 1], ['early_retirement_y60_64', 1], ['early_retirement_y65', 1],
      ['disabled_after_job_loss_y15_44', -1], ['disabled_after_job_loss_y45_54', -1], ['disabled_after_job_loss_y55_59', -1], ['disabled_after_job_loss_y60_64', -1], ['disabled_after_job_loss_y65', -1]]],
  ['informal_crowding', 1, 1, 1, 'formula',
    'What a newcomer to informal work adds is one minus how much informal pay falls: the same number, so one draw.',
    [['informal_pay_crowding', 1], ['informal_entry_added_output', -1]]],
  ['banking_crisis_depth', 0.55, 0.3, 0.75, 'judgement',
    'Bad loans, bank rescues and tighter credit are measured mostly in the same banking crises, above all 2008, so how deep those were sets them all.',
    [['company_default_output', 1], ['bank_rescue_cost_per_bad_loans', 1], ['loan_spread_bad_loans', 1], ['household_lending_tightening', 1], ['household_credit_supply', 1], ['credit_tightening', 1], ['bank_loss_given_default', 1]]],
  ['technology_spread', 0.7, 0.5, 0.9, 'judgement',
    'How fast new technology spreads, and how many years poorer countries lag, come from the same adoption curves and the same World Bank series.',
    [['use_half_years', 1], ['robots_half_years', 1], ['use_lag_years_rich', 1], ['use_lag_years_upper_middle', 1], ['use_lag_years_lower_middle', 1], ['use_lag_years_low', 1]]],
  ['worry_scale', 0.7, 0.4, 0.9, 'study',
    'The survey measures worry on a scale of its own: how much worry rises with unemployment, and how much expected unemployment rises with worry, are estimated from the same series, so where one is too high the other is too low.',
    [['worry_per_unemployment_rise', 1], ['worry_per_unemployment_level', 1], ['expected_unemployment_per_worry', -1]]],
  ['world_demand_prices', 0.7, 0.5, 0.85, 'study',
    'Energy, metal and food prices are tied to the same measure of world demand from the same World Bank price series, so an error in that measure moves all three.',
    [['energy_price_world_demand', 1], ['metal_price_world_demand', 1], ['food_price_world_demand', 1]]],
  ['slump_scar', 0.5, 0.2, 0.75, 'judgement',
    'Whether slumps leave lasting damage is one open question; studies that find a lasting output loss tend to find lasting losses of work and productivity too.',
    [['output_scar_share', 1], ['productivity_scar', 1], ['employment_scar', 1]]],
  ['training_programmes', 0.85, 0.7, 0.95, 'study',
    'The effects of training and job-search programmes after one, two and three years come from the same meta-analysis (Card, Kluve and Weber).',
    [['almp_employment_short', 1], ['almp_employment_medium', 1], ['almp_employment_long', 1]]],
  ['hiring_credits', 0.6, 0.4, 0.8, 'judgement',
    'What hiring credits do comes largely from the same French and Swedish studies; where they found many hires that would have happened anyway, they found fewer new jobs.',
    [['hiring_credit_jobs', 1], ['hiring_credit_anyway', -1], ['hiring_credit_after', 1], ['hiring_credit_slump', 1], ['hiring_credit_lasting', 1]]],
  ['infant_deaths', 0.7, 0.45, 0.9, 'study',
    'Girls and boys are estimated from the same surveys and the same swings of income in the same countries and years.',
    [['infant_deaths_income_girls', 1], ['infant_deaths_income_boys', 1]]],
  ['wealth_effects', 0.5, 0.2, 0.7, 'judgement',
    'Spending out of house and share wealth share a source (Slacalek) and a method.',
    [['wealth_effect_housing', 1], ['wealth_effect_stocks', 1]]],
];

const toward = (r) => {
  // For the luxuries group: goods that rise more than spending go to their high, the rest to their low.
  const d = Number(r.default);
  return d > 1 ? 1 : -1;
};
const out = [];
const seen = new Set();
for (const [tie, rho, lo, hi, basis, reason, members] of TIES) {
  for (const [id, dir, applies, ownRho] of members) {
    const recs = known.get(id);
    if (!recs) {
      throw new Error(tie + ': no effect ' + id);
    }
    const sel = applies ? recs.filter((r) => r.applies_to === applies) : recs;
    if (sel.length === 0) {
      throw new Error(tie + ': ' + id + ' has no row for ' + applies);
    }
    if (sel.every((r) => r.low === r.high)) {
      continue;
    }
    const key = id + ' ' + (applies ?? '');
    if (seen.has(key) || out.some((o) => o[1] === id && o[0] !== tie)) {
      throw new Error(id + ' is in two groups');
    }
    seen.add(key);
    const d = dir ?? toward(sel[0]);
    const src = [...new Set(sel.flatMap((r) => r.source_ids.split('|')))].join('|');
    out.push([tie, id, applies ?? '', d, ownRho ?? rho, ownRho ? Math.max(0, ownRho - 0.2) : lo, ownRho ? Math.min(1, ownRho + 0.2) : hi, basis, reason, src]);
  }
}
const csv = (h, list) => h + '\n' + list.map((r) => r.map(quote).join(',')).join('\n') + '\n';
mkdirSync('data/ties', { recursive: true });
writeFileSync('data/ties/effects.csv', csv('tie_id,effect_id,applies_to,direction,rho,rho_low,rho_high,basis,reason,source_ids', out));
writeFileSync('data/methods/effect_ties.csv', csv('method_id,title,explanation,formula,inputs', [['m_effect_ties', 'Effects that are likely wrong together',
  'Each effect has a range: a low and a high. When the model tries many settings, it usually picks each effect on its own. But some effects come from the same study, the same crises or the same channel. If one of them is too high, the others are probably off in the same way, or the opposite way. So we tie them into groups.\n\nHow a group works\nEach group has one common cause. Each effect in it leans on that cause by its rho, a share between 0 and 1. Its direction says whether it moves towards its high or towards its low when the cause is up. Two effects in a group move together by the product of their rhos.\n\nWhere the numbers come from\nOne group follows from a formula. A few come from the same estimate. The rest are our judgement, because studies rarely publish how their estimates move together.',
  'pull = rho x common + root(1 - rho x rho) x own; place in range = direction x pull; together = rho of one x rho of other x direction of one x direction of other',
  [...new Set(out.map((r) => r[1]))].join('|')]]));
const TEX = ['m_effect_ties', '\\text{pull} = \\rho \\times \\text{common} + \\sqrt{1 - \\rho^2} \\times \\text{own}; \\quad \\text{place in range} = \\text{direction} \\times \\text{pull}; \\quad \\text{together} = \\rho_1 \\rho_2 \\, \\text{direction}_1 \\text{direction}_2', 'common: the draw the group shares; own: the draw of the effect alone; both standard normal'];
// A formula that someone has since written in symbols stays as it is: only a missing one is added.
const formulas = readFileSync('data/formulas/methods.csv', 'utf8').split('\n').filter(Boolean);
const written = formulas.some((l) => l.startsWith(TEX[0] + ','));
writeFileSync('data/formulas/methods.csv', [...formulas, ...(written ? [] : [TEX.map(quote).join(',')])].join('\n') + '\n');
const by = {};
for (const r of out) {
  by[r[0]] = (by[r[0]] ?? 0) + 1;
}
console.log(JSON.stringify({ rows: out.length, groups: Object.keys(by).length, by }));
await save();
