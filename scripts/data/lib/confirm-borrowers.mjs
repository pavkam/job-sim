// Distinguish the currency of all credit from the currency of lending to companies alone.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { holds, pdf } from './finance-data.mjs';
import { readXlsx } from './office.mjs';

export function businessLimit(rows, period) {
  const [, unit, header, , names] = rows;
  holds(unit.join(' '), 'mln. of KZT, at the end of period');
  holds(header.join(' '), 'Reporting period', 'Total');
  const at = word => names.findIndex(n => n?.trim().toLowerCase().startsWith(word));
  const obs = rows.filter(row => row[1] === period);
  assert.equal(obs.length, 1, period);
  const data = obs[0];
  const cell = i => {
    assert(data[i]?.trim() && Number.isFinite(+data[i]), 'Missing amount at ' + period);
    return +data[i];
  };
  const local = cell(at('national currency'));
  const foreign = cell(at('foreign currency'));
  const business = cell(at('business'));
  const persons = cell(names.findIndex(n => n?.includes('for purposes not related')));
  assert(
    local > 0 &&
      foreign >= 0 &&
      business > 0 &&
      persons >= 0 &&
      Math.abs(local + foreign - cell(2)) < 0.01 &&
      Math.abs(persons + business - cell(2)) < 0.01,
  );
  return Math.min(1, foreign / business);
}

export function confirm(r) {
  const loans = (iso, category = 'companies') =>
    r.known(iso, 'loans_in_foreign_currency_by_borrower', category);
  const book = readXlsx('data/raw/market_loans/kaz.xlsx');
  const kaz = loans('KAZ');
  assert.match(kaz.locator, /November 2026/);
  const limit = businessLimit(book, '11.26');
  assert.notEqual(limit, businessLimit(book, '10.26'));
  r.add(
    kaz,
    limit,
    'STB, 11.26, published 25 December. The November row matches both cited amounts. October gives 27.9%. Assigning all foreign lending to businesses including sole proprietors sets an upper bound.',
    { rounded: +limit.toPrecision(3) },
  );
  const uzb = pdf('market_loans/cbu_fsr_2025');
  holds(
    uzb,
    'January 1, 2026, corporate loans rose by 8% year-on-year, reaching UZS 383.7 trillion',
    'outstanding FX loans in UZS equivalent reached UZS 236.8 trillion',
    'corporate loans extended in UZS reached 16%, amounting to UZS 146.9 trillion',
  );
  r.add(
    loans('UZB'),
    236.8 / (236.8 + 146.9),
    'The two currency amounts sum to the 383.7 trillion soum corporate balance at 1 January 2026. State enterprises are included.',
    { rounded: +(236.8 / 383.7).toPrecision(3) },
  );
  const file = 'market_loans/tcmb_fsr_2026_2';
  assert.equal(
    createHash('sha256')
      .update(readFileSync('data/raw/' + file))
      .digest('hex'),
    '71f2f564bc2f8aaaf4946043b4133e967b5e7a77f5fb187ad215c35269d860aa',
  );
  holds(pdf(file), 'Ağustos 2025 Ağustos 2026', '35,7', '34,2', 'Yurt İçi Krediler');
  r.add(
    loans('TUR'),
    34.2 / (34.2 + 35.7),
    'Read the last share column of table III.2.1, August 2026, page 19. Bank rows only, leaving out securities, nonbanks and creditors abroad.',
    { rounded: +(34.2 / (34.2 + 35.7)).toPrecision(3) },
  );
  const decree = pdf('market_loans/tur_decree_32');
  for (const origin of ['içinden', 'dışından']) {
    holds(
      decree,
      "(6) Türkiye'de yerleşik gerçek kişilerce yurt " + origin + ' döviz kredisi kullanılamaz.',
    );
  }
  r.add(
    loans('TUR', 'households'),
    0,
    'Articles 17 and 17/A, paragraph 6. The restriction on resident individuals covers lenders at home and abroad. This is a legal proxy for the stock.',
  );
}
