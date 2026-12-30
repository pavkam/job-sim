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
    'const first = all[0]; const next = k + 1;',
  ],
  invalid: [
    says('const poor = 0.78;', 'bare'),
    says('const a = known.multiply(0.5);', 'bare'),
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
