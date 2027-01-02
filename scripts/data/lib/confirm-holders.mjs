// Check the debt owed to each sector. Rebuild monetary claims in local currency,
// and compare external claims in dollars only with a dollar denominator.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { total } from './review-edition.mjs';
import { raw, json, pdf, holds, html, observation } from './finance-data.mjs';

const root = 'debt_holders/';
const text = name => raw(root + name);
const data = name => json(root + name + '.json');
const local = ['central_bank', 'banks', 'funds'];
const categories = ['abroad', ...local, 'others'];
const four = n => Number(n.toPrecision(4));

export function bookShares(abroad, claims) {
  const sum = total(local.map(s => claims[s]));
  assert(abroad >= 0 && abroad <= 1 && sum + abroad <= 1.1 && local.every(s => claims[s] >= 0));
  const available = 1 - abroad;
  const home = Object.fromEntries(
    local.map(s => [s, sum > available ? (claims[s] / sum) * available : claims[s]]),
  );
  return { abroad, ...home, others: Math.max(0, available - sum) };
}

function series(name, test) {
  const [first, ...rest] = text(name + '.csv')
    .trim()
    .split(/\r?\n/);
  const labels = first.split(',');
  const idx = labels.indexOf('OBS_VALUE');
  const seen = new Map();
  for (const line of rest) {
    const cells = line.split(',', idx + 1);
    const cell = k => cells[labels.indexOf(k)];
    if (!cell('OBS_VALUE')) {
      continue;
    }
    assert.equal(cell('FREQUENCY'), 'A');
    const code = test(cell('INDICATOR'), cell('TYPE_OF_TRANSFORMATION'));
    const key = [cell('COUNTRY'), cell('TIME_PERIOD'), code].join('/');
    assert(!seen.has(key), key);
    seen.set(key, Number(cell('OBS_VALUE')));
  }
  return (iso, year, kind) => seen.get([iso, year, kind].join('/'));
}

function centralAndLocal() {
  const weo = series('weo_debt', id => id);
  const owed = (iso, year, amount) =>
    (weo(iso, year, amount) * weo(iso, year, 'GGXWDG_NGDP')) / 100;
  const tables = new Map(
    local.map(h => [
      h,
      series('mfs_' + h, (id, unit) => {
        assert.equal(unit, 'XDC');
        const sector = id.match(/_A_ACO_(S1311MIXED|S13M1)_/);
        assert(sector, id);
        return sector[1];
      }),
    ]),
  );
  const share = (iso, y, h) => {
    const get = tables.get(h);
    const main = get(iso, y, 'S1311MIXED');
    if (main === undefined) {
      return undefined;
    }
    return (main + (get(iso, y, 'S13M1') ?? 0)) / owed(iso, y, 'NGDP');
  };
  const quarterly = new Map();
  for (const { variable, value } of data('qeds_state').source.data) {
    if (!Number.isFinite(value)) {
      continue;
    }
    const lookup = field => variable.find(v => v.concept === field).id;
    const date = lookup('Time').match(/^YR(20\d\d)Q4$/);
    if (date) {
      assert.equal(lookup('Series'), 'DT.DOD.DECT.CD.GG.AR.US');
      quarterly.set(lookup('Country') + date[1], value);
    }
  }
  holds(pdf(root + 'tw_edebt.pdf'), '2025 243,950 21,738 757 20,981');
  quarterly.set('TWN2025', 757e6);
  const guaranteed = new Map(
    data('wb_public_abroad')[1]
      .filter(o => Number.isFinite(o.value))
      .map(o => {
        assert.equal(o.indicator.id, 'DT.DOD.DPPG.CD');
        return [o.countryiso3code + o.date, o.value];
      }),
  );
  const nonresident = (iso, year) => quarterly.get(iso + year) / owed(iso, year, 'NGDPD');
  const guaranteedShare = (iso, year) => guaranteed.get(iso + year) / owed(iso, year, 'NGDPD');
  return { share, nonresident, guaranteedShare };
}

function european(t, geo, time) {
  const amount = sector2 =>
    observation(t, {
      sector2,
      geo,
      time,
      freq: 'A',
      sector: 'S13',
      na_item: 'GD',
      maturity: 'TOTAL',
      unit: 'MIO_NAC',
    });
  const gross = amount('S1_S2');
  assert(gross > 0, geo);
  const values = ['S2', 'S121', 'S122_S123', 'S124-S129'].map(amount);
  assert(values.every(x => Number.isFinite(x) && x >= 0));
  const others = Math.max(0, gross - total(values));
  return Object.fromEntries([...values, others].map((x, i) => [categories[i], x / gross]));
}

