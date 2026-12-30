// The ILO's modelled employment by kind of business and by occupation, read again from ILOSTAT and compared with ours.
// Prints what differs. --write adds the rows that nobody else has read again to data/checks/again_model_ilo.csv.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { facts, root, table } from './facts.mjs';

const TABLES = {
  employment_by_isic_section: ['EMP_2EMP_SEX_ECO_NB_A', 'ECO_ISIC4_', 1000],
  employment_by_isco: ['EMP_2EMP_SEX_OCU_NB_A', 'OCU_ISCO08_', 1000],
  participation_rate: ['EAP_2WAP_SEX_AGE_RT_A', 'AGE_YTHADULT_YGE15', 0.01],
};
const seen = new Set(
  readdirSync(join(root, 'data/checks'))
    .filter(name => name.endsWith('.csv') && name !== 'again_model_ilo.csv')
    .flatMap(name => table(`data/checks/${name}`))
    .filter(row => ['recalculated', 'source_reread', 'second_source'].includes(row.check) && row.result !== 'no_second_source')
    .map(row => [row.iso3, row.indicator, row.category].join('/')),
);
const rows = [];
for (const [indicator, [id, start, unit]] of Object.entries(TABLES)) {
  const read = new Map();
  for (const line of readFileSync(join(root, `data/raw/again-ilostat-modelled/${id}.csv`), 'utf8').split('\n')) {
    const [iso3, , , sex, what, year, value] = line.split(',');
    if (sex === 'SEX_T' && what.startsWith(start) && value !== '') {
      read.set([iso3 === 'X01' ? 'WLD' : iso3, what.slice(start.length), year].join('/'), Number(value) * unit);
    }
  }
  const own = facts.filter(f => f.indicator === indicator && f.quality === 'modelled');
  let off = 0;
  for (const fact of own) {
    const again = read.get([fact.iso3, fact.category, fact.year].join('/'));
    const percent = again === undefined ? undefined : fact.value === again ? 0 : ((fact.value - again) / again) * 100;
    const good = percent !== undefined && (Math.abs(percent) <= 0.5 || Math.abs(fact.value - again) <= 0.0001);
    if (!good) {
      off++;
      if (off <= 8) {console.log('  ', fact.iso3, indicator, fact.category, fact.year, 'ours', fact.value, 'again', again);}
    }
    const by = [fact.iso3, indicator, fact.category].join('/');
    if (again !== undefined && !seen.has(by) && !seen.has([fact.iso3, indicator, ''].join('/'))) {
      rows.push([fact.iso3, indicator, fact.category, 'source_reread', fact.source_id, Number(again.toPrecision(8)), Number(percent.toFixed(2)), good ? 'agrees' : 'differs_open',
        'model-architect-1', '2026-12-29', `Read again at ILOSTAT in table ${id} for ${fact.year}.`].join(','));
    }
  }
  console.log(indicator, own.length, 'numbers,', off, 'differ');
}
console.log(rows.length, 'that nobody else has read again');
if (process.argv[2] === '--write') {
  writeFileSync(join(root, 'data/checks/again_model_ilo.csv'), ['iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note', ...rows, ''].join('\n'));
}
