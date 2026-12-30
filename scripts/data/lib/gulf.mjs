// Workers by citizenship as the statistics offices of the Gulf publish them. Every reader checks that the parts add up to the total of
// the office and stops the script if they don't.
import { readFileSync } from 'node:fs';
import { readXlsx } from './office.mjs';

const same = (what, a, b) => {
  if (a !== b) {
    throw new Error(what + ': ' + a + ' is not ' + b);
  }
};
const sum = (list) => list.reduce((a, b) => a + b, 0);

/** The rows of the first sheet with that title in a row of its own (a list of contents has numbers beside it), without empty cells. */
const sheetWith = (path, words) => {
  for (let i = 1; i <= 40; i++) {
    let rows;
    try {
      rows = readXlsx(path, 'xl/worksheets/sheet' + i + '.xml');
    } catch {
      continue;
    }
    const cells = rows.map((r) => Array.from(r ?? [], (c) => String(c ?? '').replace(/\s+/g, ' ').trim()).filter(Boolean));
    if (cells.slice(0, 8).some((r) => r.length === 1 && words.test(r[0]))) {
      return cells;
    }
  }
  throw new Error(path + ': no sheet with ' + words);
};
const rowOf = (rows, label) => {
  const r = rows.find((x) => label.test(x[0]));
  if (!r) {
    throw new Error('no row ' + label);
  }
  return r.slice(1).map(Number);
};

export const SAUDI_REGISTERS =
  'https://www.stats.gov.sa/documents/20117/2435273/Register-based+Labour+Market+Statistics-+Q2+2026+EN.xlsx/fbbb6b2c-5d38-ae17-3cab-a54c3df75356';
/** Register-based Labour Market Statistics, second quarter of 2026: social insurance, civil service, workers in homes. */
export const saudiRegisters = (path) => {
  const all = sheetWith(path, /nationality, sex and Adopted Regulations/);
  const [civil, insured, homes] = [/^Civil Service$/, /^Social Insurance$/, /^Domestic worker/].map((l) => rowOf(all, l));
  // Each row: Saudis, others and all, each as men, women and total.
  const [saudi, foreign, total] = [2, 5, 8].map((i) => civil[i] + insured[i] + homes[i]);
  same('Saudi Arabia', saudi + foreign, total);

  const occ = sheetWith(path, /insurance by nationality, sex and Main Groups of Occupations/);
  const majors = [/^Managers/, /^Professionals/, /^Technicians/, /^Clerical/, /^Service and sales/, /^Skilled agri/, /^Craft/, /^Plant/, /^Elementary/, /^Other Occu/].map((l) => rowOf(occ, l));
  same('Saudi occupations, others', sum(majors.map((r) => r[5])), insured[5]);
  same('Saudi occupations, all', sum(majors.map((r) => r[8])), insured[8]);
  const inHomes = sheetWith(path, /domestic workers by Sex and Main Groups/);
  // Workers in homes by ISCO-08 major group: drivers 8; cleaners and servants 9; housekeepers, cooks, guards and nannies 5; gardeners 6; tailors 7; nurses 3.
  const jobs = [[/^Drivers/, 8], [/^Servants/, 9], [/^Housekeeper/, 5], [/^Cookers/, 5], [/^House guards/, 5], [/^Farmers/, 6], [/^Home Tailors/, 7], [/^Nurses/, 3], [/^Private teachers/, 5]].map(([l, major]) => [major, rowOf(inHomes, l)[2]]);
  same('Saudi workers in homes', sum(jobs.map(([, n]) => n)), homes[5]);
  const byMajor = Object.fromEntries(majors.slice(0, 9).map((r, i) => {
    const more = sum(jobs.filter(([major]) => major === i + 1).map(([, n]) => n));
    return [i + 1, (r[5] + more) / (r[8] + more)];
  }));
  return { saudi, foreign, total, civil: civil[5], insured: insured[5], homes: homes[5], byMajor };
};

