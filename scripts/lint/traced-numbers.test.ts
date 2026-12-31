import { RuleTester } from 'eslint';
import tseslint from 'typescript-eslint';
import { describe, it } from 'vitest';
import traced from './traced-numbers.js';

RuleTester.describe = describe;
RuleTester.it = it;
const tester = new RuleTester({ languageOptions: { parser: tseslint.parser } });
const { 'bare-numbers': bareNumbers, untraced } = traced.rules;
const says = (code: string, ...ids: string[]) => ({
  code,
  errors: ids.map(messageId => ({ messageId })),
});

tester.run('bare-numbers', bareNumbers, {
  valid: [
    "const a = measured(share(0.05832), worldBank.at('A.CODE', 2025));",
    "const a = statistic(share(0.05), 0.01, worldBank.at('A.CODE', 2025), 'Share of people');",
    "const a = assumption(years(2), { low: 1, high: 3 }, 'How long people wait');",
    "const a = estimated(table('share', INDUSTRIES)({ agri: [0.127, -0.5] }), method.fill, here);",
    "const a = joined(measured(list('dollars', { USA: 168_700 }), here), modelled(ofGdp({ income: 0.1 }), here));",
    'const a = modelled(share(0.0108), here).within({ low: 0.0092, high: 0.0128, covers: 0.9 }, there);',
    "import * as by from '../series'; const pay = by.work.averagePay.of(7287.588, 2025);",
    "import * as by from '../series'; const left = by.population.netMigration.of(-0.00086, 2024);",
    "import * as by from '../series'; const tenths = by.work.payOfTenths.of({ d1: 0.4, d2: 0.6 }, 2025);",
    "import { guesses } from '../../kit/series'; const list = guesses('share', worldBank, 'A.CODE', more); const a = list.of(row(TENTHS)([0.4, 0.6]), 2025);",
    "import { models } from '../../kit/series'; const list = models('share', worldBank, 'A.CODE'); export const births = { BRA: list.of(0.012, 2024) };",
    "const a = estimated(share(0.4), method.fill, here).between({ low: 0.3, high: 0.6 }, 'As far off as others');",
    "const a = assumption(years(2), { low: 1, high: 3 }, 'How long').between({ low: 0.5, high: 4 }, 'Nobody knows');",
    "import { guesses } from '../../kit/series'; const list = guesses('share', worldBank, 'A.CODE', more); const a = list.of(0.4, 2025, { at: 'B' }).between({ low: 0.3, high: 0.6 }, note.far);",
    "const a = estimated(share({ d1: 0.4 }), method.fill, here).between({ low: { d1: 0.3 }, high: { d1: 0.6 } }, 'As far off as others');",
    'const first = all[0]; const next = k + 1;',
    "import { check } from '../../kit/check'; const a = [check('range', 'agrees', who, day, 'Fits').with(['value', 'off'], { BRA: { d1: [0.31, -2.4] }, IND: [0.2, null] })];",
    "import { check, every } from '../../kit/check'; const a = check('range', 'agrees', who, day, 'Fits').own().of({ 'BRA IND': every(10) });",
    "import { effect } from '../kit/effect'; const a = [effect({ id: 'cut', default: -0.75, low: -0.5, high: -2.5, sources: [from.fed] })];",
    "import { tie } from '../kit/effect'; const a = tie({ loading: 0.5, members: [['cut', 'd2', -1]], sources: [from.fed] });",
    "import { past } from '../kit/past'; const a = past('measured', from.fed, 'Table 3').of({ ESP: { 2009: 0.18 } });",
    "import { past } from '../kit/past'; const a = past('measured', from.fed, 'Line {a}').with(['a'], { ESP: { '2009.y1': [0.18, 12] } });",
  ],
  invalid: [
    says('const poor = 0.78;', 'bare'),
    says('const a = known.multiply(0.5);', 'bare'),
    // Only a list of a publisher or a method knows its source, and only for the value and the year, given as they are.
    says('const a = anything.of(0.5, 2025);', 'bare', 'bare'),
    says('const list = made(); const a = list.of(0.5, 2025);', 'bare', 'bare'),
    says(
      "const guesses = made; const list = guesses('share'); const a = list.of(0.5, 2025);",
      'bare',
      'bare',
    ),
    says('const by = { work }; const a = by.work.averagePay.of(0.5, 2025);', 'bare', 'bare'),
    says(
      "import * as by from './mine'; const a = by.work.averagePay.of(0.5, 2025);",
      'bare',
      'bare',
    ),
    says(
      "import * as by from '../series'; const a = by.work.averagePay.of(known, 2025, { at: 7 });",
      'bare',
    ),
    says(
      "import * as by from '../series'; const a = by.work.averagePay.of(0.5 + 0.2, 2025);",
      'bare',
      'bare',
    ),
    // A range of ours says why it reaches so far, beside a number that has a source or a reason itself.
    says(
      'const a = estimated(share(0.4), method.fill, here).between({ low: 0.3, high: 0.6 });',
      'bare',
      'bare',
    ),
    says(
      "const a = estimated(share(0.4), method.fill, here).between({ low: 0.3, high: 0.6 }, ' ');",
      'bare',
      'bare',
    ),
    says("const a = anything.between({ low: 0.3, high: 0.6 }, 'Far off');", 'bare', 'bare'),
    says("const a = list.of(0.4, 2025).between({ low: 0, high: 1 }, 'Far off');", 'bare', 'bare'),
    says(
      "const a = estimated(share(0.4), method.fill, here).between({ low: 0.6 * 0.5, high: 1 }, 'Far off');",
      'bare',
      'bare',
    ),
    says(
      "const a = estimated(share(0.4), method.fill, here).between({ low: 0, high: 1 }, 'Far off', 7);",
      'bare',
    ),
    // A check knows who looked and when. Only its lines and the count of what it covers may be plain numbers.
    says("const a = check('range').with(['value'], { BRA: [0.5] });", 'bare'),
    says(
      "import { check } from './mine'; const a = check('range').with(['value'], { BRA: [0.5] });",
      'bare',
    ),
    says(
      "import { check } from '../../kit/check'; const a = other.with(['value'], { BRA: [0.5] });",
      'bare',
    ),
    says(
      "import { check } from '../../kit/check'; const a = check('range').with(['value'], { BRA: [0.5 + 0.2] });",
      'bare',
      'bare',
    ),
    says("import { every } from '../../kit/check'; const a = every(28);", 'bare'),
    // A study and a past crisis name their sources. What is worked out there has none.
    says("import { effect } from './mine'; const a = effect({ default: 0.5 });", 'bare'),
    says(
      "import { effect } from '../kit/effect'; const a = effect({ default: 0.5 * 3 });",
      'bare',
      'bare',
    ),
    says("import { effect } from '../kit/effect'; const a = effect(0.5);", 'bare'),
    says(
      "import { past } from './mine'; const a = past('measured', from.fed, 'x').of({ ESP: { y: 0.18 } });",
      'bare',
    ),
    says("import { past } from '../kit/past'; const a = other.of({ ESP: { y: 0.18 } });", 'bare'),
    says('const a = share(0.5);', 'unmade'),
    says("const a = table('share', NAMES)({ agri: [0.5] });", 'unmade'),
    says('const a = known.multiply(share(0.5));', 'unmade'),
    says("const a = { unit: 'share', value: 0.5 };", 'bare'),
    says("const a = measured({ unit: 'share', value: 0.5 }, here);", 'bare'),
    says("const a = measured(share(0.5), { source, at: 'A.CODE', year: 2025 });", 'bare'),
  ],
});

tester.run('untraced', untraced, {
  valid: [
    "const poor = belowLine.multiply(everyone).annotate('People below the line');",
    'const rate = bank.rate.value;',
    { code: "export const who = source({ title: 'A' });", filename: '/any/model/sources.ts' },
    {
      code: "export const twelve = definition(monthsAYear(12), 'Months');",
      filename: '/any/model/definitions.ts',
    },
  ],
  invalid: [
    says('const a = one.value * other.value;', 'sum'),
    says('const a = one.value + other.value;', 'sum'),
    says('const a = Math.sqrt(area);', 'sum'),
    says('const a = measured(share(other.value), here);', 'again'),
    says("const a = { value: 1 } as Known<'share'>;", 'cast'),
    says('const a = place as never;', 'cast'),
    says("const a = source({ title: 'Made up' });", 'source'),
    says("const a = definition(ratio(0.78), 'It is so');", 'exact'),
  ],
});
