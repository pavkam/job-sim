/** Ready-made curves are the same in every country. The opening example is drawn for the US, like the other two sets of answers there. */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';
import { WORLD } from '../../src/contract';
import { STORIES } from '../../src/curves/stories';
import { scenarioFor } from '../../src/curves/useScenario';
import { readyIn } from '../../src/scenario/useBuilder';
import { openLibrary } from '../../src/engine/data/library';
import { writeStory } from '../../src/engine/data/stories';
import { hearWorld, storyKey } from '../../src/engine/storyBuyers';
import { TAXONOMY } from '../../src/engine/taxonomy';

export async function prepare(root: string, stamp: string): Promise<void> {
  const library = openLibrary(
    async path => JSON.parse(await readFile(join(root, 'public/data', path), 'utf8')) as unknown,
  );
  const target = join(root, 'dist/data/stories', stamp);
  const index: Record<string, string> = {};
  const examples = [
    ...STORIES.map(({ id, draft }) => ({ id, draft, outputKept: 0.8 })),
    ...readyIn(await library.country('USA'), TAXONOMY).map(({ id, draft }) => ({
      id: 'usa-' + id,
      draft,
      outputKept: 1,
    })),
  ];
  for (const { id, draft, outputKept } of examples) {
    const scenario = scenarioFor(WORLD, { draft, outputKept, benefits: 1 });
    const key = storyKey(scenario);
    const heard = await hearWorld(
      library,
      scenario,
      () => undefined,
      () => Promise.resolve(),
    );
    const folder = join(target, id);
    await mkdir(folder, { recursive: true });
    let max = 0;
    for (const [iso3, one] of heard) {
      const file = writeStory({ stamp, key, iso3, heard: one });
      max = Math.max(max, gzipSync(file).length);
      await writeFile(join(folder, iso3 + '.json'), file);
    }
    console.log(id, heard.size, 'countries, largest file', max, 'bytes compressed');
    index[key] = id;
  }
  await writeFile(join(target, 'index.json'), JSON.stringify(index));
}
