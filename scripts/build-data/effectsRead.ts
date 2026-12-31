/** Which effects of model/effects the engine reads, from its own code, so that How it works never says "not used" of one that is. */
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

/** effects.of('wage_curve') and the like. */
const READ = /\b(?:of|ofBand|maybe|range)\(\s*'([a-z0-9_]+)'/g;
/** effects.of(`spending_elasticity_${id}_${group}`): all that begin like this. */
const READ_BY_START = /\b(?:of|ofBand|maybe|range)\(\s*`([a-z0-9_]+_)\$\{/g;

export interface EffectsRead {
  readonly ids: readonly string[];
  readonly starts: readonly string[];
}

export function effectsRead(root: string): EffectsRead {
  const engine = join(root, 'src/engine');
  const code = readdirSync(engine, { recursive: true, encoding: 'utf8' })
    .filter(
      name => name.endsWith('.ts') && !name.endsWith('.test.ts') && !name.startsWith('proofs'),
    )
    .map(name => readFileSync(join(engine, name), 'utf8'))
    .join('\n');
  const found = (pattern: RegExp) =>
    [...new Set([...code.matchAll(pattern)].map(([, id]) => id!))].toSorted();
  return { ids: found(READ), starts: found(READ_BY_START) };
}
