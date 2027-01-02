// The two reports a year of Japan's Survey on Employment Trends: places open at the end of June, and people who started in the year.
// folder holds the text of each PDF from pdftotext -layout.
import { existsSync, readFileSync } from 'node:fs';

export function japanReports(folder) {
  const text = name => (existsSync(folder + name + '.pdf.txt') ? readFileSync(folder + name + '.pdf.txt', 'utf8').normalize('NFKC') : '');
  const read = value => (value === undefined ? undefined : Number(value.replaceAll(',', '')));
  const FILES = { 2017: ['jp_18-1', 'jp_18-2'], 2018: ['jp_19-1', 'jp_19-2'], 2019: ['jp_20-1', 'jp_20-2'], 2020: ['jp_21-1', 'jp_21-2'], 2021: ['jp_22-1', 'jp_22-2'], 2022: ['jp_23-1', 'jp_23-2'], 2023: ['jp_24-1', 'jp24'], 2024: ['jp25h', 'jp25'], 2025: ['jp_26-1', 'jp_26-2'] };
  const rows = Object.entries(FILES).map(([year, [half, whole]]) => {
    const [early, late] = [text(half), text(whole)];
    const open = read(/未充足求人数は *([\d,]+\.\d) *千人/.exec(early)?.[1]);
    // The first row of the table that begins with the same total. Health and care stand third from its end.
    const line = early.split('\n').map(one => one.match(/[\d,]+\.\d/g)?.map(read) ?? []).find(one => one.length >= 15 && one[0] === open);
    const care = late.split('\n').flatMap(one => (/^ *医療,福祉 +[\d,]+\.\d/.test(one) ? [one.match(/[\d,]+\.\d/g).map(read)] : [])).find(one => one[0] > 500);
    return {
      year: Number(year),
      title: [early, late].map(one => /上半期/.test(/.*雇用動向調査結果の概況/.exec(one)?.[0] ?? '')),
      all: { open, started: read(/年間の入職者数は *([\d,]+\.\d) *千人/.exec(late)?.[1]) },
      care: { open: line?.at(-3), started: care?.[0] > 5000 ? care[1] : care?.[0] },
    };
  });
  const ready = list => list.every(({ open, started }) => open > 0 && started > 0);
  const all = rows.map(r => r.all);
  const recent = rows.filter(r => r.year >= 2021).map(r => r.care);
  // The report of 2018 has this table only as a picture. The next one prints 2018 again, in the line below its own year.
  const again = text('jp_20-1').split('\n').find(one => /平成30年上半期/.test(one) && /1,338\.7/.test(one))?.match(/[\d,]+\.\d/g)?.map(read).at(-3);
  const care = rows.map(r => (r.year === 2018 ? { ...r.care, open: again } : r.care));
  return { rows, all, recent, care, complete: ready };
}
