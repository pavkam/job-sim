/** Whether model/ is what the script makes of its own records: then a script of research can change them. --write puts it so. */
import { existsSync, readFileSync } from 'node:fs';
import { filesOf } from './files.mjs';
import { load } from './load.mjs';
import { formatted, put } from './write.mjs';

const { tools, rowsOfModel, close } = await load();
const made = await formatted(filesOf(await rowsOfModel(), tools));
await close();
const other = [...made].filter(
  ([path, text]) => !existsSync(path) || readFileSync(path, 'utf8') !== text,
);
console.log(`${made.size} files, ${other.length} are not as the script makes them`);
other.slice(0, 40).forEach(([path]) => console.log(`  ${path}`));
if (process.argv.includes('--write')) {
  other.forEach(([path, text]) => put(path, text));
}
