// What the statistics offices of Japan and Taiwan say people earn by occupation. Reads files that pay_of_rich_countries.mjs has fetched.
import { JOBS_OF_JAPAN } from './jobs_of_japan.mjs';
import { readXlsx } from './office.mjs';
import { pdfText } from './pdf.mjs';

const plain = (text) => text.normalize('NFKC').replace(/\s+/g, '');
const all = (list, of) => list.reduce((total, one) => total + of(one), 0);

/** Rows of both sexes together: the name of the job in the second column, then numbers. The men come after and begin with the word for them. */
function jobs(path, take) {
  const found = new Map();
  for (const row of readXlsx(path)) {
    const name = plain(String(row[1] ?? '')).replace(/^男女計/, '');
    if (/^男/.test(name)) {
      break;
    }
    const one = take(row.map(Number));
    if (name && one.people > 0 && one.pay > 0) {
      found.set(name, one);
    }
  }
  return found;
}

/**
 * Japan: pay for a year by occupation of ours, in thousand yen, and how many the survey stands for. Full-time and part-time staff together:
 * twelve months of regular pay with overtime and the yearly bonus, or an hour's pay by hours by days by twelve and the bonus.
 */
export function japan(fullTime, partTime) {
  const full = jobs(fullTime, (n) => ({ pay: 12 * n[7] + n[9], people: 10 * n[10] }));
  const part = jobs(partTime, (n) => ({ pay: (12 * n[5] * n[6] * n[7]) / 1000 + n[8], people: 10 * n[9] }));
  const named = new Set(Object.values(JOBS_OF_JAPAN).flat().map(plain));
  const lost = [...named].filter((name) => !full.has(name));
  const extra = [...full.keys(), ...part.keys()].filter((name) => !named.has(name));
  if (lost.length > 0 || extra.length > 0) {
    throw new Error('Japan: not in the table: ' + lost.join(', ') + '; not placed: ' + extra.join(', '));
  }
  return new Map(Object.entries(JOBS_OF_JAPAN).map(([id, names]) => {
    const rows = names.flatMap((name) => [full.get(plain(name)), part.get(plain(name))].filter(Boolean));
    const people = all(rows, (r) => r.people);
    return [id, { pay: all(rows, (r) => r.pay * r.people) / people, people, partTime: all(names, (name) => part.get(plain(name))?.people ?? 0) / people }];
  }));
}

/** The numbers of the first line of a table that begins with these words, after a line that has the title. */
function line(text, title, start, count) {
  const lines = text.split('\n');
  const from = lines.findLastIndex((l) => plain(l).startsWith(plain(title)));
  const numbers = lines.slice(from + 1).filter((l) => plain(l).startsWith(plain(start))).map((l) => l.replace(/,/g, '').match(/\d+(?:\.\d+)?/g)?.map(Number) ?? []).find((n) => n.length > 0);
  if (from < 0 || numbers?.length !== count) {
    throw new Error('Taiwan: ' + title + ', ' + start + ' has ' + (numbers?.length ?? 0) + ' numbers, not ' + count);
  }
  return numbers;
}

/** Taiwan: pay for a year by first digit of the occupation, in ten thousand dollars. The survey joins craft and machine workers and leaves out farming. */
export function taiwanYear(pdf) {
  const [mgr, prof, tech, office, service, craft, simple] = line(pdfText(pdf, true), '表3 全時受僱員工年薪', '工業及服務業', 7);
  return { 1: mgr, 2: prof, 3: tech, 4: office, 5: service, 7: craft, 8: craft, 9: simple };
}
/** Taiwan: regular pay for a month by first digit, everybody who is employed, in dollars. Craft, machine and simple work are one number. */
export function taiwanMonth(pdf) {
  const text = pdfText(pdf, true);
  const of = (start) => line(text, '表10-1', start, 7)[1];
  const hands = of('備操作及勞力工');
  return { all: of('總計'), 1: of('民意代表'), 2: of('專業人員'), 3: of('技術員及助理'), 4: of('事務支援'), 5: of('服務及銷售'), 6: of('農、林'), 7: hands, 8: hands, 9: hands };
}
