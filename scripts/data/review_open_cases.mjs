// Two open cases: the inflation target of the Dominican Republic, and workers from abroad in Singapore.
// node scripts/data/review_open_cases.mjs [--write] [--verify]. The pages lie in data/raw/g14, see docs/research/job_choices.md.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { review } from './lib/review-edition.mjs';

const text = name =>
  readFileSync('data/raw/g14/' + name, 'utf8')
    .replaceAll(/<(script|style)[\s\S]*?<\/\1>/g, ' ')
    .replaceAll(/<[^>]+>/g, ' ')
    .replaceAll(/&nbsp;|&#160;/g, ' ')
    .replaceAll(/&#x27;|&#39;/g, "'")
    .replaceAll(/&plusmn;|&#177;/g, '±')
    .replaceAll(/\s+/g, ' ');
const numbers = (from, rule) => {
  const found = rule.exec(from);
  assert(found, 'Not on the page: ' + rule);
  return found.slice(1).map(one => Number(one.replaceAll(',', '')));
};
const inWords = count => String(Math.round(count)).replaceAll(/\B(?=(\d{3})+$)/g, ',');
const places = (value, count) => Number(value.toFixed(count));
const edition = await review(['inflation_target', 'foreign_worker_share', 'noncitizen_worker_share'], 'dev-2', '2027-01-02');

{
  const news = text('diario.html');
  const council = text('dominican.html');
  const [middle, either] = numbers(news, /rango meta de (\d\.\d+) % ± (\d\.\d+) %/);
  const [was, is] = numbers(news, /de (\d\.\d+) % a (\d\.\d+) % anual/);
  assert.deepEqual(numbers(council, /rango meta de (\d\.\d+) % ± (\d\.\d+) %/), [middle, either]);
  assert.deepEqual(numbers(council, /\(TPM\) en (\d\.\d+) % anual/), [was]);
  assert(/dic\. 30, 2026/.test(news) && is !== middle);
  const source = 'diario_libre_dom_rate';
  edition.sources.push({
    source_id: source,
    title: 'The central bank raises its policy rate to 5.75%, 30 December 2026 (in Spanish)',
    publisher: 'Diario Libre',
    url: 'https://www.diariolibre.com/economia/macroeconomia/2026/12/30/el-bcrd-aumenta-su-tasa-de-interes-a-575--anual/3762457',
    accessed: '2027-01-02',
    licence: 'quoted for an individual finding. The publisher keeps its rights to the article.',
  });
  edition.add(
    edition.known('DOM', 'inflation_target'),
    middle / 100,
    'The newspaper’s report on the decision of 30 December 2026 gives the target range as ' + middle + '% ± ' + either + '%. So ' + middle + '% is the middle and ' + either + ' point the half-width. The policy rate, raised from ' + was + '% to ' + is +
      '% that day, is another number. The council of Central American central banks gives the same target in its report of 2 December. Both pass on what the bank says',
    { check: 'second_source', source, year: 2026 },
  );
}
{
  const [foreign] = numbers(text('sgp_numbers.html'), /Total foreign workforce (?:[\d,]+ ){4}([\d,]+) [\d,]+ Total/);
  assert(/Pass type Dec 2021 Dec 2022 Dec 2023 Dec 2024 Dec 2025 Jun 2026/.test(text('sgp_numbers.html')));
  const residents = 1000 * numbers(text('sgp.html'), /Mid-Year 2026 2025 2024 .*?Resident Labour Force \('000\) [\d,.]+ ([\d,.]+) /)[0];
  const atWork = text('sgp_emp.html');
  const everybody = 1000 * numbers(atWork, /Employment Level as at Year-end \('000\) n\.a\. ([\d,.]+) /)[0];
  const share = foreign / (foreign + residents);
  const employed = foreign / everybody;
  console.log('Singapore', { foreign, residents, share, everybody, employed });
  for (const indicator of ['foreign_worker_share', 'noncitizen_worker_share']) {
    const fact = edition.known('SGP', indicator);
    edition.add(
      fact,
      share,
      'We read both tables of the ministry: ' + inWords(foreign) + ' people on a work pass in December 2025, and ' + inWords(residents) + ' residents in the labour force in the middle of 2025. The second count includes residents who look for a job, and the two are half a year apart. Of the ' + inWords(everybody) +
        ' people in work at the end of 2025, by the ministry’s table of employment, they are ' + places(100 * employed, 2) + '%',
      { check: 'source_reread', rounded: places(share, 4), year: 2025 },
    );
  }
}
console.log(edition.checks.length, 'of 3 checked');
if (process.argv.includes('--write')) {
  process.argv.push('--apply');
}
await edition.save();