function british() {
  const dmo = pdf(root + 'dmo_jul_sep26.pdf');
  holds(
    dmo,
    'Gilt holdings (£mn, market values) Q3 2025 Q4 2025 Q1 2026 Q2 2026 Q2 2026 (%)',
    'Insurance companies and pension funds 437,139 446,922 443,425 478,396',
    'Overseas 709,279 737,355 739,088 757,306',
    'Bank of England (Asset Purchase Facility) 393,760 398,664 365,868 365,766',
    'corporations 382,314 431,798 408,269 407,070',
    'Monetary financial institutions 212,202 220,413 238,111 254,068',
    'households 2,962 3,012 2,952 2,883',
    'Local authorities and public corporations 995 995 978 978',
    'TOTAL 2,138,651 2,239,159 2,198,691 2,266,467',
  );
  const all = 2266467;
  const direct = { central_bank: 365766, banks: 254068, funds: 478396 + 407070, abroad: 757306 };
  const left = all - total(Object.values(direct));
  assert(Math.abs(left - 2883 - 978) <= 1);
  return Object.fromEntries(
    Object.entries({ ...direct, others: left }).map(([k, v]) => [k, v / all]),
  );
}

function american() {
  const columns = new Map();
  for (const name of ['F3_2_s', 'F3_4_s']) {
    const lines = execFileSync(
      'unzip',
      ['-p', 'data/raw/' + root + 'z1.zip', 'csv/' + name + '.csv'],
      { encoding: 'utf8' },
    )
      .trim()
      .split(/\r?\n/);
    const filled = lines.filter(line => line.startsWith('2026:Q3,'));
    assert.equal(filled.length, 1);
    const values = filled[0].split(',');
    lines[0].split(',').forEach((key, i) => columns.set(key, +values[i]));
  }
  const sum = (...codes) => total(codes.map(k => columns.get(k + '.Q')));
  const all = sum('FL893061105', 'FL893062005');
  const sectors = {
    abroad: sum('LM263061105', 'LM263062003'),
    central_bank: sum('LM713061103'),
    banks: sum(
      'LM763061100',
      'LM763062005',
      'LM753061103',
      'LM753062003',
      'LM743061103',
      'LM743062003',
      'LM473061105',
      'LM473062005',
      'LM733061103',
    ),
    others: sum(
      'LM153061105',
      'LM153062005',
      'LM103061103',
      'LM103062003',
      'LM113061003',
      'LM113062003',
      'LM213061103',
      'LM213062003',
    ),
  };
  return Object.fromEntries(
    Object.entries({ ...sectors, funds: all - total(Object.values(sectors)) }).map(([k, v]) => [
      k,
      v / all,
    ]),
  );
}
function indian(abroad) {
  const doc = text('rbi_owner.html');
  const rows = [...doc.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi)].map(m => html(m[1]));
  holds(
    html(doc),
    '47. Ownership Pattern of Central and State Governments Securities Date : Nov 25, 2026',
  );
  let gross = 0;
  const sums = { banks: 0, funds: 0, others: 0, central_bank: 0, abroad: 0 };
  for (const letter of ['A', 'B', 'C']) {
    const index = rows.findIndex(x => x.startsWith('(' + letter + ') Total (in'));
    assert(index >= 0 && rows.slice(index - 6, index).includes('Jun. Sep. Dec. Mar. Jun.'));
    const amount = Number(rows[index].split(' ').at(-1));
    const parts = rows.slice(index + 1, index + 13);
    let points = 0;
    for (const [j, row] of parts.entries()) {
      assert(row.startsWith(j + 1 + '. '), row);
      const value = Number(row.split(' ').at(-1));
      points += value;
      const sector =
        j < 3
          ? 'banks'
          : j < 8
            ? 'funds'
            : j === 9
              ? 'abroad'
              : j === 10
                ? 'central_bank'
                : 'others';
      sums[sector] += (value * amount) / 100;
    }
    assert(Math.abs(points - 100) < 0.061);
    gross += amount;
  }
  const scale = (1 - abroad) / (gross - sums.abroad);
  return Object.fromEntries(categories.map(k => [k, k === 'abroad' ? abroad : sums[k] * scale]));
}