export const OMAN_BULLETIN = 'https://api.ncsi.gov.om/uploads/xls/monthly_statistical_bulletin__december_2026_1798007908.xlsx';
/** Monthly Statistical Bulletin, December 2026, tables 17 to 19. Columns: change in percent, November 2026, October 2026, end of 2025. */
export const omanWorkers = (path) => {
  const [own, others, work] = [/^17 - Omanis Workers/, /^18 - Expatriates Workers/, /^19 - Expatriates Workers by Economic/].map((w) => sheetWith(path, w));
  const count = (rows, label) => rowOf(rows, label)[1];
  const sectors = [/^Government/, /^Private/, /^Family/, /^Communal/, /^Other$/];
  const [omani, foreign] = [own, others].map((rows) => count(rows, /^Total Workers/));
  same('Omanis by sector', sum(sectors.map((l) => count(own, l))), omani);
  same('Others by sector', sum(sectors.map((l) => count(others, l))), foreign);
  // The bulletin has its own nine groups. The engineering occupations, basic and auxiliary, hold trades and most labourers.
  const labels = [[/^Administration , Directors/, [1]], [/^Scientific, Technical & Human Matters/, [2]], [/^Scientific,Technical & Human Subjects/, [3]], [/^Clerical/, [4]], [/^(Sales|Service) Occ/, [5]], [/^Agriculture, Stock/, [6]], [/^Industrial , Chemical/, [8]], [/^Principal And Auxiliary/, [7, 9]]];
  const byMajor = {};
  const [seen, seenOwn] = [[], []];
  for (const [label, codes] of labels) {
    const [f, o] = [work, own].map((rows) => sum(rows.filter((r) => label.test(r[0])).map((r) => Number(r[2]))));
    seen.push(f);
    seenOwn.push(o);
    for (const major of codes) {
      byMajor[major] = f / (f + o);
    }
  }
  same('Omanis by occupation', sum(seenOwn), omani);
  same('Others by occupation, without the state', sum(seen), foreign - count(others, /^Government/));
  return { omani, foreign, total: omani + foreign, byMajor };
};

export const KUWAIT_FRONT = 'https://lmis.csb.gov.kw/Default.aspx';
export const KUWAIT_BOARD = 'https://lmis.csb.gov.kw/MainDashBoard.aspx';
/** The counters on the front page of the labour market site, against the dashboard of the same office. */
export const kuwaitWorkers = (front, board) => {
  const page = readFileSync(front, 'utf8');
  const at = (id) => {
    const m = new RegExp("data-max='(\\d+)'></h2>\\s*<p[^>]*>\\s*<span id=\"MainContent_" + id + '"[^>]*>([^<]*)').exec(page);
    if (!m) {
      throw new Error('Kuwait: no counter ' + id);
    }
    return { n: Number(m[1]), day: /\d\d-\d\d-\d{4}/.exec(m[2])?.[0] };
  };
  const [ownState, ownPrivate, state, companies, homes] = ['lblpublickw', 'lblprivitekw', 'lblpublicNonkw', 'lblpriviteNonkw', 'lbl_rpt11'].map(at);
  const days = new Set([ownState, ownPrivate, state, companies, homes].map((c) => c.day));
  same('Kuwait: days', days.size, 1);
  const [kuwaiti, foreign] = [ownState.n + ownPrivate.n, state.n + companies.n];
  const text = readFileSync(board, 'utf8').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  const [, men, women, otherMen, otherWomen] = /(\d{5,}) الكويتيين الذكور (\d{5,}) الكويتيين الإناث (\d{5,}) الغير كويتيين الذكور (\d{5,}) الغير كويتيين الإناث/.exec(text).map(Number);
  same('Kuwaitis', kuwaiti, men + women);
  same('Kuwait, others', foreign, otherMen + otherWomen);
  return { kuwaiti, foreign: foreign + homes.n, homes: homes.n, total: kuwaiti + foreign + homes.n, day: [...days][0] };
};