export function confirm(r) {
  const indicator = 'public_debt_held_by';
  const rows = r.facts.filter(f => f.indicator === indicator);
  const byISO = Object.groupBy(rows, f => f.iso3);
  const eu = data('eurostat_holders');
  const geo = Object.fromEntries(data('wb_countries')[1].map(x => [x.id, x.iso2Code]));
  geo.GRC = 'EL';
  const { share, nonresident, guaranteedShare } = centralAndLocal();
  const years = ['2025', '2024', '2023'];
  const foreign = (iso, y) => {
    const direct = r.known(iso, 'public_debt_held_abroad');
    if (direct) {
      return [+direct.value, 'Recorded foreign share for ' + direct.year + '.'];
    }
    for (const date of years) {
      const a = nonresident(iso, date);
      if (a >= 0 && a <= 0.98) {
        return [
          a,
          (iso === 'TWN'
            ? 'Central bank external public debt'
            : 'Q4 general government external debt') +
            ' divided by gross debt in dollars, ' +
            date +
            '.',
        ];
      }
    }
    return [
      guaranteedShare(iso, y),
      'World Bank public and publicly guaranteed debt over gross debt in dollars, ' +
        y +
        '. This can include private borrowers.',
    ];
  };
  const all = Object.keys(byISO).filter(iso => iso !== 'WLD');
  const weight = iso =>
    Number(r.known(iso, 'public_debt')?.value ?? 0) * Number(r.known(iso, 'gdp')?.value ?? 0);
  for (const [iso, group] of Object.entries(byISO)) {
    const pending = group.filter(f => r.state(f) !== 'current');
    if (!pending.length) {
      continue;
    }
    const { year, source_id: source } = pending[0];
    assert(group.length === 5 && group.every(f => f.year === year && f.source_id === source));
    if (iso === 'WLD') {
      for (const f of pending) {
        const numerator = total(
          all.map(c => weight(c) * Number(r.known(c, indicator, f.category).value)),
        );
        r.add(
          f,
          four(numerator / total(all.map(weight))),
          'Weighted the ' +
            all.length +
            ' country shares by nominal GDP times the public debt ratio. Missing size carries zero weight.',
        );
      }
      continue;
    }
    if (source === 'ours_fill') {
      for (const f of pending) {
        if (f.category === 'abroad') {
          const [part, where] = foreign(iso, year);
          r.add(
            f,
            four(part),
            where +
              ' The external amount was available even where domestic creditors had to be estimated.',
          );
        } else {
          assert(['central_bank', 'banks'].includes(f.category) && f.locator.includes(f.category));
          const sourceYear = years.find(y => share(iso, y, f.category) > 0);
          assert(sourceYear, iso);
          r.add(
            f,
            four(share(iso, sourceYear, f.category)),
            'Recomputed reported central plus local claims against nominal debt, ' +
              sourceYear +
              '. The country median applies only to the unreported sectors.',
          );
        }
      }
      continue;
    }
    let parts, note;
    switch (source) {
      case 'imf_mfs': {
        const y = years.find(
          t => share(iso, t, 'central_bank') >= 0 && share(iso, t, 'banks') >= 0,
        );
        assert.equal(y, year, iso);
        const [a, where] = foreign(iso, y);
        const claims = Object.fromEntries(local.map(h => [h, share(iso, y, h) ?? 0]));
        parts = bookShares(a, claims);
        note =
          where +
          ' Rebuilt domestic holdings from annual claims on central and local government in local money, ' +
          y +
          '.';
        if (!claims.funds) {
          note += ' Unreported funds remain in other creditors.';
        }
        if (total(Object.values(claims)) > 1 - a) {
          note += ' Reduced domestic claims proportionally to fit the balance after foreign debt.';
        }
        break;
      }
      case 'eurostat_gov_10dd_ggd':
        parts = european(eu, geo[iso], year);
        note =
          'Eurostat general government GD, all maturities, millions in local currency. Nonresidents and three domestic financial groups divided by all holders. Other creditors take the balance.';
        break;
      case 'rbi_holders':
        assert.equal(iso, 'IND');
        parts = indian(nonresident('IND', '2025'));
        note =
          'Series 47. Weighted June 2026 central, state and bill shares by face amounts. Dealers count with banks. Removed portfolio investors before fitting resident shares to the balance after Q4 2025 external debt.';
        break;
      case 'uk_dmo_holders':
        parts = british();
        note =
          'DMO Q2 2026 gilts, market values. The joint other finance and private company line counts with funds. The residual agrees with households and local bodies within £1 million.';
        break;
      case 'us_fed_z1':
        parts = american();
        note =
          'Z.1 2026 Q3. Pooled Treasury and municipal assets before division, separating nonresidents, the central bank, depositories and nonfinancial holders. Remaining finance includes funds.';
        break;
      default:
        throw new Error(source);
    }
    assert(Math.abs(total(Object.values(parts)) - 1) < 0.001, iso);
    for (const f of pending) {
      r.add(f, four(parts[f.category]), note);
    }
  }
}
